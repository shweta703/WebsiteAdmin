import { mkdir, writeFile, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const rawDir = path.join(root, "raw-team");
const outDir = path.join(root, "public", "images", "team");

const people = [
  ["dr-k-prabakar", "https://maithree.org/wp-content/uploads/2026/03/Dr.-K.-Prabakar-Hon.-President.jpg"],
  ["p-john-rajkumar", "https://maithree.org/wp-content/uploads/2026/03/Mr.-P.-John-Rajkumar-Hon.-Secretary.jpg"],
  ["m-jaya-saraswathi", "https://maithree.org/wp-content/uploads/2026/03/Mrs.-M.-Jaya-Saraswathi-Hon.-Treasurer.jpg"],
  ["kousalya-murali", "https://maithree.org/wp-content/uploads/2026/03/Mrs.-Kousalya-Murali-Hon.-Vice-President.jpg"],
  ["uma-sridhar", "https://maithree.org/wp-content/uploads/2026/03/Mrs.-Uma-Sridhar-Hon.-Vice-President.jpg"],
  ["annapoorani", "https://maithree.org/wp-content/uploads/2026/03/Mrs.-Annapoorani-Suresh-EC-Member.jpg"],
  ["sriram", "https://maithree.org/wp-content/uploads/2026/03/Mr.-Sriram-EC-Member.jpg"],
  ["r-kumar", "https://maithree.org/wp-content/uploads/2026/03/Mr.-R.-Kumar-EC-Member.jpg"],
  ["subramani-j", "https://maithree.org/wp-content/uploads/2026/03/Mr.-R.-Subramanian-EC-Member.jpg"],
  ["priya-rajkumar", "https://maithree.org/wp-content/uploads/2026/03/Mrs.-Priya-Rajkumar-Head-Technical-Services.jpg"],
  ["pandian", "https://maithree.org/wp-content/uploads/2026/03/Mr.-Pandian-Advisor.jpg"],
  ["usha-rani", "https://maithree.org/wp-content/uploads/2026/03/Mrs-Usha-Rani-Head-Residential-Services-1.jpg"],
  ["r-bala-krishnan", "https://maithree.org/wp-content/uploads/2026/03/Mr.-R.-Bala-Krishnan-Patron-Advisor.jpg"],
  ["sumitra-manoharan", "https://maithree.org/wp-content/uploads/2026/03/Mrs.-Sumitra-Manoharan-Patron-Advisor.jpg"],
  ["ahmed-sirajjudeen", "https://maithree.org/wp-content/uploads/2026/03/Mr.-Ahmed-Sirajjudeen-Patron-Advisor.jpg"],
  ["muthulakshmi", "https://maithree.org/wp-content/uploads/2026/03/Mrs.-Muthulakshmi-Patron-Advisor.jpg"],
  ["b-hemavathy", "https://maithree.org/wp-content/uploads/2026/03/B.-HEMAVATHY-EMVM.jpg"],
  ["s-karpagam", "https://maithree.org/wp-content/uploads/2026/03/S.-KARPAGAM-EPBR.jpg"],
  ["lalitha", "https://maithree.org/wp-content/uploads/2026/03/L.-LALITHA-EKKN.jpg"],
  ["malarvizhi", "https://maithree.org/wp-content/uploads/2026/03/S.-MALARVIZHI-EULL.jpg"],
  ["m-bharathi", "https://maithree.org/wp-content/uploads/2026/03/M.-BHARATHI-ETME.jpg"],
  ["s-manochitra", "https://maithree.org/wp-content/uploads/2026/03/C.-MANOCHITHRA-ETMW.jpg"],
  ["b-manjuthanammal", "https://maithree.org/wp-content/uploads/2026/03/MANJU-THANAMMAL-ECSI-WCSI.jpg"],
  ["n-geetha", "https://maithree.org/wp-content/uploads/2026/03/GEETHA-NARAYANAN-ECPT-WCPT.jpg"],
  ["padmasujatha", "https://maithree.org/wp-content/uploads/2026/03/P.V.-PADMA-SUJATHA-WPBR.jpg"],
  ["s-aruna", "https://maithree.org/wp-content/uploads/2026/03/S.-ARUNA-WVKM.jpg"],
  ["arunmozhi", "https://maithree.org/wp-content/uploads/2026/03/A.-ARUNMOZHI-WPAL.jpg"],
  ["m-sankari", "https://maithree.org/wp-content/uploads/2026/03/M.-SANKARI-WTMW.jpg"],
  ["r-dhanalakshmi", "https://maithree.org/wp-content/uploads/2026/03/R.-DHANALAKSHMI-WSSN.jpg"],
  ["vijay-pratap", "https://maithree.org/wp-content/uploads/2026/03/VIJAYAPRATHAP-RVEM-VOCATION-TRAINING-COORDINATOR.jpg"],
  ["b-duraimurugan", "https://maithree.org/wp-content/uploads/2026/03/B.-DURAIMURUGAN-RVEM-WARDEN-RESIDENTIAL-SERVICES.jpg"],
  ["r-nandhakumar", "https://maithree.org/wp-content/uploads/2026/03/NANDHAKUMAR-RVEM-LIFESKILLS-TRAINING-COORDINATOR.jpg"],
];

async function encode(input, { width, quality }) {
  let q = quality;
  let buffer = await sharp(input)
    .rotate()
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: q })
    .toBuffer();
  while (buffer.length > 80 * 1024 && q > 46 && width <= 600) {
    q -= 6;
    buffer = await sharp(input)
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: q })
      .toBuffer();
  }
  return { buffer, quality: q };
}

