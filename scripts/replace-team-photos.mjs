import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const rawDir = path.join(root, "raw-team-hd");
const cardDir = path.join(root, "public", "images", "team");
const hdDir = path.join(cardDir, "hd");
const photosPath = path.join(root, "content", "team.photos.json");

/** File name → existing team slug. Site names stay unchanged. */
const replacements = [
  ["Dr.-K.-Prabakar-Hon.-President.png", "dr-k-prabakar"],
  ["Mr.-P.-John-Rajkumar-Hon.-Secretary.png", "p-john-rajkumar"],
  ["Mr.-Pandian-Advisor.png", "pandian"],
  ["Mr.-R.-Kumar-EC-Member.png", "r-kumar"],
  ["Mr.-R.-Subramanian-EC-Member.png", "subramani-j"],
  ["Mrs.-Annapoorani-Suresh-EC-Member.png", "annapoorani"],
  ["Mr.-R.-Bala-Krishnan-Patron-Advisor.png", "r-bala-krishnan"],
  ["Mr.-Ahmed-Sirajjudeen-Patron-Advisor.png", "ahmed-sirajjudeen"],
  ["VIJAYAPRATHAP-RVEM-VOCATION-TRAINING-COORDINATOR.png", "vijay-pratap"],
];

function luminance(r, g, b) {
  return 0.299 * r + 0.587 * g + 0.114 * b;
}

function edgeDepth(samples) {
  const limit = Math.min(samples.length, Math.max(80, Math.floor(samples.length * 0.15)));
  let i = 0;
  while (i < limit && samples[i] > 230) i++;
  let lastDark = i - 1;
  for (let j = i; j < limit; j++) {
    if (samples[j] < 80) lastDark = j;
  }
  // Past the black border (or past white if no dark band was found)
  const pastFrame = Math.max(i, lastDark + 1);
  return pastFrame;
}

async function measureFrame(buffer) {
  const { data, info } = await sharp(buffer).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const w = info.width;
  const h = info.height;
  const ch = info.channels;
  const at = (x, y) => {
    const i = (y * w + x) * ch;
    return luminance(data[i], data[i + 1], data[i + 2]);
  };

  const midX = Math.floor(w / 2);
  const midY = Math.floor(h / 2);
  const leftSamples = Array.from({ length: Math.min(w, 200) }, (_, x) => at(x, midY));
  const rightSamples = Array.from({ length: Math.min(w, 200) }, (_, x) => at(w - 1 - x, midY));
  const topSamples = Array.from({ length: Math.min(h, 200) }, (_, y) => at(midX, y));
  const bottomSamples = Array.from({ length: Math.min(h, 200) }, (_, y) => at(midX, h - 1 - y));

  let left = edgeDepth(leftSamples);
  let right = edgeDepth(rightSamples);
  let top = edgeDepth(topSamples);
  let bottom = edgeDepth(bottomSamples);

  // Extra 1% inset so no black fringe remains
  const insetX = Math.max(2, Math.round(w * 0.01));
  const insetY = Math.max(2, Math.round(h * 0.01));
  left += insetX;
  right += insetX;
  top += insetY;
  bottom += insetY;

  const width = w - left - right;
  const height = h - top - bottom;
  if (width < w * 0.5 || height < h * 0.5) {
    throw new Error(`Crop too aggressive: ${w}x${h} -> left=${left} right=${right} top=${top} bottom=${bottom}`);
  }

  return { left, top, width, height, sourceWidth: w, sourceHeight: h };
}

async function edgeHasFrameColour(buffer, side) {
  const { data, info } = await sharp(buffer).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const w = info.width;
  const h = info.height;
  const ch = info.channels;
  const samples = [];
  const take = (x, y) => {
    const i = (y * w + x) * ch;
    samples.push(luminance(data[i], data[i + 1], data[i + 2]));
  };
  if (side === "left") {
    for (let y = Math.floor(h * 0.2); y < Math.floor(h * 0.8); y += 8) take(0, y);
    for (let y = Math.floor(h * 0.2); y < Math.floor(h * 0.8); y += 8) take(1, y);
  } else if (side === "right") {
    for (let y = Math.floor(h * 0.2); y < Math.floor(h * 0.8); y += 8) take(w - 1, y);
    for (let y = Math.floor(h * 0.2); y < Math.floor(h * 0.8); y += 8) take(w - 2, y);
  } else if (side === "top") {
    for (let x = Math.floor(w * 0.2); x < Math.floor(w * 0.8); x += 8) take(x, 0);
    for (let x = Math.floor(w * 0.2); x < Math.floor(w * 0.8); x += 8) take(x, 1);
  } else {
    for (let x = Math.floor(w * 0.2); x < Math.floor(w * 0.8); x += 8) take(x, h - 1);
    for (let x = Math.floor(w * 0.2); x < Math.floor(w * 0.8); x += 8) take(x, h - 2);
  }
  const whiteShare = samples.filter((v) => v > 240).length / samples.length;
  const darkShare = samples.filter((v) => v < 40).length / samples.length;
  // White studio backgrounds are fine; only a remaining black frame is a problem.
  return { whiteShare, darkShare, edgeOk: darkShare < 0.05 };
}

