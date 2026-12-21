// Shared helpers for the asset scripts. Manifest: src/content/assets.json.
import { readFileSync } from "node:fs";
import { join } from "node:path";

export const ROOT = join(import.meta.dirname, "..");

export function loadManifest() {
  return JSON.parse(
    readFileSync(join(ROOT, "src/content/assets.json"), "utf8"),
  );
}

export function publicPath(webPath) {
  return join(ROOT, "public", webPath);
}

/**
 * Largest rectangle of the given aspect inside a width x height image,
 * centred on (centerX, centerY) as fractions, and kept inside the frame.
 */
export function cropRect(width, height, { aspect, centerX, centerY }) {
  const [aw, ah] = aspect;
  const wide = width / height > aw / ah;
  const w = wide ? Math.round((height * aw) / ah) : width;
  const h = wide ? height : Math.round((width * ah) / aw);
  const clamp = (v, max) => Math.min(Math.max(v, 0), max);
  return {
    left: clamp(Math.round(centerX * width - w / 2), width - w),
    top: clamp(Math.round(centerY * height - h / 2), height - h),
    width: w,
    height: h,
  };
}
