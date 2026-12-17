import type { ProjectRun } from "./scrollMap";

/** Reads the project run off the page, for the copy and the scene alike. */
export function readProjectRun(
  wrapper: Element | null = document.querySelector("[data-project-run]"),
): ProjectRun | null {
  const swipe = wrapper?.querySelector("[data-project-swipe]");
  if (!wrapper || !swipe) return null;

  return {
    count: wrapper.querySelectorAll("[data-project]").length,
    wrapper: wrapper.getBoundingClientRect(),
    scrollLeft: swipe.scrollLeft,
    scrollRange: swipe.scrollWidth - swipe.clientWidth,
  };
}
