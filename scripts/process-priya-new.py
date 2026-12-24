#!/usr/bin/env python3
"""One-off: process raw-team/priya-rajkumar-new.jpeg onto team-sky #0CB9F6."""

from __future__ import annotations

import importlib.util
import json
import sys
from pathlib import Path

from PIL import Image
from rembg import new_session

ROOT = Path(__file__).resolve().parents[1]
SPEC = importlib.util.spec_from_file_location(
    "team_backgrounds",
    ROOT / "scripts" / "team-backgrounds.py",
)
assert SPEC and SPEC.loader
tb = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(tb)

SLUG = "priya-rajkumar"
SOURCE = ROOT / "raw-team" / "priya-rajkumar-new.jpeg"


def main() -> int:
    if not SOURCE.exists():
        print(f"FAIL: missing {SOURCE}")
        return 1

    tb.ensure_dirs()
    photos = json.loads(tb.PHOTOS_JSON.read_text(encoding="utf-8"))
    meta = photos[SLUG]

    print("Loading rembg session (birefnet-portrait)...")
    try:
        session = new_session("birefnet-portrait")
    except Exception as exc:
        print(f"birefnet-portrait unavailable ({exc}); falling back to u2net_human_seg")
        session = new_session("u2net_human_seg")

    original = Image.open(SOURCE).convert("RGB")
    print(f"source: raw-team/{SOURCE.name} {original.size[0]}x{original.size[1]}")

    cutout = tb.cut_person(original, session)
    cutout_path = tb.CUTOUTS / f"{SLUG}.png"
    cutout.save(cutout_path)

    composited = tb.composite_on_blue(cutout)
    composited.save(tb.CUTOUTS / f"{SLUG}-composited.png")

    px_ok, mismatches, opaque = tb.pixel_check(original, cutout)
    print(f"pixel check: {'PASS' if px_ok else 'FAIL'} mismatches={mismatches}/{opaque}")
    col_ok, samples = tb.colour_check(composited, cutout)
    print(f"colour check (png): {'PASS' if col_ok else 'FAIL'} samples={samples[:8]}")

    if not px_ok or not col_ok:
        print("Keeping original photo (checks failed).")
        return 2

    # Keep the new photo's aspect ratio. Never upscale. Cap the long edge at 1200px
    # (same ballpark as other refreshed team cards) without inventing pixels.
    card_img = composited
    long_edge = max(card_img.size)
    if long_edge > 1200:
        scale = 1200 / long_edge
        card_img = card_img.resize(
            (int(card_img.width * scale), int(card_img.height * scale)),
            Image.Resampling.LANCZOS,
        )
    final_card_w, final_card_h = card_img.size

    cut_for_card = (
        cutout
        if cutout.size == card_img.size
        else cutout.resize(card_img.size, Image.Resampling.NEAREST)
    )

    card_tmp = tb.CUTOUTS / f"{SLUG}-card-tmp.webp"
    tb.save_webp(card_img, card_tmp, quality=90)
    webp_card = Image.open(card_tmp).convert("RGB")
    col_webp, bg_samples = tb.colour_check(webp_card, cut_for_card)
    lossless = False
    if not col_webp:
        print("WebP q90 colour drift; retrying lossless")
        tb.save_webp(card_img, card_tmp, lossless=True)
        webp_card = Image.open(card_tmp).convert("RGB")
        col_webp, bg_samples = tb.colour_check(webp_card, cut_for_card)
        lossless = True

    if not col_webp:
        print("Colour check failed after WebP — keeping original.")
        card_tmp.unlink(missing_ok=True)
        return 3

    # Extra: sample at least 8 background pixels explicitly.
    print(f"background samples ({len(bg_samples)}): {bg_samples[:12]}")
    ok_samples = all(
        all(abs(c[i] - tb.BG[i]) <= tb.BG_TOLERANCE for i in range(3)) for c in bg_samples[:8]
    )
    print(f"8-sample BG check: {'PASS' if ok_samples else 'FAIL'}")
    if not ok_samples:
        card_tmp.unlink(missing_ok=True)
        return 4

    card_dest = tb.PUBLIC / f"{SLUG}.webp"
    card_dest.write_bytes(card_tmp.read_bytes())
    card_tmp.unlink(missing_ok=True)

    blur = tb.blur_data_url(card_img)
    photos[SLUG] = {
        **meta,
        "card": f"/images/team/{SLUG}.webp",
        "cardWidth": final_card_w,
        "cardHeight": final_card_h,
        "blurDataURL": blur,
        "originalWidth": original.size[0],
        "originalHeight": original.size[1],
        "cardBytes": card_dest.stat().st_size,
    }
    tb.PHOTOS_JSON.write_text(json.dumps(photos, indent=2) + "\n", encoding="utf-8")

    tb.make_contact_sheet([(SLUG, original, composited)])
    report = {
        "slug": SLUG,
        "status": "updated",
        "source": f"raw-team/{SOURCE.name}",
        "sourceSize": list(original.size),
        "cardSize": [final_card_w, final_card_h],
        "pixelCheck": "PASS",
        "colourCheck": "PASS",
        "webpLossless": lossless,
        "backgroundSamples": bg_samples[:12],
    }
    (tb.OUT / "priya-new-report.json").write_text(json.dumps(report, indent=2), encoding="utf-8")
    print(f"wrote {card_dest}")
    print(f"report: {tb.OUT / 'priya-new-report.json'}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
