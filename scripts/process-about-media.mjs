import { createHash } from "node:crypto";
import { mkdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const rawDir = path.join(root, "raw-about");
const aboutDir = path.join(root, "public", "images", "about");
const partnerDir = path.join(root, "public", "images", "partners");

const photos = [
  ["raw-about", "33-scaled.jpg", "about-1.webp", "Three women at a table of handmade diyas, jewellery and folded textiles outside a Maithree centre.", "center 32%"],
  ["raw-about", "Maithree-5725-scaled.jpg", "about-2.webp", "People sewing and working at tables in a Maithree workshop with looms along the wall.", "28% 40%"],
  ["raw-photos", "DSC03523.JPG", "who-we-are.webp", "Children and teachers practising yoga together in a Maithree classroom.", "center 22%"],
  ["raw-photos", "DSC03504.JPG", "parental-counselling.webp", "A teacher seated with two children on yoga mats at Maithree.", "center 20%"],
];

const logoUrls = [
  "https://maithree.org/wp-content/uploads/2025/09/6.png",
  "https://maithree.org/wp-content/uploads/2025/09/7.png",
  "https://maithree.org/wp-content/uploads/2025/09/8.png",
  "https://maithree.org/wp-content/uploads/2025/09/9.png",
  "https://maithree.org/wp-content/uploads/2025/09/10.png",
  "https://maithree.org/wp-content/uploads/2025/09/11.png",
  "https://maithree.org/wp-content/uploads/2025/09/12.png",
  "https://maithree.org/wp-content/uploads/2025/09/13.png",
  "https://maithree.org/wp-content/uploads/2025/09/14.png",
  "https://maithree.org/wp-content/uploads/2025/09/15.png",
  "https://maithree.org/wp-content/uploads/2025/09/16.png",
  "https://maithree.org/wp-content/uploads/2025/09/18.png",
  "https://maithree.org/wp-content/uploads/2025/09/20.png",
  "https://maithree.org/wp-content/uploads/2025/09/21.png",
  "https://maithree.org/wp-content/uploads/2025/09/22.png",
  "https://maithree.org/wp-content/uploads/2025/09/23.png",
  "https://maithree.org/wp-content/uploads/2025/09/24.png",
  "https://maithree.org/wp-content/uploads/2025/09/25.png",
  "https://maithree.org/wp-content/uploads/2025/09/26.png",
  "https://maithree.org/wp-content/uploads/2026/04/17.png",
  "https://maithree.org/wp-content/uploads/2026/04/18.png",
  "https://maithree.org/wp-content/uploads/2026/04/19.png",
  "https://maithree.org/wp-content/uploads/2026/04/20.png",
  "https://maithree.org/wp-content/uploads/2026/04/21.png",
  "https://maithree.org/wp-content/uploads/2026/04/22.png",
  "https://maithree.org/wp-content/uploads/2026/04/23.png",
  "https://maithree.org/wp-content/uploads/2026/04/24.png",
  "https://maithree.org/wp-content/uploads/2026/03/Arche-Maithree.png",
  "https://maithree.org/wp-content/uploads/2026/03/Chola-Maithree.png",
  "https://maithree.org/wp-content/uploads/2026/03/TechM-logo.png",
  "https://maithree.org/wp-content/uploads/2026/03/Black-and-White-Circle-Global-Tech-Logo-512-x-512-px.png",
  "https://maithree.org/wp-content/uploads/2026/03/Black-and-White-Circle-Global-Tech-Logo-512-x-512-px-1.png",
  "https://maithree.org/wp-content/uploads/2026/04/PIP-Logo-e1775129963746.png",
  "https://maithree.org/wp-content/uploads/2026/04/PIP-Logo-e1775129963746-150x150.png",
  "https://maithree.org/wp-content/uploads/2025/12/Maithree-Logo.png",
];

function altFor(file) {
  const name = file.toLowerCase();
  if (name.includes("chola")) return "Chola";
  if (name.includes("arche")) return "Arche";
  if (name.includes("techm")) return "TechM";
  if (name.includes("pip")) return "PIP";
  return "Maithree partner logo";
}

function isOwnLogo(file) {
  return /maithree-logo/i.test(file);
}

async function fingerprint(input) {
  const buffer = await sharp(input).resize(32, 32, { fit: "fill" }).grayscale().raw().toBuffer();
  return createHash("sha1").update(buffer).digest("hex");
}

async function optimisePhoto(input, output) {
  const quality = 90;
  const result = await sharp(input)
    .rotate()
    .resize({ width: 2000, height: 2000, fit: "inside", withoutEnlargement: true })
    .webp({ quality, effort: 6 })
    .toBuffer();
  await sharp(result).toFile(output);
  const meta = await sharp(result).metadata();
  const blur = await sharp(result).resize(16).webp({ quality: 40 }).toBuffer();
  return {
    width: meta.width,
    height: meta.height,
    bytes: result.length,
    quality,
    blurDataURL: `data:image/webp;base64,${blur.toString("base64")}`,
  };
}

await mkdir(rawDir, { recursive: true });
await mkdir(aboutDir, { recursive: true });
await mkdir(partnerDir, { recursive: true });

const images = [];

for (const [folder, sourceName, filename, alt, objectPosition] of photos) {
  const source = path.join(root, folder, sourceName);
  await stat(source);
  const output = path.join(aboutDir, filename);
  const info = await optimisePhoto(source, output);
  images.push({
    src: `/images/about/${filename}`,
    alt,
    objectPosition,
    width: info.width,
    height: info.height,
    blurDataURL: info.blurDataURL,
    bytes: info.bytes,
  });
  console.log(`${filename} ${info.width}x${info.height} ${Math.round(info.bytes / 1024)}KB q${info.quality}`);
}

const seen = new Map();
const ownLogo = await fingerprint(path.join(root, "public", "images", "logo.png"));
const partners = [];
const skipped = [];

for (const url of logoUrls) {
  const filename = decodeURIComponent(url.split("/").pop());
  if (isOwnLogo(filename)) {
    skipped.push(`${filename} (Maithree's own logo)`);
    continue;
  }
  const response = await fetch(url);
  if (!response.ok) {
    skipped.push(`${filename} (HTTP ${response.status})`);
    continue;
  }
  const input = Buffer.from(await response.arrayBuffer());
  let hash;
  try {
    hash = await fingerprint(input);
  } catch {
    skipped.push(`${filename} (not an image)`);
    continue;
  }
  if (hash === ownLogo) {
    skipped.push(`${filename} (matches the Maithree logo)`);
    continue;
  }
  if (seen.has(hash)) {
    skipped.push(`${filename} (duplicate of ${seen.get(hash)})`);
    continue;
  }
  seen.set(hash, filename);
  const output = path.join(partnerDir, filename);
  await sharp(input)
    .resize({ width: 400, height: 400, fit: "inside", withoutEnlargement: true })
    .png({ compressionLevel: 9, quality: 80 })
    .toFile(output);
  const meta = await sharp(output).metadata();
  const bytes = (await stat(output)).size;
  partners.push({
    src: `/images/partners/${filename}`,
    alt: altFor(filename),
    width: meta.width,
    height: meta.height,
  });
  console.log(`logo ${filename} ${meta.width}x${meta.height} ${Math.round(bytes / 1024)}KB`);
}

await writeFile(
  path.join(root, "content", "about.media.json"),
  JSON.stringify({ images, partners, skipped }, null, 2),
);

const aboutBytes = (await readdir(aboutDir)).length;
console.log("SKIPPED");
for (const line of skipped) console.log(line);
console.log(`about files ${aboutBytes}`);
