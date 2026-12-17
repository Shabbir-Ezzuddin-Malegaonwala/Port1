import { useSyncExternalStore } from "react";

/**
 * The opening on the home page, in order: the loader fills, the flight plays by
 * itself, it fades into the live desk ("landing"), then it is gone ("done").
 */
export type OpeningPhase = "loading" | "flying" | "landing" | "done";

let phase: OpeningPhase = "loading";
let plays: boolean | undefined;
const ready = { frames: 0, scene: 0 };
const listeners = new Set<() => void>();

/**
 * Decided once per full page load, so coming back to the home page from another
 * page never replays it. Skipped for reduced motion, data saver, links into the
 * page and reloads part-way down it.
 */
export function openingPlays(): boolean {
  if (plays === undefined) {
    const { connection } = navigator as Navigator & {
      connection?: { saveData?: boolean };
    };
    plays =
      window.location.pathname === "/" &&
      !window.location.hash &&
      window.scrollY < window.innerHeight / 2 &&
      !connection?.saveData &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }
  return plays;
}

export const openingPhase = () => phase;

export function setOpeningPhase(next: OpeningPhase) {
  if (next === phase) return;
  phase = next;
  listeners.forEach((listener) => listener());
}

export function onOpeningPhase(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** Each part reports 0 to 1; the loader shows the sum. */
export function reportReady(part: keyof typeof ready, share: number) {
  ready[part] = Math.min(1, share);
}

export const framesReady = () => ready.frames === 1;
export const openingReadiness = () => ready.frames * 0.75 + ready.scene * 0.25;

export function useOpeningPhase(): OpeningPhase {
  return useSyncExternalStore(onOpeningPhase, openingPhase, () => "loading");
}

/** Whether the opening still hides the page. */
export const isCovered = (value: OpeningPhase) =>
  value === "loading" || value === "flying";
