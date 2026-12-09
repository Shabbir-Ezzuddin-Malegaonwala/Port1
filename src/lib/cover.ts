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

/**
 * Same per-slug index as coverClassName, but the bolder `.cover-banner-*`
 * treatments built for the case-study page's standalone banner — kept
 * separate so the home page's WorkCard wash is untouched.
 */
export function coverBannerClassName(slug: string): string {
  return `cover-banner-${coverVariant(slug)}`;
}

/** Same per-slug index as coverBannerClassName, mapped to a real photograph. */
export function coverImagePath(slug: string): string {
  return `/covers/cover-${coverVariant(slug)}.jpg`;
}
