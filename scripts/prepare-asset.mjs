// Cut, resize and encode one commissioned master image into its web file.
// Usage: node scripts/prepare-asset.mjs <asset-id> <path-to-master>
// Then set the asset's "status" to "ready" in src/content/assets.json.
import { mkdirSync, statSync } from "node:fs";
import { dirname, extname } from "node:path";
import sharp from "sharp";
import { cropRect, loadManifest, publicPath } from "./assets-lib.mjs";

const [id, master] = process.argv.slice(2);
const asset = loadManifest()[id];
if (!asset || !master) {
  console.error("Usage: node scripts/prepare-asset.mjs <asset-id> <master>");
  process.exit(1);
}
if (asset.sourceOnly) {
  console.error(`${id} is built by hand from reference photos, not cut here.`);
  process.exit(1);
}

const [width, height] = asset.size;
const meta = await sharp(master).metadata();
let image = sharp(master);
if (asset.crop)
  image = image.extract(cropRect(meta.width, meta.height, asset.crop));
image = image.resize(width, height, { fit: "cover" });

const out = publicPath(asset.file);
mkdirSync(dirname(out), { recursive: true });
const format = extname(out) === ".jpg" ? "jpeg" : "webp";

// Step quality down until the file fits its budget.
for (let quality = 86; quality >= 50; quality -= 6) {
  await image.clone().toFormat(format, { quality, mozjpeg: true }).toFile(out);
  const kb = statSync(out).size / 1024;
  if (kb <= asset.maxKB) {
    console.log(
      `${id}: ${width}x${height} ${format} q${quality} ${kb.toFixed(0)} KB -> ${asset.file}`,
    );
    process.exit(0);
  }
}
console.error(`${id}: cannot reach ${asset.maxKB} KB even at quality 50.`);
process.exit(1);
