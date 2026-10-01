// Builds /public/images from the client's source files in /Materials and writes
// src/data/asset-manifest.json (dimensions + blur placeholders for next/image).
// Run with `npm run assets` whenever a source file changes.
import sharp from "sharp";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const SRC = "Materials";
const OUT = "public/images";
const MOCKUP = `${SRC}/unnamed.png`;

// The supplied cover files are 982x768 paperback mockups on white; the front
// face sits at the same place in each one.
const MOCKUP_FACE = { left: 292, top: 75, width: 370, height: 610 };

const jobs = [
  { out: "covers/below-zero-interrupted.jpg", src: `${SRC}/Below Zero.png`, extract: MOCKUP_FACE },
  { out: "covers/cory-two-trees.jpg", src: `${SRC}/Cory Two Trees.png`, extract: MOCKUP_FACE },
  { out: "covers/spirits.jpg", src: `${SRC}/Spirits.png`, extract: MOCKUP_FACE },
  { out: "covers/the-butchers-helper.jpg", src: `${SRC}/The Butcher's Helper.png`, extract: MOCKUP_FACE },
  { out: "covers/the-disappearing-money.jpg", src: `${SRC}/The Disappearing Money.png`, extract: MOCKUP_FACE },
  { out: "covers/the-magician.jpg", src: `${SRC}/The Magician.png`, extract: MOCKUP_FACE },
  // STAND-INS: no cover file was supplied for these three, so they are cropped
  // out of the full-page mockup. Replace with the real cover art when it arrives.
  { out: "covers/the-drowning.jpg", src: MOCKUP, extract: { left: 1630, top: 4802, width: 578, height: 940 }, standIn: true },
  { out: "covers/your-soul-to-keep.jpg", src: MOCKUP, extract: { left: 850, top: 7108, width: 612, height: 996 }, standIn: true },
  { out: "covers/there-wont-be-a-christmas.jpg", src: MOCKUP, extract: { left: 1610, top: 5967, width: 616, height: 996 }, standIn: true },
  // STAND-INS: Janice's photos, cropped from the mockup's 2×2 grid.
  { out: "janice-1.jpg", src: MOCKUP, extract: { left: 281, top: 9096, width: 483, height: 652 }, standIn: true },
  { out: "janice-2.jpg", src: MOCKUP, extract: { left: 783, top: 9096, width: 483, height: 652 }, standIn: true },
  { out: "janice-3.jpg", src: MOCKUP, extract: { left: 281, top: 9768, width: 483, height: 652 }, standIn: true },
  { out: "janice-4.jpg", src: MOCKUP, extract: { left: 783, top: 9768, width: 483, height: 652 }, standIn: true },
  { out: "ed-portrait-hero.jpg", src: `${SRC}/Author Photo.png` },
  { out: "ed-portrait-about.jpg", src: `${SRC}/Author Photo2.png` },
];

const manifest = {};
const missing = [];

for (const job of jobs) {
  if (!existsSync(job.src)) {
    missing.push(job.src);
    continue;
  }
  const dest = path.join(OUT, job.out);
  mkdirSync(path.dirname(dest), { recursive: true });

  let img = sharp(job.src);
  if (job.extract) img = img.extract(job.extract);
  const { data, info } = await img.jpeg({ quality: 92, mozjpeg: true }).toBuffer({ resolveWithObject: true });
  writeFileSync(dest, data);

  const blur = await sharp(data).resize(12).jpeg({ quality: 50 }).toBuffer();
  manifest[`/images/${job.out}`] = {
    width: info.width,
    height: info.height,
    blurDataURL: `data:image/jpeg;base64,${blur.toString("base64")}`,
    ...(job.standIn ? { standIn: true } : {}),
  };
  console.log(`✓ ${job.out}  ${info.width}x${info.height}${job.standIn ? "  (stand-in from mockup)" : ""}`);
}

// STAND-INS: the wordmark and seal were not supplied as files, so they are
// lifted off the mockup's black background. Replace with the client's originals.
if (existsSync(MOCKUP)) {
  const raw = async (extract) => sharp(MOCKUP).extract(extract).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const save = async (out, data, info, resizeWidth) => {
    const png = await sharp(data, { raw: info }).resize({ width: resizeWidth, withoutEnlargement: true }).png().toBuffer({ resolveWithObject: true });
    writeFileSync(path.join(OUT, out), png.data);
    manifest[`/images/${out}`] = { width: png.info.width, height: png.info.height, blurDataURL: "", standIn: true };
    console.log(`✓ ${out}  ${png.info.width}x${png.info.height}  (stand-in from mockup)`);
  };

  // Wordmark: black → transparent, keyed on brightness.
  {
    const { data, info } = await raw({ left: 170, top: 280, width: 2820, height: 320 });
    for (let i = 0; i < data.length; i += 4) {
      const max = Math.max(data[i], data[i + 1], data[i + 2]);
      data[i + 3] = Math.max(0, Math.min(255, Math.round(((max - 14) / 40) * 255)));
    }
    await save("wordmark-gold.png", data, info, 1800);
  }

  // Publisher logotype: navy on parchment → navy on transparent.
  {
    const { data, info } = await raw({ left: 270, top: 8860, width: 1024, height: 186 });
    let r = 0, g = 0, b = 0, n = 0;
    for (let i = 0; i < data.length; i += 4) {
      if ((data[i] + data[i + 1] + data[i + 2]) / 3 < 70) { r += data[i]; g += data[i + 1]; b += data[i + 2]; n++; }
    }
    const ink = [Math.round(r / n), Math.round(g / n), Math.round(b / n)];
    for (let i = 0; i < data.length; i += 4) {
      const lum = (data[i] + data[i + 1] + data[i + 2]) / 3;
      data[i + 3] = Math.max(0, Math.min(255, Math.round(((225 - lum) / 150) * 255)));
      [data[i], data[i + 1], data[i + 2]] = ink;
    }
    await save("jsp-logo.png", data, info, 1024);
  }

  // Seal: find the disc, then mask everything outside it.
  {
    const { data, info } = await raw({ left: 620, top: 1010, width: 680, height: 550 });
    const { width, height } = info;
    let minX = width, maxX = 0, minY = height, maxY = 0;
    for (let y = 0; y < height; y++)
      for (let x = 0; x < width; x++) {
        const i = (y * width + x) * 4;
        if (Math.max(data[i], data[i + 1], data[i + 2]) > 45) {
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    const cx = (minX + maxX) / 2;
    const cy = (minY + maxY) / 2;
    const r = Math.min(maxX - minX, maxY - minY) / 2 - 1;
    for (let y = 0; y < height; y++)
      for (let x = 0; x < width; x++) {
        const d = Math.hypot(x - cx, y - cy);
        data[(y * width + x) * 4 + 3] = Math.max(0, Math.min(255, Math.round((r - d + 1) * 255)));
      }
    const size = Math.floor(r) * 2 + 4;
    const disc = await sharp(data, { raw: info })
      .extract({ left: Math.round(cx - size / 2), top: Math.round(cy - size / 2), width: size, height: size })
      .raw()
      .toBuffer({ resolveWithObject: true });
    await save("legacy-seal.png", disc.data, disc.info, 600);
  }
}

writeFileSync("src/data/asset-manifest.json", JSON.stringify(manifest, null, 2) + "\n");
if (missing.length) console.warn("Missing source files:\n  " + missing.join("\n  "));
