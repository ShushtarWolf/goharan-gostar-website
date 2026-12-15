#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.join(import.meta.dirname, "..");
const relDir = process.argv[2] ?? "public/articles/what-is-pva-water-soluble-film";
const namePattern = process.argv[3] ?? "-article-";
const dir = path.join(ROOT, relDir);
const sizes = [480, 960, 1200];
const files = fs
  .readdirSync(dir)
  .filter((f) => f.endsWith(".png") && f.includes(namePattern) && !f.startsWith("_"));
const report = [];

for (const f of files) {
  const inp = path.join(dir, f);
  const base = f.replace(/\.png$/i, "");
  const meta = await sharp(inp).metadata();
  for (const w of sizes) {
    await sharp(inp)
      .resize(w, w, { fit: "inside", withoutEnlargement: true })
      .webp({ quality: 82 })
      .toFile(path.join(dir, `${base}-${w}.webp`));
    await sharp(inp)
      .resize(w, w, { fit: "inside", withoutEnlargement: true })
      .avif({ quality: 52 })
      .toFile(path.join(dir, `${base}-${w}.avif`));
  }

  const { data, info } = await sharp(inp).ensureAlpha().raw().toBuffer({
    resolveWithObject: true,
  });
  const iw = info.width ?? 1;
  const ih = info.height ?? 1;
  function avgBox(x0, y0, x1, y1) {
    let r = 0;
    let g = 0;
    let b = 0;
    let n = 0;
    for (let y = y0; y < y1; y++) {
      for (let x = x0; x < x1; x++) {
        const i = (y * iw + x) * 4;
        const a = data[i + 3];
        if (a < 128) continue;
        r += data[i];
        g += data[i + 1];
        b += data[i + 2];
        n++;
      }
    }
    return n ? [r / n, g / n, b / n] : null;
  }
  const br = avgBox(Math.floor(iw * 0.75), Math.floor(ih * 0.75), iw, ih);
  const cen = avgBox(
    Math.floor(iw * 0.35),
    Math.floor(ih * 0.35),
    Math.floor(iw * 0.65),
    Math.floor(ih * 0.65),
  );
  let watermarkSuspect = false;
  if (br && cen) {
    const diff =
      Math.abs(br[0] - cen[0]) + Math.abs(br[1] - cen[1]) + Math.abs(br[2] - cen[2]);
    if (diff > 80 && br[0] + br[1] + br[2] < 400) watermarkSuspect = true;
  }
  report.push({
    file: f,
    size: `${iw}x${ih}`,
    watermarkSuspect,
  });
}

fs.writeFileSync(path.join(dir, "watermark-report.json"), JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));