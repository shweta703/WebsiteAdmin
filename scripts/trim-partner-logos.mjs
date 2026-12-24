/**
 * One-off: trim empty transparent / near-white margins from partner logos
 * and write copies for the Our Supporters logo wall only.
 * Originals in public/images/partners/ are never modified.
 *
 * Usage: node scripts/trim-partner-logos.mjs
 */

import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const SRC_DIR = path.join(ROOT, "public", "images", "partners");
const OUT_DIR = path.join(ROOT, "public", "images", "partners-wall");
const MEDIA_OUT = path.join(ROOT, "content", "donors.partners-wall.json");
const ABOUT_MEDIA = path.join(ROOT, "content", "about.media.json");

const EMPTY_RGB = 250;
const EMPTY_ALPHA = 8;
const MARGIN_RATIO = 0.04;
const MIN_AREA_RATIO = 0.02;
const MIN_EDGE = 24;

function findContentBox(data, width, height, channels) {
  let minX = width;
  let minY = height;
  let maxX = -1;
  let maxY = -1;

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const i = (y * width + x) * channels;
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      const a = channels === 4 ? data[i + 3] : 255;
      const empty =
        a <= EMPTY_ALPHA || (r >= EMPTY_RGB && g >= EMPTY_RGB && b >= EMPTY_RGB);
      if (empty) continue;
      if (x < minX) minX = x;
      if (y < minY) minY = y;
      if (x > maxX) maxX = x;
      if (y > maxY) maxY = y;
    }
  }

  if (maxX < 0) return null;
  return {
    left: minX,
    top: minY,
    width: maxX - minX + 1,
    height: maxY - minY + 1,
  };
}

async function trimLogo(srcPath, outPath) {
  const meta = await sharp(srcPath, { failOn: "none" }).metadata();
  const maxW = meta.width ?? 1;
  const maxH = meta.height ?? 1;

  const { data, info } = await sharp(srcPath, { failOn: "none" })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const box = findContentBox(data, info.width, info.height, info.channels);
  let extract = box;
  if (box) {
    const areaRatio = (box.width * box.height) / (info.width * info.height);
    if (
      areaRatio < MIN_AREA_RATIO ||
      box.width < MIN_EDGE ||
      box.height < MIN_EDGE
    ) {
      extract = null;
    }
  }

  let pipeline = sharp(srcPath, { failOn: "none" }).ensureAlpha();
  if (extract) {
    pipeline = pipeline.extract(extract);
  }

  const cropped = await pipeline.png().toBuffer({ resolveWithObject: true });
  const margin = Math.max(
    2,
    Math.round(Math.max(cropped.info.width, cropped.info.height) * MARGIN_RATIO),
  );

  let written = await sharp(cropped.data)
    .extend({
      top: margin,
      bottom: margin,
      left: margin,
      right: margin,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .png({ compressionLevel: 9 })
    .toBuffer({ resolveWithObject: true });

  if (written.info.width > maxW || written.info.height > maxH) {
    written = await sharp(written.data)
      .resize({
        width: maxW,
        height: maxH,
        fit: "inside",
        withoutEnlargement: true,
      })
      .png({ compressionLevel: 9 })
      .toBuffer({ resolveWithObject: true });
  }

  await fs.promises.writeFile(outPath, written.data);
  return { width: written.info.width, height: written.info.height };
}

async function main() {
  await fs.promises.mkdir(OUT_DIR, { recursive: true });
  const about = JSON.parse(await fs.promises.readFile(ABOUT_MEDIA, "utf8"));
  const originals = about.partners ?? [];
  const wall = [];

  for (const logo of originals) {
    const file = path.basename(logo.src);
    const srcPath = path.join(SRC_DIR, file);
    if (!fs.existsSync(srcPath)) {
      console.warn("skip missing", file);
      continue;
    }
    const outPath = path.join(OUT_DIR, file);
    const dims = await trimLogo(srcPath, outPath);
    wall.push({
      src: `/images/partners-wall/${file}`,
      alt: logo.alt,
      width: dims.width,
      height: dims.height,
    });
    console.log(`${file}: ${logo.width}x${logo.height} → ${dims.width}x${dims.height}`);
  }

  await fs.promises.writeFile(MEDIA_OUT, `${JSON.stringify(wall, null, 2)}\n`);
  console.log(`Wrote ${wall.length} logos to ${OUT_DIR}`);
  console.log(`Manifest: ${MEDIA_OUT}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
