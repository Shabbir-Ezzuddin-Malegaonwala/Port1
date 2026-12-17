"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import {
  isCovered,
  onOpeningPhase,
  openingPhase,
  reportReady,
} from "@/lib/opening";
import type { StudioState } from "./createStudio";
import { readProjectRun } from "./projectRun";
import { stageFromLayout, type Span } from "./scrollMap";

/** Mirrors globals.css's --ease-reveal cubic-bezier(0.22, 1, 0.36, 1). */
const EASE_REVEAL = "cubic-bezier(0.22, 1, 0.36, 1)";

const canvasAlpha = (percent: number) =>
  `color-mix(in srgb, var(--canvas) ${percent}%, transparent)`;

/** Queried on every read: PageTransition can remount the page's sections. */
function spansOf(attribute: string): Span[] {
  return Array.from(document.querySelectorAll(`[${attribute}]`), (el) =>
    el.getBoundingClientRect(),
  );
}

function readStage(reduced: boolean): StudioState {
  const stage = stageFromLayout({
    viewportWidth: window.innerWidth,
    viewportHeight: window.innerHeight,
    stations: spansOf("data-station"),
    capabilities: spansOf("data-capability"),
    projects: readProjectRun(),
  });
  // Reduced motion gets one still per section, never a camera tied to scroll.
  if (reduced) stage.station = Math.round(stage.station);
  return stage;
}

/**
 * The home page's 3D studio. Rendered by the root layout rather than the page:
 * PageTransition transforms everything inside it, and a transformed ancestor
 * turns `position: fixed` into `absolute`.
 */
export function StudioCanvas() {
  return usePathname() === "/" ? <Stage /> : null;
}

function Stage() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let cancelled = false;
    let teardown: (() => void) | undefined;

    const init = async () => {
      const [{ createStudio }, { stageContent }] = await Promise.all([
        import("./createStudio"),
        import("./stageContent"),
        document.fonts.ready,
      ]);
      // Building the room blocks the page for a moment: let the loader show first.
      await new Promise((resolve) =>
        requestAnimationFrame(() => setTimeout(resolve, 50)),
      );
      if (cancelled) return;

      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      const state = readStage(reduced);

      // A disposed WebGL context cannot be reused, so every mount gets its own
      // canvas element.
      const canvas = document.createElement("canvas");
      canvas.className = "block size-full";
      const studio = createStudio({
        canvas,
        state,
        reduced,
        fontFamily: getComputedStyle(document.body).fontFamily,
        ...stageContent,
      });

      // Asleep behind the opening flight (see sections/Intro.tsx).
      const rest = () => studio.sleep(isCovered(openingPhase()));
      rest();
      const unsubscribe = onOpeningPhase(rest);

      let frame = 0;
      const sync = () => {
        frame = 0;
        const next = readStage(reduced);
        const changed =
          next.station !== state.station ||
          next.capability !== state.capability ||
          next.project !== state.project;
        Object.assign(state, next);
        if (reduced && changed) studio.still();
      };
      const schedule = () => {
        frame ||= requestAnimationFrame(sync);
      };
      const layoutObserver = new ResizeObserver(schedule);

      // Captured, because the phones' sideways swipe scrolls its own element.
      window.addEventListener("scroll", schedule, {
        passive: true,
        capture: true,
      });
      window.addEventListener("resize", schedule, { passive: true });
      layoutObserver.observe(document.body);

      teardown = () => {
        cancelAnimationFrame(frame);
        window.removeEventListener("scroll", schedule, { capture: true });
        window.removeEventListener("resize", schedule);
        layoutObserver.disconnect();
        unsubscribe();
        studio.dispose();
        // Browsers cap live contexts; don't wait for garbage collection.
        canvas
          .getContext("webgl2")
          ?.getExtension("WEBGL_lose_context")
          ?.loseContext();
        canvas.remove();
      };

      mount.append(canvas);
      canvas.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: reduced ? 0 : 1200,
        easing: EASE_REVEAL,
      });
    };

    init()
      .catch((error: unknown) => {
        console.warn("Studio scene unavailable, showing the backdrop", error);
      })
      .finally(() => reportReady("scene", 1));

    return () => {
      cancelled = true;
      teardown?.();
    };
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10"
      style={{
        background:
          "radial-gradient(ellipse at 74% 40%, var(--overlay), var(--canvas) 68%)",
      }}
    >
      <div ref={mountRef} className="absolute inset-0" />
      {/* Keeps the copy column legible over the scene on wide screens. */}
      <div
        className="absolute inset-0 hidden min-[1024px]:block"
        style={{
          background: `linear-gradient(90deg, ${canvasAlpha(95)} 0%, ${canvasAlpha(88)} 32%, ${canvasAlpha(45)} 44%, transparent 58%)`,
        }}
      />
    </div>
  );
}
