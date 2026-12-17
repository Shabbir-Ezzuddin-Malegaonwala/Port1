import type { StudioState } from "./createStudio";

/** An element's vertical extent, in viewport pixels. */
export type Span = { top: number; bottom: number };

/** The sideways run of projects (see sections/WorkTrack.tsx). */
export type ProjectRun = {
  count: number;
  /** The tall wrapper round the pinned stage: wide screens. */
  wrapper: Span;
  /** The native swipe: phones. */
  scrollLeft: number;
  scrollRange: number;
};

type Layout = {
  viewportWidth: number;
  viewportHeight: number;
  /** Both lists are in document order. */
  stations: Span[];
  capabilities: Span[];
  /** Null while the projects are not on the page. */
  projects: ProjectRun | null;
};

/** Below this width the scene sits above the copy instead of beside it. */
export const COMPACT_WIDTH = 1024;

/** Viewport fractions between which a section boundary drives the camera. */
const TRAVEL_START = 0.85;
const TRAVEL_END = 0.35;

/** Share of each project's scroll distance that it spends at rest. */
const SETTLE = 0.45;

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

/**
 * Where the run of projects is: 0 is the first panel, count - 1 the last. On wide
 * screens vertical scroll drives it, easing off near every panel so each settles.
 */
export function projectPosition(
  run: ProjectRun,
  viewportWidth: number,
  viewportHeight: number,
): number {
  const last = run.count - 1;
  if (viewportWidth < COMPACT_WIDTH) {
    return clamp01(run.scrollLeft / Math.max(1, run.scrollRange)) * last;
  }

  const { top, bottom } = run.wrapper;
  const travel = Math.max(1, bottom - top - viewportHeight);
  const raw = clamp01(-top / travel) * last;
  const panel = Math.floor(raw);
  const t = clamp01((raw - panel - SETTLE / 2) / (1 - SETTLE));
  return panel + t * t * (3 - 2 * t);
}

/** How far down its wrapper the page has to be for a panel to sit in place. */
export function projectOffset(
  index: number,
  run: ProjectRun,
  viewportHeight: number,
): number {
  const { top, bottom } = run.wrapper;
  const travel = Math.max(0, bottom - top - viewportHeight);
  return (index / Math.max(1, run.count - 1)) * travel;
}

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
    project: layout.projects
      ? Math.round(
          projectPosition(layout.projects, viewportWidth, viewportHeight),
        )
      : 0,
  };
}
