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

export type Cover = {
  src: string;
  /** Stock photos are desaturated to sit in the palette; commissioned covers are graded already. */
  stock: boolean;
  className: string;
};

export function coverImage(slug: string): Cover {
  const id = `cover-${slug}`;
  const asset = hasAsset(id) ? resolveImage(id) : null;
  if (asset?.ready) {
    return {
      src: asset.src,
      stock: false,
      className: "object-cover object-center",
    };
  }
  return {
    src: asset?.src ?? `/covers/themed/${COVER_IMAGE_BY_SLUG[slug]}.jpg`,
    stock: true,
    className: "object-cover object-center",
  };
}
