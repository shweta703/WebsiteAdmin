#!/usr/bin/env python3
"""
One-off: replace Our Team portrait backgrounds with solid #0CB9F6.

Usage:
  1. Drop originals into /raw-team (and HD masters into /raw-team-hd when available).
  2. python scripts/team-backgrounds.py
  3. Review scripts/out/team-before-after.png and the pixel/colour report.
  4. Accepted WebPs land in public/images/team/ (and /hd/). Cut-outs stay in /raw-team-cutouts.

Does not regenerate faces: RGB from the source is kept; only the alpha mask and
background canvas change. Never writes into /raw-team or /raw-team-hd.
"""

from __future__ import annotations

import json
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont
from rembg import new_session, remove

ROOT = Path(__file__).resolve().parents[1]
RAW = ROOT / "raw-team"
RAW_HD = ROOT / "raw-team-hd"
CUTOUTS = ROOT / "raw-team-cutouts"
OUT = ROOT / "scripts" / "out"
PUBLIC = ROOT / "public" / "images" / "team"
PUBLIC_HD = PUBLIC / "hd"
PHOTOS_JSON = ROOT / "content" / "team.photos.json"

BG = (12, 185, 246)  # #0CB9F6
BG_TOLERANCE = 2

# Best-quality HD masters for the nine people who already have lightbox files.
HD_SOURCES = {
    "dr-k-prabakar": "Dr.-K.-Prabakar-Hon.-President.png",
    "p-john-rajkumar": "Mr.-P.-John-Rajkumar-Hon.-Secretary.png",
    "annapoorani": "Mrs.-Annapoorani-Suresh-EC-Member.png",
    "r-kumar": "Mr.-R.-Kumar-EC-Member.png",
    "subramani-j": "Mr.-R.-Subramanian-EC-Member.png",
    "pandian": "Mr.-Pandian-Advisor.png",
    "r-bala-krishnan": "Mr.-R.-Bala-Krishnan-Patron-Advisor.png",
    "ahmed-sirajjudeen": "Mr.-Ahmed-Sirajjudeen-Patron-Advisor.png",
    "vijay-pratap": "VIJAYAPRATHAP-RVEM-VOCATION-TRAINING-COORDINATOR.png",
}


def ensure_dirs() -> None:
    for path in (CUTOUTS, OUT, PUBLIC, PUBLIC_HD):
        path.mkdir(parents=True, exist_ok=True)


def load_source(slug: str) -> tuple[Image.Image, Path, str]:
    """Return RGB image, path, and source label. Prefer HD master when present."""
    if slug in HD_SOURCES:
        path = RAW_HD / HD_SOURCES[slug]
        if path.exists():
            img = Image.open(path).convert("RGB")
            return img, path, f"raw-team-hd/{path.name}"
    jpg = RAW / f"{slug}.jpg"
    png = RAW / f"{slug}.png"
    if jpg.exists():
        return Image.open(jpg).convert("RGB"), jpg, f"raw-team/{jpg.name}"
    if png.exists():
        return Image.open(png).convert("RGB"), png, f"raw-team/{png.name}"
    raise FileNotFoundError(f"No source for {slug}")


def refine_alpha(alpha: np.ndarray) -> np.ndarray:
    """
    Clean edge halos without redrawing the person.
    - Force near-opaque to 255 and near-transparent to 0
    - Erode by at most 1px using a 3x3 min filter on the soft edge only
    """
    a = alpha.astype(np.float32)
    a = np.where(a >= 250, 255.0, a)
    a = np.where(a <= 8, 0.0, a)

    # 1px morphological erode on soft edges to pull back leftover white/grey fringe.
    pad = np.pad(a, 1, mode="edge")
    windows = np.stack(
        [
            pad[0:-2, 0:-2],
            pad[0:-2, 1:-1],
            pad[0:-2, 2:],
            pad[1:-1, 0:-2],
            pad[1:-1, 1:-1],
            pad[1:-1, 2:],
            pad[2:, 0:-2],
            pad[2:, 1:-1],
            pad[2:, 2:],
        ],
        axis=0,
    )
    eroded = windows.min(axis=0)
    soft = (a > 8) & (a < 250)
    a = np.where(soft, eroded, a)
    return np.clip(a, 0, 255).astype(np.uint8)


