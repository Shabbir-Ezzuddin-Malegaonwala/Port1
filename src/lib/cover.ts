const COVER_VARIANT_COUNT = 5;

/** Deterministic per-slug index into the `.cover-0`…`.cover-4` treatments. */
export function coverVariant(slug: string): number {
  let hash = 0;
  for (let i = 0; i < slug.length; i++) {
    hash = (hash * 31 + slug.charCodeAt(i)) | 0;
  }
  return Math.abs(hash) % COVER_VARIANT_COUNT;
}

export function coverClassName(slug: string): string {
  return `cover-${coverVariant(slug)}`;
}
