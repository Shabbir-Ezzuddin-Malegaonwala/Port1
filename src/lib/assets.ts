import manifest from "@/content/assets.json";

/**
 * Commissioned visual assets. `src/content/assets.json` is the single manifest:
 * file, size, placement and status of each one. Until an asset is marked
 * "ready" its slot renders the fallback, so the site never shows a gap.
 */
export type AssetId = keyof typeof manifest;

export type ResolvedImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** True when the commissioned file is live, false while the fallback shows. */
  ready: boolean;
  /** Vertical focus (0 top, 1 bottom) for a wide crop such as the 3:1 banner. */
  bannerY?: number;
};

export function resolveImage(id: AssetId): ResolvedImage {
  const asset = manifest[id] as {
    status: string;
    file: string;
    size: number[];
    alt?: string;
    bannerY?: number;
    fallback?: { file?: string; size?: number[]; alt?: string };
  };
  const fallback = asset.fallback;
  if (asset.status === "ready" || !fallback?.file || !fallback.size) {
    const [width, height] = asset.size;
    return {
      src: asset.file,
      width,
      height,
      alt: asset.alt ?? "",
      ready: asset.status === "ready",
      bannerY: asset.bannerY,
    };
  }
  const [width, height] = fallback.size;
  return {
    src: fallback.file,
    width,
    height,
    alt: fallback.alt ?? "",
    ready: false,
  };
}

/** The served path of an asset, for code that loads it itself (the 3D room). */
export function assetFile(id: AssetId): string {
  return manifest[id].file;
}

export function hasAsset(id: string): id is AssetId {
  return id in manifest;
}