def cut_person(rgb: Image.Image, session) -> Image.Image:
    """Build RGBA using original RGB + rembg alpha (no regenerated face pixels)."""
    rgba_model = remove(
        rgb,
        session=session,
        alpha_matting=True,
        alpha_matting_foreground_threshold=240,
        alpha_matting_background_threshold=10,
        alpha_matting_erode_size=1,
    )
    if not isinstance(rgba_model, Image.Image):
        rgba_model = Image.open(rgba_model).convert("RGBA")
    else:
        rgba_model = rgba_model.convert("RGBA")

    alpha = np.array(rgba_model.split()[-1])
    alpha = refine_alpha(alpha)
    r, g, b = rgb.split()
    return Image.merge("RGBA", (r, g, b, Image.fromarray(alpha, mode="L")))


def composite_on_blue(cutout: Image.Image) -> Image.Image:
    canvas = Image.new("RGB", cutout.size, BG)
    canvas.paste(cutout, mask=cutout.split()[-1])
    return canvas


def pixel_check(original: Image.Image, cutout: Image.Image) -> tuple[bool, int, int]:
    """Opaque cut-out pixels must match the original RGB exactly."""
    orig = np.array(original.convert("RGB"))
    cut = np.array(cutout.convert("RGBA"))
    opaque = cut[:, :, 3] == 255
    if not opaque.any():
        return False, 0, 0
    mismatches = int(np.sum(np.any(orig[opaque] != cut[opaque][:, :3], axis=1)))
    total = int(opaque.sum())
    return mismatches == 0, mismatches, total