await mkdir(cardDir, { recursive: true });
await mkdir(hdDir, { recursive: true });

const photos = JSON.parse(await readFile(photosPath, "utf8"));
const report = [];

for (const [fileName, slug] of replacements) {
  if (!photos[slug]) {
    console.log("SKIP missing slug in team.photos.json", slug);
    report.push({ fileName, slug, skipped: "missing slug" });
    continue;
  }

  const sourcePath = path.join(rawDir, fileName);
  const original = await readFile(sourcePath);
  const meta = await sharp(original).metadata();
  const crop = await measureFrame(original);

  const trimmed = await sharp(original)
    .rotate()
    .extract({ left: crop.left, top: crop.top, width: crop.width, height: crop.height })
    .toBuffer();

  const checks = {
    left: await edgeHasFrameColour(trimmed, "left"),
    right: await edgeHasFrameColour(trimmed, "right"),
    top: await edgeHasFrameColour(trimmed, "top"),
    bottom: await edgeHasFrameColour(trimmed, "bottom"),
  };
  const dirty = Object.entries(checks).filter(([, v]) => !v.edgeOk);
  let finalTrimmed = trimmed;
  if (dirty.length) {
    // One more 1% nudge if a frame colour remains
    const tw = (await sharp(trimmed).metadata()).width;
    const th = (await sharp(trimmed).metadata()).height;
    const extraX = Math.max(2, Math.round(tw * 0.01));
    const extraY = Math.max(2, Math.round(th * 0.01));
    const padL = dirty.some(([s]) => s === "left") ? extraX : 0;
    const padR = dirty.some(([s]) => s === "right") ? extraX : 0;
    const padT = dirty.some(([s]) => s === "top") ? extraY : 0;
    const padB = dirty.some(([s]) => s === "bottom") ? extraY : 0;
    finalTrimmed = await sharp(trimmed)
      .extract({
        left: padL,
        top: padT,
        width: tw - padL - padR,
        height: th - padT - padB,
      })
      .toBuffer();
  }

  const trimMeta = await sharp(finalTrimmed).metadata();

  const hdBuffer = await sharp(finalTrimmed)
    .resize({
      width: 2000,
      height: 2000,
      fit: "inside",
      withoutEnlargement: true,
    })
    .webp({ quality: 92 })
    .toBuffer();
  const hdMeta = await sharp(hdBuffer).metadata();
  const hdPath = path.join(hdDir, `${slug}.webp`);
  await writeFile(hdPath, hdBuffer);

  const cardBuffer = await sharp(finalTrimmed)
    .resize({ width: 800, withoutEnlargement: true })
    .webp({ quality: 88 })
    .toBuffer();
  const cardMeta = await sharp(cardBuffer).metadata();
  const cardPath = path.join(cardDir, `${slug}.webp`);
  await writeFile(cardPath, cardBuffer);

  const blur = await sharp(cardBuffer).resize(16).webp({ quality: 40 }).toBuffer();

  const finalEdges = {
    left: await edgeHasFrameColour(finalTrimmed, "left"),
    right: await edgeHasFrameColour(finalTrimmed, "right"),
    top: await edgeHasFrameColour(finalTrimmed, "top"),
    bottom: await edgeHasFrameColour(finalTrimmed, "bottom"),
  };

  photos[slug] = {
    ...photos[slug],
    card: `/images/team/${slug}.webp`,
    hd: `/images/team/hd/${slug}.webp`,
    cardWidth: cardMeta.width,
    cardHeight: cardMeta.height,
    hdWidth: hdMeta.width,
    hdHeight: hdMeta.height,
    blurDataURL: `data:image/webp;base64,${blur.toString("base64")}`,
    originalWidth: meta.width,
    originalHeight: meta.height,
    cardBytes: cardBuffer.length,
    hdBytes: hdBuffer.length,
  };

  const row = {
    slug,
    fileName,
    original: `${meta.width}x${meta.height}`,
    crop: `${crop.left},${crop.top} ${crop.width}x${crop.height}`,
    trimmed: `${trimMeta.width}x${trimMeta.height}`,
    card: `${cardMeta.width}x${cardMeta.height} ${Math.round(cardBuffer.length / 1024)}KB`,
    hd: `${hdMeta.width}x${hdMeta.height} ${Math.round(hdBuffer.length / 1024)}KB`,
    edgesOk: Object.values(finalEdges).every((e) => e.edgeOk),
    edgeDetail: Object.fromEntries(
      Object.entries(finalEdges).map(([k, v]) => [k, { white: +v.whiteShare.toFixed(2), dark: +v.darkShare.toFixed(2) }]),
    ),
  };
  report.push(row);
  console.log(JSON.stringify(row));
}

await writeFile(photosPath, `${JSON.stringify(photos, null, 2)}\n`);
console.log("UPDATED", photosPath);
console.log("DONE", report.length);
