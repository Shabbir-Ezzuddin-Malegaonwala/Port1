// Fails the build if a "ready" asset is missing, the wrong size or over
// budget, or if a pending asset's fallback file is missing.
import { existsSync, statSync } from "node:fs";
import { loadManifest, publicPath } from "./assets-lib.mjs";

const errors = [];
let ready = 0;

for (const [id, asset] of Object.entries(loadManifest())) {
  if (asset.status === "ready") {
    ready++;
    const file = publicPath(asset.file);
    if (!existsSync(file)) {
      errors.push(`${id}: ${asset.file} is missing`);
      continue;
    }
    const { default: sharp } = await import("sharp");
    const { width, height } = await sharp(file).metadata();
    const [w, h] = asset.size;
    if (width !== w || height !== h) {
      errors.push(`${id}: ${width}x${height}, expected ${w}x${h}`);
    }
    const kb = statSync(file).size / 1024;
    if (kb > asset.maxKB) {
      errors.push(`${id}: ${kb.toFixed(0)} KB, budget ${asset.maxKB} KB`);
    }
  } else if (asset.status !== "pending") {
    errors.push(`${id}: unknown status "${asset.status}"`);
  } else if (
    asset.fallback?.file &&
    !existsSync(publicPath(asset.fallback.file))
  ) {
    errors.push(`${id}: fallback ${asset.fallback.file} is missing`);
  }
}

if (errors.length) {
  console.error(`Asset check failed:\n  ${errors.join("\n  ")}`);
  process.exit(1);
}
console.log(`Assets OK: ${ready} ready, the rest on fallbacks.`);
