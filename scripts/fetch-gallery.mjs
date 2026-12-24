/**
 * Download the live gallery albums and write grid + HD WebP files.
 * Prefers the file without "-scaled" when it is larger.
 */
import { mkdir, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const base = "https://maithree.org/wp-content/uploads/2026/03/";
const rawDir = path.join(root, "raw-gallery");
const gridDir = path.join(root, "public", "images", "gallery");
const hdDir = path.join(gridDir, "hd");

const albums = [
  {
    id: "maithree-students",
    files: [
      "Maithree-6032-scaled.jpg",
      "Maithree-5812-scaled.jpg",
      "Maithree-6272-scaled.jpg",
      "Maithree-6127-scaled.jpg",
      "Maithree-6189-resized-01-scaled.jpg",
      "Maithree-5725-1-scaled.jpg",
      "Maithree-6174-scaled.jpg",
      "Maithree-6273-scaled.jpg",
      "Maithree-6346-scaled.jpg",
      "Maithree-6341-scaled.jpg",
      "Maithree-5883-scaled.jpg",
      "Maithree-6197-scaled.jpg",
      "Maithree-6235-scaled.jpg",
      "Maithree-6244-scaled.jpg",
      "Maithree-6181-scaled.jpg",
      "Maithree-5961-scaled.jpg",
      "Maithree-6309-scaled.jpg",
    ],
  },
  {
    id: "vocational-photo",
    files: [
      "27-scaled.jpg",
      "29-scaled.jpg",
      "30-scaled.jpg",
      "31-scaled.jpg",
      "5-scaled.jpg",
      "9-scaled.jpg",
      "10-scaled.jpg",
      "13-scaled.jpg",
      "16-scaled.jpg",
      "20-scaled.jpg",
      "33-1-scaled.jpg",
      "23-scaled.jpg",
      "24-scaled.jpg",
      "26-scaled.jpg",
      "28-scaled.jpg",
      "32-scaled.jpg",
      "38-scaled.jpg",
      "39-scaled.jpg",
      "4-scaled.jpg",
      "8-scaled.jpg",
      "18-scaled.jpg",
      "19-1-scaled.jpg",
      "21-scaled.jpg",
    ],
  },
  {
    id: "annual-day-2023",
    files: [
      "RJN_0535-scaled.jpg",
      "RJN_0473-scaled.jpg",
      "RJN_0633-scaled.jpg",
      "RJN_0617-scaled.jpg",
      "RJN_0339-scaled.jpg",
      "RJN_0450-scaled.jpg",
      "RJN_0529-scaled.jpg",
      "RJN_0635-scaled.jpg",
      "RJN_0456-scaled.jpg",
      "RJN_0533-scaled.jpg",
      "RJN_0624-scaled.jpg",
      "RJN_0351-scaled.jpg",
      "RJN_0472-scaled.jpg",
      "RJN_0474-scaled.jpg",
      "RJN_0527-scaled.jpg",
      "RJN_0534-scaled.jpg",
    ],
  },
  {
    id: "annual-day-2025",
    files: [
      "DSC_9601-1-scaled.jpg",
      "DSC_9103-1-scaled.jpg",
      "DSC_9179-scaled.jpg",
      "DSC_9125-scaled.jpg",
      "DSC_9221-scaled.jpg",
      "DSC_9339-1-scaled.jpg",
    ],
  },
  {
    id: "sports-day-2023",
    files: [
      "DSC_4434-scaled.jpg",
      "0H8A1474-scaled.jpg",
      "5B4A7686-scaled.jpg",
      "0H8A1157-1-scaled.jpg",
      "0H8A1519-scaled.jpg",
      "5B4A7749-scaled.jpg",
    ],
  },
  {
    id: "sports-day-2024",
    files: [
      "MG_6609-scaled.jpg",
      "MG_6586-scaled.jpg",
      "MG_6240-scaled.jpg",
      "MG_6329-scaled.jpg",
      "MG_6417-scaled.jpg",
    ],
  },
  {
    id: "sports-day-2025",
    files: [
      "IMG_0225-scaled.jpg",
      "5B4A2426-1-scaled.jpg",
      "5B4A2469-scaled.jpg",
      "5B4A2472-scaled.jpg",
      "5B4A2478-scaled.jpg",
      "5B4A8182-scaled.jpg",
      "IMG_0285-scaled.jpg",
      "MG_6240-1-scaled.jpg",
      "5B4A2446-scaled.jpg",
    ],
  },
];

async function fetchImage(filename) {
  const response = await fetch(base + filename);
  if (!response.ok) return null;
  const buffer = Buffer.from(await response.arrayBuffer());
  try {
    const meta = await sharp(buffer).metadata();
    if (!meta.width) return null;
    return { buffer, width: meta.width, height: meta.height };
  } catch {
    return null;
  }
}

async function webp(input, maxEdge, quality) {
  return sharp(input)
    .rotate()
    .resize({ width: maxEdge, height: maxEdge, fit: "inside", withoutEnlargement: true })
    .webp({ quality, effort: 6 })
    .toBuffer();
}

await mkdir(rawDir, { recursive: true });
await mkdir(gridDir, { recursive: true });
await mkdir(hdDir, { recursive: true });

for (const name of await readdir(gridDir)) {
  if (name.startsWith("dsc")) await rm(path.join(gridDir, name));
}
for (const name of await readdir(hdDir)) {
  if (name.startsWith("dsc")) await rm(path.join(hdDir, name));
}

const records = [];
for (const album of albums) {
  for (const scaledName of album.files) {
    const plainName = scaledName.replace(/-scaled(?=\.)/, "");
    const plain = plainName === scaledName ? null : await fetchImage(plainName);
    const scaled = await fetchImage(scaledName);
    const chosen = plain && scaled
      ? plain.width * plain.height >= scaled.width * scaled.height
        ? { ...plain, name: plainName }
        : { ...scaled, name: scaledName }
      : plain
        ? { ...plain, name: plainName }
        : scaled
          ? { ...scaled, name: scaledName }
          : null;
    if (!chosen) {
      console.log("FAIL", scaledName);
      continue;
    }
    const id = scaledName.replace(/-scaled\.jpg$/i, "").toLowerCase();
    await writeFile(path.join(rawDir, chosen.name), chosen.buffer);
    const grid = await webp(chosen.buffer, 1200, 90);
    const hd = await webp(chosen.buffer, 2000, 92);
    await writeFile(path.join(gridDir, `${id}.webp`), grid);
    await writeFile(path.join(hdDir, `${id}.webp`), hd);
    const gridMeta = await sharp(grid).metadata();
    const blur = await sharp(grid).resize(16).webp({ quality: 40 }).toBuffer();
    records.push({
      id,
      album: album.id,
      src: `/images/gallery/${id}.webp`,
      hdSrc: `/images/gallery/hd/${id}.webp`,
      width: gridMeta.width,
      height: gridMeta.height,
      source: `${chosen.width}x${chosen.height}`,
      sourceFile: chosen.name,
      gridKb: Math.round(grid.length / 1024),
      hdKb: Math.round(hd.length / 1024),
      blurDataURL: `data:image/webp;base64,${blur.toString("base64")}`,
    });
    console.log(album.id, id, chosen.name, `${chosen.width}x${chosen.height}`, `grid ${gridMeta.width} ${Math.round(grid.length / 1024)}KB`);
  }
}

await writeFile(path.join(root, "content", "gallery.media.json"), JSON.stringify(records, null, 2));
console.log("TOTAL", records.length);
