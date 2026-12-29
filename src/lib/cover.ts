import { hasAsset, resolveImage } from "@/lib/assets";

/** Stock cover photo per case study, used until its commissioned cover is ready. */
const COVER_IMAGE_BY_SLUG: Record<string, string> = {
  furat: "furat",
  "jordan-valuation-engine": "jordan",
  nexadesk: "nexadesk",
  stockpilot: "stockpilot",
  "buddyai-platform": "buddyai",
  "resume-evidence-reconciliation": "hiring",
  "loopr-finance-dashboard": "loopr",
};

/** Alt text for stock covers that show without a screenshot over them. */
const STOCK_ALT: Record<string, string> = {
  jordan:
    "Residential towers in a city skyline, for real-estate valuation intelligence",
};

export type Cover = {
  src: string;
  alt: string;
  /** Stock photos are desaturated to sit in the palette; commissioned covers are graded already. */
  stock: boolean;
  className: string;
  /** `object-position` for the 3:1 banner, so each cover frames its subject. */
  bannerPosition: string;
};

export function coverImage(slug: string): Cover {
  const id = `cover-${slug}`;
  const asset = hasAsset(id) ? resolveImage(id) : null;
  if (asset?.ready) {
    return {
      src: asset.src,
      alt: asset.alt,
      stock: false,
      className: "object-cover object-center",
      bannerPosition: `50% ${(asset.bannerY ?? 0.5) * 100}%`,
    };
  }
  return {
    src: asset?.src ?? `/covers/themed/${COVER_IMAGE_BY_SLUG[slug]}.jpg`,
    alt: asset?.alt || (STOCK_ALT[COVER_IMAGE_BY_SLUG[slug]] ?? ""),
    stock: true,
    className: "object-cover object-center",
    bannerPosition: "50% 50%",
  };
}
