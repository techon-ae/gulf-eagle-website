/**
 * Favicon set + default Open Graph image. Run with: npm run brand
 *
 * The only logo available is a 280x60 raster, so the emblem (about 50 px) is
 * upscaled for icons. Replace LOGO with a vector/large file when GEC supplies one;
 * the outputs will then be sharp.
 */
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const RAW = path.join(ROOT, "assets-source/raw/Gulf-Eagle-Website-Images");
const LOGO = path.join(RAW, "01-originals/img/logo.png");
const EMBLEM = { left: 3, top: 2, width: 53, height: 56 }; // red/grey square mark, left of the wordmark
const OG_PHOTO = path.join(RAW, "03-brochure/photo-crops/al-nahyan-tower.png");

async function emblemOn(size: number, pad: number, bg = "#ffffff") {
  const inner = size - pad * 2;
  const mark = await sharp(LOGO)
    .extract(EMBLEM)
    .resize(inner, inner, { fit: "contain", background: bg, kernel: "lanczos3" })
    .png()
    .toBuffer();
  return sharp({ create: { width: size, height: size, channels: 4, background: bg } })
    .composite([{ input: mark, left: pad, top: pad }])
    .png();
}

async function main() {
  await fs.mkdir(path.join(ROOT, "public/icons"), { recursive: true });
  await fs.mkdir(path.join(ROOT, "public/og"), { recursive: true });

  // Next.js file-convention icons (auto <link> tags).
  await (await emblemOn(512, 24)).toFile(path.join(ROOT, "src/app/icon.png"));
  await (await emblemOn(180, 16)).toFile(path.join(ROOT, "src/app/apple-icon.png"));
  // Manifest icons.
  await (await emblemOn(192, 10)).toFile(path.join(ROOT, "public/icons/icon-192.png"));
  await (await emblemOn(512, 24)).toFile(path.join(ROOT, "public/icons/icon-512.png"));
  await (await emblemOn(512, 96)).toFile(path.join(ROOT, "public/icons/icon-512-maskable.png"));

  // Default OG image: 1200x630, black brand panel + real GEC tower photo.
  const photo = await sharp(OG_PHOTO).resize(450, 630, { fit: "cover", position: "top" }).toBuffer();
  const logo = await sharp(LOGO).resize({ width: 420, kernel: "lanczos3" }).toBuffer();
  const logoCard = await sharp({ create: { width: 452, height: 122, channels: 4, background: "#ffffff" } })
    .composite([{ input: logo, left: 16, top: 16 }])
    .png()
    .toBuffer();
  const text = Buffer.from(`<svg width="750" height="630" xmlns="http://www.w3.org/2000/svg">
    <style>.t{font-family:'Segoe UI',Arial,sans-serif;font-weight:700;fill:#fff}.s{font-family:'Segoe UI',Arial,sans-serif;fill:#bdbdbd}</style>
    <text x="60" y="330" class="t" font-size="54">Building excellence</text>
    <text x="60" y="398" class="t" font-size="54">One project at a time</text>
    <text x="60" y="470" class="s" font-size="26">Towers · Villas · Steel &amp; K-Span · MEP</text>
    <text x="60" y="510" class="s" font-size="26">Abu Dhabi, UAE · Since 1994</text>
    <rect x="60" y="560" width="120" height="8" rx="4" fill="#e83627"/>
  </svg>`);
  await sharp({ create: { width: 1200, height: 630, channels: 3, background: "#000000" } })
    .composite([
      { input: text, left: 0, top: 0 },
      { input: logoCard, left: 60, top: 60 },
      { input: photo, left: 750, top: 0 },
    ])
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(path.join(ROOT, "public/og/gec-default.jpg"));

  console.log("Icons and OG image written.");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
