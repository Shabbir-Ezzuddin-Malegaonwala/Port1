import { hasAsset, resolveImage } from "@/lib/assets";

/** Stock cover photo per case study, used until its commissioned cover is ready. */
const COVER_IMAGE_BY_SLUG: Record<string, string> = {
  furat: "furat",
  "jordan-valuation-engine": "jordan",
  "dubai-operations-platform": "dubai-ops",
  "sse-event-centralisation": "realtime-ai",
  "llm-cost-optimisation": "ai-cost",
  "workflow-builder-assistant": "workflow",
  ingskills: "ingskills",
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
    // The dubai-ops stock photo shows another company's wall logos at both
    // edges; a tighter centred crop keeps them out of frame.
    className:
      slug === "dubai-operations-platform"
        ? "object-cover object-center scale-125"
        : "object-cover object-center",
  };
}
