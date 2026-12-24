/**
 * Lists every image in public/images with its pixel size and file size.
 * Flags files that are smaller than 2x the width they are shown at on a 1440px screen.
 * Run: node scripts/audit-images.mjs
 */
import { readdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const imagesDir = path.join(root, "public", "images");

/**
 * Largest CSS width at a 1440px viewport.
 * Content column is max-w-6xl (1152) minus px-4, so 1120px.
 */
const content = 1120;
const twoCol = Math.round((content - 32) / 2);
const threeCol = Math.round((content - 48) / 3);
const fourCol = Math.round((content - 60) / 4);

const displayWidth = {
  "logo.png": 78,
  "classroom.jpg": 320,
  "about/about-1.webp": twoCol,
  "about/about-2.webp": twoCol,
  "about/who-we-are.webp": twoCol,
  "about/parental-counselling.webp": twoCol,
  "program/special-education.webp": twoCol,
  "program/functional-training.webp": twoCol,
  "program/functional-academics.webp": twoCol,
  "program/integrated-therapeutics.webp": twoCol,
  "program/co-curricular.webp": twoCol,
  "program/vocational-weaving.webp": twoCol,
  "program/vocational-assembly.webp": twoCol,
  "program/vocational-sewing.webp": twoCol,
  "program/employment-tailoring.webp": threeCol,
  "program/employment-workshop.webp": threeCol,
  "program/employment-weaving.webp": threeCol,
  "program/residential-garden.webp": twoCol,
  "program/residential-home.webp": twoCol,
  "program/residential-activity.webp": twoCol,
};

async function walk(dir, list = []) {
  for (const name of await readdir(dir)) {
    const full = path.join(dir, name);
    const info = await stat(full);
    if (info.isDirectory()) await walk(full, list);
    else if (/\.(webp|png|jpe?g|gif|avif)$/i.test(name)) list.push(full);
  }
  return list;
}

const files = await walk(imagesDir);
const rows = [];

for (const file of files) {
  const rel = path.relative(imagesDir, file).replaceAll("\\", "/");
  const info = await stat(file);
  let width = 0;
  let height = 0;
  try {
    const meta = await sharp(file).metadata();
    width = meta.width ?? 0;
    height = meta.height ?? 0;
  } catch {
    width = 0;
    height = 0;
  }
  const shown = displayWidth[rel] ?? (rel.startsWith("team/") ? fourCol : rel.startsWith("partners/") ? 220 : twoCol);
  const needed = shown * 2;
  rows.push({
    file: rel,
    width,
    height,
    kb: Math.round(info.size / 1024),
    shown,
    needed,
    short: width > 0 && width < needed,
  });
}

rows.sort((a, b) => a.file.localeCompare(b.file));
console.log("file\tpx\tkb\tshown\tneed\tshort");
for (const row of rows) {
  console.log(
    `${row.file}\t${row.width}x${row.height}\t${row.kb}\t${row.shown}\t${row.needed}\t${row.short ? "YES" : ""}`,
  );
}
const short = rows.filter((row) => row.short);
console.log(`\n${short.length} of ${rows.length} images are below 2x their display width.`);
