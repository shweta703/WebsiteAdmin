#!/usr/bin/env python3
"""Complete John Rajkumar's cropped left shoulder so both sides look full."""

from __future__ import annotations

import json
import math
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter
from rembg import new_session

ROOT = Path(__file__).resolve().parents[1]
SRC_AI = Path(
    r"C:\Users\A086\.cursor\projects\c-Users-A086-Desktop-Maithree-Website"
    r"\assets\p-john-rajkumar-shoulders-complete.jpg"
)
SRC_FALLBACK = ROOT / "public" / "images" / "team" / "p-john-rajkumar.webp"
OUT_RAW = ROOT / "raw-team" / "p-john-rajkumar-shoulders-filled.png"
PUBLIC = ROOT / "public" / "images" / "team"
PUBLIC_HD = PUBLIC / "hd"
PHOTOS_JSON = ROOT / "content" / "team.photos.json"
BG = np.array([12, 185, 246], dtype=np.int16)
BG_RGB = (12, 185, 246)


def is_bg(pix: np.ndarray, tol: int = 28) -> bool:
    return bool(np.max(np.abs(pix.astype(np.int16) - BG)) <= tol)


def subject_mask(arr: np.ndarray, tol: int = 28) -> np.ndarray:
    return np.max(np.abs(arr.astype(np.int16) - BG), axis=2) > tol


def leftmost_subject(mask: np.ndarray, y: int) -> int | None:
    xs = np.where(mask[y])[0]
    return int(xs[0]) if len(xs) else None


def rightmost_subject(mask: np.ndarray, y: int) -> int | None:
    xs = np.where(mask[y])[0]
    return int(xs[-1]) if len(xs) else None


def sample_jacket(arr: np.ndarray, mask: np.ndarray, x: int, y: int, h: int, w: int) -> np.ndarray:
    """Average nearby jacket pixels slightly inward from the cut edge."""
    samples: list[np.ndarray] = []
    for dy in (-2, 0, 2, 4):
        for dx in (2, 6, 12, 20, 32):
            yy = min(max(y + dy, 0), h - 1)
            xx = min(max(x + dx, 0), w - 1)
            if mask[yy, xx]:
                samples.append(arr[yy, xx].astype(np.int16))
    if not samples:
        return arr[y, min(x + 1, w - 1)].astype(np.int16)
    return np.mean(samples, axis=0).astype(np.int16)