def colour_check(
    composited: Image.Image,
    cutout: Image.Image | None = None,
    samples: int = 12,
) -> tuple[bool, list[tuple[int, int, int]]]:
    """Sample true background pixels (cut-out alpha ≈ 0). Require near #0CB9F6."""
    arr = np.array(composited.convert("RGB"))
    colours: list[tuple[int, int, int]] = []
    if cutout is not None:
        alpha = np.array(cutout.convert("RGBA"))[:, :, 3]
        bg = alpha < 8
        if not bg.any():
            return False, colours
        # Sample evenly across background pixels
        ys, xs = np.where(bg)
        step = max(1, len(xs) // samples)
        for i in range(0, len(xs), step):
            if len(colours) >= samples:
                break
            rgb = tuple(int(v) for v in arr[ys[i], xs[i]])
            colours.append(rgb)
        ok = all(all(abs(c[i] - BG[i]) <= BG_TOLERANCE for i in range(3)) for c in colours)
        # Also enforce max deviation across all bg pixels
        if ok:
            max_dev = int(np.max(np.abs(arr[bg].astype(np.int16) - np.array(BG, dtype=np.int16))))
            ok = max_dev <= BG_TOLERANCE
        return ok, colours

    h, w, _ = arr.shape
    points = [
        (2, 2),
        (w - 3, 2),
        (2, h - 3),
        (w - 3, h - 3),
        (w // 2, 2),
        (2, h // 2),
        (w - 3, h // 2),
        (w // 2, h - 3),
    ][:samples]
    ok = True
    for x, y in points:
        rgb = tuple(int(v) for v in arr[y, x])
        colours.append(rgb)
        if any(abs(rgb[i] - BG[i]) > BG_TOLERANCE for i in range(3)):
            ok = False
    return ok, colours


def save_webp(img: Image.Image, dest: Path, quality: int = 90, lossless: bool = False) -> None:
    dest.parent.mkdir(parents=True, exist_ok=True)
    if lossless:
        img.save(dest, format="WEBP", lossless=True, method=6)
        return
    img.save(dest, format="WEBP", quality=quality, method=6)


def blur_data_url(img: Image.Image) -> str:
    tiny = img.copy()
    tiny.thumbnail((12, 12))
    import io
    import base64

    buf = io.BytesIO()
    tiny.save(buf, format="WEBP", quality=40)
    return "data:image/webp;base64," + base64.b64encode(buf.getvalue()).decode("ascii")


def resize_card(img: Image.Image, width: int, height: int) -> Image.Image:
    """Downscale only; never upscale beyond the processed source."""
    if img.size == (width, height):
        return img
    if img.width < width or img.height < height:
        # Keep native size rather than inventing pixels.
        return img
    return img.resize((width, height), Image.Resampling.LANCZOS)


def make_contact_sheet(pairs: list[tuple[str, Image.Image, Image.Image]]) -> None:
    if not pairs:
        return
    thumb_w, thumb_h = 160, 200
    cols = 4
    rows = (len(pairs) + cols - 1) // cols
    sheet = Image.new("RGB", (cols * (thumb_w * 2 + 16) + 16, rows * (thumb_h + 40) + 16), (255, 255, 255))
    draw = ImageDraw.Draw(sheet)
    try:
        font = ImageFont.load_default()
    except Exception:
        font = None
    for i, (slug, before, after) in enumerate(pairs):
        r, c = divmod(i, cols)
        x0 = 16 + c * (thumb_w * 2 + 16)
        y0 = 16 + r * (thumb_h + 40)
        b = before.copy()
        b.thumbnail((thumb_w, thumb_h))
        a = after.copy()
        a.thumbnail((thumb_w, thumb_h))
        sheet.paste(b, (x0, y0))
        sheet.paste(a, (x0 + thumb_w + 8, y0))
        draw.text((x0, y0 + thumb_h + 4), slug[:28], fill=(20, 40, 50), font=font)
    OUT.mkdir(parents=True, exist_ok=True)
    sheet.save(OUT / "team-before-after.png")


def main() -> int:
    ensure_dirs()
    photos = json.loads(PHOTOS_JSON.read_text(encoding="utf-8"))
    print("Loading rembg session (birefnet-portrait)...")
    try:
        session = new_session("birefnet-portrait")
    except Exception as exc:
        print(f"birefnet-portrait unavailable ({exc}); falling back to u2net_human_seg")
        session = new_session("u2net_human_seg")

    report = []
    pairs = []
    updated_photos = dict(photos)

    for slug, meta in photos.items():
        print(f"\n=== {slug} ===")
        try:
            original, source_path, source_label = load_source(slug)
        except FileNotFoundError as exc:
            print(f"FAIL missing source: {exc}")
            report.append({"slug": slug, "status": "kept_original", "reason": str(exc)})
            continue

        print(f"source: {source_label} {original.size[0]}x{original.size[1]}")
        cutout = cut_person(original, session)
        cutout_path = CUTOUTS / f"{slug}.png"
        cutout.save(cutout_path)

        composited = composite_on_blue(cutout)
        composited_path = CUTOUTS / f"{slug}-composited.png"
        composited.save(composited_path)

        px_ok, mismatches, opaque = pixel_check(original, cutout)
        print(f"pixel check: {'PASS' if px_ok else 'FAIL'} mismatches={mismatches}/{opaque}")

        col_ok, samples = colour_check(composited, cutout)
        print(f"colour check (png): {'PASS' if col_ok else 'FAIL'} samples={samples[:4]}...")

        if not px_ok:
            print("Keeping original photo (pixel check failed).")
            report.append(
                {
                    "slug": slug,
                    "status": "kept_original",
                    "reason": f"pixel check failed ({mismatches} mismatches)",
                    "source": source_label,
                    "size": list(original.size),
                }
            )
            continue

        if not col_ok:
            print("Keeping original photo (PNG colour check failed).")
            report.append(
                {
                    "slug": slug,
                    "status": "kept_original",
                    "reason": "PNG colour check failed",
                    "source": source_label,
                    "size": list(original.size),
                }
            )
            continue

        # Encode card WebP at existing card dimensions when source is larger.
        card_w, card_h = int(meta["cardWidth"]), int(meta["cardHeight"])
        card_img = resize_card(composited, card_w, card_h)
        # If we kept native size because source was smaller, update dims.
        final_card_w, final_card_h = card_img.size

        # Scale alpha to card size for WebP colour checks after resize.
        cut_for_card = cutout if cutout.size == card_img.size else cutout.resize(card_img.size, Image.Resampling.NEAREST)

        card_tmp = CUTOUTS / f"{slug}-card-tmp.webp"
        save_webp(card_img, card_tmp, quality=90)
        webp_card = Image.open(card_tmp).convert("RGB")
        col_webp, _ = colour_check(webp_card, cut_for_card)
        if not col_webp:
            print("WebP q90 colour drift; retrying lossless")
            save_webp(card_img, card_tmp, lossless=True)
            webp_card = Image.open(card_tmp).convert("RGB")
            col_webp, _ = colour_check(webp_card, cut_for_card)

        hd_w = hd_h = None
        hd_path = None
        hd_tmp = None
        col_hd = True
        if slug in HD_SOURCES and original.width >= 900:
            hd_img = composited
            long_edge = max(hd_img.size)
            if long_edge > 2000:
                scale = 2000 / long_edge
                hd_img = hd_img.resize(
                    (int(hd_img.width * scale), int(hd_img.height * scale)),
                    Image.Resampling.LANCZOS,
                )
            hd_tmp = CUTOUTS / f"{slug}-hd-tmp.webp"
            save_webp(hd_img, hd_tmp, quality=90)
            webp_hd = Image.open(hd_tmp).convert("RGB")
            cut_for_hd = cutout if cutout.size == hd_img.size else cutout.resize(hd_img.size, Image.Resampling.NEAREST)
            col_hd, _ = colour_check(webp_hd, cut_for_hd)
            if not col_hd:
                save_webp(hd_img, hd_tmp, lossless=True)
                webp_hd = Image.open(hd_tmp).convert("RGB")
                col_hd, _ = colour_check(webp_hd, cut_for_hd)
            hd_w, hd_h = hd_img.size
            hd_path = f"/images/team/hd/{slug}.webp"

        if not col_webp or not col_hd:
            print("Colour check failed after WebP — keeping original.")
            card_tmp.unlink(missing_ok=True)
            if hd_tmp:
                hd_tmp.unlink(missing_ok=True)
            report.append(
                {
                    "slug": slug,
                    "status": "kept_original",
                    "reason": "colour check failed after WebP",
                    "source": source_label,
                }
            )
            continue

        card_dest = PUBLIC / f"{slug}.webp"
        card_dest.write_bytes(card_tmp.read_bytes())
        card_tmp.unlink(missing_ok=True)
        if hd_tmp and hd_path:
            hd_dest = PUBLIC_HD / f"{slug}.webp"
            hd_dest.write_bytes(hd_tmp.read_bytes())
            hd_tmp.unlink(missing_ok=True)

        blur = blur_data_url(card_img)
        updated = {
            **meta,
            "card": f"/images/team/{slug}.webp",
            "cardWidth": final_card_w,
            "cardHeight": final_card_h,
            "blurDataURL": blur,
            "originalWidth": original.size[0],
            "originalHeight": original.size[1],
        }
        if hd_path:
            updated["hd"] = hd_path
            updated["hdWidth"] = hd_w
            updated["hdHeight"] = hd_h
        updated_photos[slug] = updated

        pairs.append((slug, original, composited))
        report.append(
            {
                "slug": slug,
                "status": "updated",
                "source": source_label,
                "sourceSize": list(original.size),
                "cardSize": [final_card_w, final_card_h],
                "hdSize": [hd_w, hd_h] if hd_path else None,
                "pixelCheck": "PASS",
                "colourCheck": "PASS",
            }
        )
        print(f"wrote {card_dest.name}" + (f" + hd/{slug}.webp" if hd_path else ""))

    PHOTOS_JSON.write_text(json.dumps(updated_photos, indent=2) + "\n", encoding="utf-8")
    make_contact_sheet(pairs)
    report_path = OUT / "team-backgrounds-report.json"
    report_path.write_text(json.dumps(report, indent=2), encoding="utf-8")
    print(f"\nContact sheet: {OUT / 'team-before-after.png'}")
    print(f"Report: {report_path}")
    updated_n = sum(1 for r in report if r.get("status") == "updated")
    kept_n = sum(1 for r in report if r.get("status") == "kept_original")
    print(f"Done. updated={updated_n} kept_original={kept_n}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
