#!/usr/bin/env python3
"""One-off: replace Mr. P. John Rajkumar portrait from raw-team/p-john-rajkumar-new.jpeg."""

from __future__ import annotations

import importlib.util
import json
import sys
from pathlib import Path

from PIL import Image
from rembg import new_session

ROOT = Path(__file__).resolve().parents[1]
SPEC = importlib.util.spec_from_file_location(
    "team_backgrounds", ROOT / "scripts" / "team-backgrounds.py"
)
assert SPEC and SPEC.loader
tb = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(tb)

SLUG = "p-john-rajkumar"
SOURCE = ROOT / "raw-team" / "p-john-rajkumar-new.jpeg"


def main() -> int:
    if not SOURCE.exists():
        print(f"MISSING {SOURCE}")
        return 1

    tb.ensure_dirs()
    original = Image.open(SOURCE).convert("RGB")
    print(f"source: {SOURCE.name} {original.size[0]}x{original.size[1]}")

    print("Loading rembg session (birefnet-portrait)...")
    try:
        session = new_session("birefnet-portrait")
    except Exception as exc:
        print(f"birefnet-portrait unavailable ({exc}); falling back to u2net_human_seg")
        session = new_session("u2net_human_seg")

    cutout = tb.cut_person(original, session)
    cutout_path = tb.CUTOUTS / f"{SLUG}-new.png"
    cutout.save(cutout_path)

    composited = tb.composite_on_blue(cutout)
    composited_path = tb.CUTOUTS / f"{SLUG}-new-composited.png"
    composited.save(composited_path)

    # Review sheet: original | alpha-viz | composited
    sheet = Image.new("RGB", (original.width * 3 + 32, original.height + 16), (255, 255, 255))
    sheet.paste(original, (8, 8))
    r, g, b, a = cutout.split()
    sheet.paste(Image.merge("RGB", (r, g, a)), (original.width + 16, 8))
    sheet.paste(composited, (original.width * 2 + 24, 8))
    tb.OUT.mkdir(parents=True, exist_ok=True)
    sheet.save(tb.OUT / "p-john-rajkumar-new-review.png")

    px_ok, mismatches, opaque = tb.pixel_check(original, cutout)
    print(f"pixel check: {'PASS' if px_ok else 'FAIL'} mismatches={mismatches}/{opaque}")

    col_ok, samples = tb.colour_check(composited, cutout, samples=12)
    print(f"colour check (png): {'PASS' if col_ok else 'FAIL'} samples={samples}")

    if not px_ok or not col_ok:
        print("ABORT: keeping old public WebPs. Cut-out not clean enough.")
        return 2

    # Never upscale — keep native size for both card and hd.
    card_img = composited
    final_w, final_h = card_img.size

    card_tmp = tb.CUTOUTS / f"{SLUG}-card-tmp.webp"
    tb.save_webp(card_img, card_tmp, quality=90)
    webp_card = Image.open(card_tmp).convert("RGB")
    col_webp, webp_samples = tb.colour_check(webp_card, cutout, samples=12)
    lossless = False
    if not col_webp:
        print("WebP q90 colour drift; retrying lossless")
        tb.save_webp(card_img, card_tmp, lossless=True)
        webp_card = Image.open(card_tmp).convert("RGB")
        col_webp, webp_samples = tb.colour_check(webp_card, cutout, samples=12)
        lossless = True

    if not col_webp:
        print("ABORT: colour check failed after WebP. Keeping old photos.")
        card_tmp.unlink(missing_ok=True)
        return 3

    print(f"colour check (webp{' lossless' if lossless else ' q90'}): PASS samples={webp_samples}")

    card_dest = tb.PUBLIC / f"{SLUG}.webp"
    hd_dest = tb.PUBLIC_HD / f"{SLUG}.webp"
    data = card_tmp.read_bytes()
    card_dest.write_bytes(data)
    hd_dest.write_bytes(data)
    card_tmp.unlink(missing_ok=True)

    blur = tb.blur_data_url(card_img)
    photos = json.loads(tb.PHOTOS_JSON.read_text(encoding="utf-8"))
    meta = photos[SLUG]
    photos[SLUG] = {
        **meta,
        "card": f"/images/team/{SLUG}.webp",
        "hd": f"/images/team/hd/{SLUG}.webp",
        "cardWidth": final_w,
        "cardHeight": final_h,
        "hdWidth": final_w,
        "hdHeight": final_h,
        "blurDataURL": blur,
        "originalWidth": original.size[0],
        "originalHeight": original.size[1],
        "cardBytes": card_dest.stat().st_size,
        "hdBytes": hd_dest.stat().st_size,
    }
    tb.PHOTOS_JSON.write_text(json.dumps(photos, indent=2) + "\n", encoding="utf-8")

    report = {
        "slug": SLUG,
        "status": "updated",
        "source": str(SOURCE.relative_to(ROOT)),
        "sourceSize": list(original.size),
        "cardSize": [final_w, final_h],
        "hdSize": [final_w, final_h],
        "pixelCheck": "PASS",
        "colourCheck": "PASS",
        "webpLossless": lossless,
        "bgSamples": webp_samples,
    }
    (tb.OUT / "p-john-rajkumar-new-report.json").write_text(
        json.dumps(report, indent=2), encoding="utf-8"
    )
    print(f"wrote {card_dest} and {hd_dest}")
    print(f"review: {tb.OUT / 'p-john-rajkumar-new-review.png'}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