def complete_shoulders(src: Image.Image) -> Image.Image:
    """Pad and reconstruct both lower shoulders so neither hits the frame edge."""
    src = src.convert("RGB")
    arr0 = np.array(src)
    h0, w0, _ = arr0.shape
    mask0 = subject_mask(arr0)

    # How much left/right extension is needed so lower jacket clears the edge.
    need_l = 0
    need_r = 0
    for y in range(int(h0 * 0.55), h0):
        L = leftmost_subject(mask0, y)
        R = rightmost_subject(mask0, y)
        if L is None or R is None:
            continue
        # Target ~12% margin of current width on each side for the lower third.
        target_margin = int(w0 * 0.12)
        if L < target_margin:
            need_l = max(need_l, target_margin - L + int(w0 * 0.08))
        if (w0 - 1 - R) < target_margin:
            need_r = max(need_r, target_margin - (w0 - 1 - R) + int(w0 * 0.04))

    pad_l = max(need_l, int(w0 * 0.18))
    pad_r = max(need_r, int(w0 * 0.08))
    pad_t = int(h0 * 0.03)
    pad_b = int(h0 * 0.02)

    canvas = Image.new("RGB", (w0 + pad_l + pad_r, h0 + pad_t + pad_b), BG_RGB)
    canvas.paste(src, (pad_l, pad_t))
    arr = np.array(canvas)
    h, w, _ = arr.shape
    mask = subject_mask(arr)
    rng = np.random.default_rng(7)

    # Vertical torso centre from mid-face / upper chest rows.
    centres: list[float] = []
    for y in range(int(h * 0.35), int(h * 0.55)):
        xs = np.where(mask[y])[0]
        if len(xs) > 20:
            centres.append(float((xs[0] + xs[-1]) / 2))
    cx = float(np.median(centres)) if centres else w / 2

    # Build desired left/right outer curves for the jacket using mirrored silhouette.
    y0 = int(h * 0.48)
    left_target: dict[int, int] = {}
    right_target: dict[int, int] = {}

    for y in range(y0, h):
        L = leftmost_subject(mask, y)
        R = rightmost_subject(mask, y)
        if L is None or R is None:
            continue
        # Mirror right outline across torso centre for left target, and vice versa.
        mirrored_left = int(round(2 * cx - R))
        mirrored_right = int(round(2 * cx - L))
        # Soften: never shrink existing silhouette; only extend outward.
        # Add a gentle flare so shoulders look broader/complete near the bottom.
        t = (y - y0) / max(h - 1 - y0, 1)
        flare = int(pad_l * 0.15 * (t ** 0.85))
        want_l = min(L, mirrored_left) - flare
        want_r = max(R, mirrored_right) + int(flare * 0.5)
        # Keep a minimum margin from canvas edge.
        want_l = max(8, want_l)
        want_r = min(w - 9, want_r)
        left_target[y] = want_l
        right_target[y] = want_r

    # Smooth targets vertically.
    def smooth_map(m: dict[int, int]) -> dict[int, int]:
        if not m:
            return m
        ys = sorted(m)
        vals = np.array([m[y] for y in ys], dtype=np.float64)
        k = 9
        pad = k // 2
        padded = np.pad(vals, (pad, pad), mode="edge")
        kernel = np.ones(k) / k
        sm = np.convolve(padded, kernel, mode="valid")
        return {y: int(round(v)) for y, v in zip(ys, sm)}

    left_target = smooth_map(left_target)
    right_target = smooth_map(right_target)

    # Fill missing shoulder regions.
    for y in range(y0, h):
        L = leftmost_subject(mask, y)
        R = rightmost_subject(mask, y)
        if L is None or R is None:
            continue
        want_l = left_target.get(y, L)
        want_r = right_target.get(y, R)

        if want_l < L:
            base = sample_jacket(arr, mask, L, y, h, w)
            span = L - want_l
            for i, x in enumerate(range(want_l, L)):
                if not is_bg(arr[y, x]):
                    continue
                # Darken slightly toward outer edge for suit depth.
                edge_t = 1.0 - (i / max(span, 1))
                shade = int(-10 * edge_t)
                noise = rng.integers(-4, 5, size=3)
                pix = np.clip(base + shade + noise, 0, 255).astype(np.uint8)
                # Soft alpha near the new outer edge.
                if i < 3:
                    a = (i + 1) / 4.0
                    bg = BG.astype(np.float64)
                    pix = (pix.astype(np.float64) * a + bg * (1 - a)).astype(np.uint8)
                arr[y, x] = pix
                mask[y, x] = True

        if want_r > R:
            base = sample_jacket(arr, mask, R, y, h, w)
            span = want_r - R
            for i, x in enumerate(range(R + 1, want_r + 1)):
                if x >= w or not is_bg(arr[y, x]):
                    continue
                edge_t = i / max(span, 1)
                shade = int(-10 * edge_t)
                noise = rng.integers(-4, 5, size=3)
                pix = np.clip(base + shade + noise, 0, 255).astype(np.uint8)
                if i > span - 4:
                    a = (span - i) / 4.0
                    bg = BG.astype(np.float64)
                    pix = (pix.astype(np.float64) * max(a, 0.15) + bg * (1 - max(a, 0.15))).astype(
                        np.uint8
                    )
                arr[y, x] = pix
                mask[y, x] = True

    out = Image.fromarray(arr)
    # Light blur only on the extended bands to hide pixel stepping.
    band = out.crop((0, y0, pad_l + 40, h))
    band = band.filter(ImageFilter.GaussianBlur(radius=1.2))
    out.paste(band, (0, y0))
    if pad_r > 0:
        x0 = w - pad_r - 40
        band_r = out.crop((max(x0, 0), y0, w, h))
        band_r = band_r.filter(ImageFilter.GaussianBlur(radius=1.2))
        out.paste(band_r, (max(x0, 0), y0))
    return out


