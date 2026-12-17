/** Explicit per-case-study cover photo, hand-picked to match each product's subject. */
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

export function coverImagePath(slug: string): string {
  const file = COVER_IMAGE_BY_SLUG[slug];
  return `/covers/themed/${file}.jpg`;
}

/**
 * The dubai-ops photo is a real control-room shot with "esa" wall logos
 * visible at the left/right edges of the frame — someone else's logo, used
 * decoratively, not a literal depiction of the client's own control room.
 * A tighter, centred crop (scaled up slightly beyond object-fit: cover's
 * natural crop) keeps both edges out of frame instead of just one.
 */
export function coverImageClassName(slug: string): string {
  return slug === "dubai-operations-platform"
    ? "object-cover object-center scale-125"
    : "object-cover object-center";
}
