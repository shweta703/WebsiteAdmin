/**
 * Rebuild optimised images from the raw folders.
 * WebP quality 90 (88 for team cards). Never upscales. No small-file cap.
 * Run: node scripts/reprocess-images.mjs
 */
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();

const aboutMap = [
  ["raw-about", "33-scaled.jpg", "about-1.webp", 2000],
  ["raw-about", "Maithree-5725-scaled.jpg", "about-2.webp", 2000],
  ["raw-photos", "DSC03523.JPG", "who-we-are.webp", 2000],
  ["raw-photos", "DSC03504.JPG", "parental-counselling.webp", 2000],
];

const programMap = [
  ["VT5.png", "special-education.webp", 1600],
  ["Teaching.png", "functional-training.webp", 1600],
  ["T2.png", "functional-academics.webp", 1600],
  ["G10.png", "integrated-therapeutics.webp", 1600],
  ["T4.png", "co-curricular.webp", 1600],
  ["Aakruti-life.png", "vocational-weaving.webp", 2400],
  ["VA-Emp4.png", "vocational-assembly.webp", 1600],
  ["VA-Emp3.png", "vocational-sewing.webp", 1600],
  ["G2.png", "employment-tailoring.webp", 1600],
  ["G11.png", "employment-workshop.webp", 1600],
  ["working.png", "employment-weaving.webp", 1600],
  ["RC2.png", "residential-garden.webp", 1600],
  ["RC1.png", "residential-home.webp", 2400],
  ["RC3-1.png", "residential-activity.webp", 1600],
];

async function toWebp(input, { maxEdge, quality }) {
  return sharp(input)
    .rotate()
    .resize({ width: maxEdge, height: maxEdge, fit: "inside", withoutEnlargement: true })
    .webp({ quality, effort: 6 })
    .toBuffer();
}

async function blurOf(buffer) {
  const blur = await sharp(buffer).resize(16).webp({ quality: 40 }).toBuffer();
  return `data:image/webp;base64,${blur.toString("base64")}`;
}

const aboutJsonPath = path.join(root, "content", "about.media.json");
const aboutJson = JSON.parse(await readFile(aboutJsonPath, "utf8"));

for (const [folder, sourceName, filename, maxEdge] of aboutMap) {
  const buffer = await toWebp(path.join(root, folder, sourceName), { maxEdge, quality: 90 });
  const output = path.join(root, "public", "images", "about", filename);
  await writeFile(output, buffer);
  const meta = await sharp(buffer).metadata();
  const record = aboutJson.images.find((item) => item.src.endsWith(filename));
  if (record) {
    record.width = meta.width;
    record.height = meta.height;
    record.blurDataURL = await blurOf(buffer);
    record.bytes = buffer.length;
  }
  console.log(`about ${filename} ${meta.width}x${meta.height} ${Math.round(buffer.length / 1024)}KB`);
}

const programJsonPath = path.join(root, "content", "program.images.json");
const programJson = JSON.parse(await readFile(programJsonPath, "utf8"));
for (const [sourceName, filename, maxEdge] of programMap) {
  const buffer = await toWebp(path.join(root, "raw-program", sourceName), { maxEdge, quality: 90 });
  await writeFile(path.join(root, "public", "images", "program", filename), buffer);
  const meta = await sharp(buffer).metadata();
  const record = programJson.find((item) => item.src.endsWith(filename));
  if (record) {
    record.width = meta.width;
    record.height = meta.height;
    record.blurDataURL = await blurOf(buffer);
    record.bytes = buffer.length;
    record.quality = 90;
  }
  console.log(`program ${filename} ${meta.width}x${meta.height} ${Math.round(buffer.length / 1024)}KB`);
}

const teamJsonPath = path.join(root, "content", "team.photos.json");
const teamJson = JSON.parse(await readFile(teamJsonPath, "utf8"));
const noHd = [];
for (const slug of Object.keys(teamJson)) {
  const input = path.join(root, "raw-team", `${slug}.jpg`);
  const original = await sharp(input).metadata();
  const card = await toWebp(input, { maxEdge: 800, quality: 88 });
  await writeFile(path.join(root, "public", "images", "team", `${slug}.webp`), card);
  const cardMeta = await sharp(card).metadata();
  let hd = null;
  let hdMeta = null;
  if ((original.width ?? 0) >= 900) {
    const hdBuffer = await toWebp(input, { maxEdge: 2000, quality: 92 });
    await writeFile(path.join(root, "public", "images", "team", `${slug}-hd.webp`), hdBuffer);
    hdMeta = await sharp(hdBuffer).metadata();
    hd = `/images/team/${slug}-hd.webp`;
  } else {
    noHd.push(`${slug} ${original.width}x${original.height}`);
  }
  teamJson[slug] = {
    ...teamJson[slug],
    card: `/images/team/${slug}.webp`,
    hd,
    cardWidth: cardMeta.width,
    cardHeight: cardMeta.height,
    hdWidth: hdMeta?.width ?? null,
    hdHeight: hdMeta?.height ?? null,
    blurDataURL: await blurOf(card),
    originalWidth: original.width,
    originalHeight: original.height,
    cardBytes: card.length,
    hdBytes: 0,
  };
  console.log(`team ${slug} card ${cardMeta.width}x${cardMeta.height} ${Math.round(card.length / 1024)}KB hd ${hd ? "yes" : "no"}`);
}

for (const logo of aboutJson.partners) {
  const filename = logo.src.split("/").pop();
  const local = path.join(root, "public", "images", "partners", filename);
  const current = await sharp(local).metadata();
  if ((current.width ?? 0) >= 440 && (current.height ?? 0) >= 220) continue;
  const candidates = [
    `https://maithree.org/wp-content/uploads/2025/09/${filename}`,
    `https://maithree.org/wp-content/uploads/2026/03/${filename}`,
    `https://maithree.org/wp-content/uploads/2026/04/${filename}`,
  ];
  let best = null;
  for (const url of candidates) {
    const response = await fetch(url);
    if (!response.ok) continue;
    const input = Buffer.from(await response.arrayBuffer());
    try {
      const meta = await sharp(input).metadata();
      if (!best || (meta.width ?? 0) > best.meta.width) best = { input, meta };
    } catch {
      /* not an image */
    }
  }
  if (!best || (best.meta.width ?? 0) <= (current.width ?? 0)) {
    console.log(`partner ${filename} kept ${current.width}x${current.height}`);
    continue;
  }
  const buffer = await sharp(best.input)
    .resize({ width: 880, height: 880, fit: "inside", withoutEnlargement: true })
    .png({ compressionLevel: 9, effort: 9 })
    .toBuffer();
  await writeFile(local, buffer);
  const meta = await sharp(buffer).metadata();
  logo.width = meta.width;
  logo.height = meta.height;
  console.log(`partner ${filename} ${current.width} -> ${meta.width}x${meta.height} ${Math.round(buffer.length / 1024)}KB`);
}

await writeFile(aboutJsonPath, JSON.stringify(aboutJson, null, 2));
await writeFile(programJsonPath, JSON.stringify(programJson, null, 2));
await writeFile(teamJsonPath, JSON.stringify(teamJson, null, 2));
console.log("\nNO HD (original under 900px):");
for (const line of noHd) console.log(line);