def rembg_composite(img: Image.Image) -> Image.Image:
    print("Loading rembg session...")
    try:
        session = new_session("birefnet-portrait")
    except Exception as exc:
        print(f"birefnet-portrait unavailable ({exc}); falling back to u2net_human_seg")
        session = new_session("u2net_human_seg")

    from rembg import remove

    cut = remove(img.convert("RGBA"), session=session)
    # Prefer original RGB under rembg alpha so face stays faithful.
    rgb = img.convert("RGBA")
    r, g, b, _ = rgb.split()
    _, _, _, a = cut.split()
    # Slightly erode/dilate not needed — use rembg alpha as-is.
    rgba = Image.merge("RGBA", (r, g, b, a))
    bg = Image.new("RGB", rgba.size, BG_RGB)
    bg.paste(rgba, mask=a)
    return bg


def blur_data_url(img: Image.Image, size: int = 16) -> str:
    import base64
    from io import BytesIO

    tiny = img.copy()
    tiny.thumbnail((size, size))
    buf = BytesIO()
    tiny.save(buf, format="WEBP", quality=40)
    b64 = base64.b64encode(buf.getvalue()).decode("ascii")
    return f"data:image/webp;base64,{b64}"


def main() -> int:
    src_path = SRC_AI if SRC_AI.exists() else SRC_FALLBACK
    print(f"source: {src_path}")
    src = Image.open(src_path)
    filled = complete_shoulders(src)
    OUT_RAW.parent.mkdir(parents=True, exist_ok=True)
    filled.save(OUT_RAW)
    print(f"filled raw: {OUT_RAW} {filled.size}")

    final = rembg_composite(filled)
    # Verify margins
    arr = np.array(final)
    h, w, _ = arr.shape
    mask = subject_mask(arr, tol=30)
    for y in [int(h * 0.7), int(h * 0.85), int(h * 0.92)]:
        L = leftmost_subject(mask, y)
        R = rightmost_subject(mask, y)
        print(
            f"y={y}: left={L} right={R} "
            f"marginL={L if L is not None else None} "
            f"marginR={(w - 1 - R) if R is not None else None}"
        )

    PUBLIC.mkdir(parents=True, exist_ok=True)
    PUBLIC_HD.mkdir(parents=True, exist_ok=True)
    card = PUBLIC / "p-john-rajkumar.webp"
    hd = PUBLIC_HD / "p-john-rajkumar.webp"
    final.save(card, format="WEBP", quality=92, method=6)
    hd.write_bytes(card.read_bytes())

    photos = json.loads(PHOTOS_JSON.read_text(encoding="utf-8"))
    meta = photos["p-john-rajkumar"]
    photos["p-john-rajkumar"] = {
        **meta,
        "card": "/images/team/p-john-rajkumar.webp",
        "hd": "/images/team/hd/p-john-rajkumar.webp",
        "cardWidth": final.size[0],
        "cardHeight": final.size[1],
        "hdWidth": final.size[0],
        "hdHeight": final.size[1],
        "blurDataURL": blur_data_url(final),
        "originalWidth": src.size[0],
        "originalHeight": src.size[1],
        "cardBytes": card.stat().st_size,
        "hdBytes": hd.stat().st_size,
    }
    PHOTOS_JSON.write_text(json.dumps(photos, indent=2) + "\n", encoding="utf-8")
    print(f"wrote {card} and {hd}")
    review = ROOT / "raw-team" / "p-john-rajkumar-shoulders-review.png"
    final.save(review)
    print(f"review: {review}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