await mkdir(rawDir, { recursive: true });
await mkdir(outDir, { recursive: true });

const report = {};
const failed = [];

for (const [slug, url] of people) {
  const response = await fetch(url);
  if (!response.ok) {
    failed.push(`${slug} HTTP ${response.status}`);
    console.log("FAIL", slug, response.status);
    continue;
  }
  const original = Buffer.from(await response.arrayBuffer());
  const rawPath = path.join(rawDir, `${slug}.jpg`);
  await writeFile(rawPath, original);
  const meta = await sharp(original).metadata();
  const card = await encode(original, { width: 600, quality: 78 });
  const cardPath = path.join(outDir, `${slug}.webp`);
  await writeFile(cardPath, card.buffer);
  const cardMeta = await sharp(card.buffer).metadata();
  const blur = await sharp(card.buffer).resize(12).webp({ quality: 40 }).toBuffer();
  let hd = null;
  let hdMeta = null;
  if ((meta.width ?? 0) >= 900) {
    const hdBuffer = await sharp(original)
      .rotate()
      .resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 85 })
      .toBuffer();
    await writeFile(path.join(outDir, `${slug}-hd.webp`), hdBuffer);
    hdMeta = await sharp(hdBuffer).metadata();
    hd = `/images/team/${slug}-hd.webp`;
  }
  report[slug] = {
    card: `/images/team/${slug}.webp`,
    hd,
    cardWidth: cardMeta.width,
    cardHeight: cardMeta.height,
    hdWidth: hdMeta?.width ?? null,
    hdHeight: hdMeta?.height ?? null,
    blurDataURL: `data:image/webp;base64,${blur.toString("base64")}`,
    originalWidth: meta.width,
    originalHeight: meta.height,
    cardBytes: card.buffer.length,
    hdBytes: hd ? (await stat(path.join(outDir, `${slug}-hd.webp`))).size : 0,
  };
  console.log(
    `${slug} original ${meta.width}x${meta.height} card ${cardMeta.width}x${cardMeta.height} ${Math.round(card.buffer.length / 1024)}KB hd ${hd ? "yes" : "no"}`,
  );
}

await writeFile(path.join(root, "content", "team.photos.json"), JSON.stringify(report, null, 2));
console.log("FAILED", failed.length ? failed.join("; ") : "none");
