import type { StudioState } from "./createStudio";

/** An element's vertical extent, in viewport pixels. */
export type Span = { top: number; bottom: number };

type Layout = {
  viewportWidth: number;
  viewportHeight: number;
  /** All three lists are in document order. */
  stations: Span[];
  capabilities: Span[];
  projects: Span[];
};

/** Below this width the scene sits above the copy instead of beside it. */
export const COMPACT_WIDTH = 1024;

/** Viewport fractions between which a section boundary drives the camera. */
const TRAVEL_START = 0.85;
const TRAVEL_END = 0.35;

function nearest(spans: Span[], line: number): number {
  let best = 0;
  let bestGap = Infinity;
  spans.forEach(({ top, bottom }, i) => {
    const gap = Math.max(top - line, line - bottom, 0);
    if (gap < bestGap) {
      best = i;
      bestGap = gap;
    }
  });
  return best;
}

/** Where the scene should be, given where the page's sections are. */
export function stageFromLayout(layout: Layout): StudioState {
  const { viewportWidth, viewportHeight, stations } = layout;
  const line = viewportHeight * (viewportWidth < COMPACT_WIDTH ? 0.7 : 0.6);

  // Each section's top edge is the boundary with the one before it, so the
  // station is the sum of how far every boundary has travelled.
  let station = 0;
  for (const { top } of stations.slice(1)) {
    const travelled =
      (TRAVEL_START - top / viewportHeight) / (TRAVEL_START - TRAVEL_END);
    station += Math.max(0, Math.min(1, travelled));
  }

  return {
    station,
    capability: nearest(layout.capabilities, line),
    project: nearest(layout.projects, line),
  };
}
