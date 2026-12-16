"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { readProjectRun } from "@/components/studio/projectRun";
import {
  COMPACT_WIDTH,
  projectOffset,
  projectPosition,
} from "@/components/studio/scrollMap";

/** Space the pinned panels leave for the nav pill and the progress bar, in px. */
const CLEARANCE = 156;
/** Below this the type gets too small to read. */
const MIN_FIT = 0.72;

const twoDigits = (n: number) => String(n).padStart(2, "0");

/**
 * The projects, moving sideways. Wide screens pin a full-height stage while the
 * page scrolls and slide the panels through the copy column; phones swipe them
 * natively. The markup is the same either way, only CSS and this effect differ,
 * so server and client always agree. Position maths lives in scrollMap.ts.
 */
export function WorkTrack({
  label,
  count,
  children,
}: {
  label: string;
  count: number;
  /** One `data-project` panel each. */
  children: ReactNode;
}) {
  const runRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const run = runRef.current;
    const track = trackRef.current;
    const bar = barRef.current;
    if (!run || !track || !bar) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const items = Array.from(
      track.querySelectorAll<HTMLElement>("[data-project]"),
    );
    let frame = 0;

    const place = () => {
      frame = 0;
      const layout = readProjectRun(run);
      if (!layout) return;
      const { innerWidth, innerHeight } = window;
      const position = projectPosition(layout, innerWidth, innerHeight);
      const index = Math.round(position);

      // Reduced motion swaps panels instead of sliding them.
      const shown = reduced.matches ? index : position;
      track.style.transform =
        innerWidth < COMPACT_WIDTH
          ? ""
          : `translate3d(${(-shown * 100).toFixed(3)}%, 0, 0)`;
      bar.style.transform = `scaleX(${((shown + 1) / layout.count).toFixed(4)})`;
      setCurrent(index);
    };

    /** Short windows scale every panel alike rather than clip the tallest. */
    const fit = () => {
      const tallest = Math.max(
        ...items.map((item) => item.firstElementChild?.clientHeight ?? 0),
      );
      const room = window.innerHeight - CLEARANCE;
      const scale = Math.max(MIN_FIT, Math.min(1, room / Math.max(1, tallest)));
      run.style.setProperty("--fit", scale.toFixed(3));
      place();
    };

    const schedule = () => {
      frame ||= requestAnimationFrame(place);
    };

    // A focused link may sit in a panel that is off to the side. Bring it in
    // once the browser has finished its own scrolling for the focus change.
    const onFocus = (event: FocusEvent) => {
      if (window.innerWidth < COMPACT_WIDTH) return;
      const index = items.findIndex((item) =>
        item.contains(event.target as Node),
      );
      if (index < 0) return;
      requestAnimationFrame(() => {
        const layout = readProjectRun(run);
        if (!layout) return;
        const position = projectPosition(
          layout,
          window.innerWidth,
          window.innerHeight,
        );
        const { top, bottom } = layout.wrapper;
        const pinned = top <= 1 && bottom >= window.innerHeight - 1;
        if (pinned && Math.abs(position - index) < 0.02) return;
        window.scrollTo({
          top:
            window.scrollY +
            top +
            projectOffset(index, layout, window.innerHeight),
          behavior: "instant",
        });
      });
    };

    const sizes = new ResizeObserver(fit);
    items.forEach((item) => {
      if (item.firstElementChild) sizes.observe(item.firstElementChild);
    });
    window.addEventListener("resize", fit, { passive: true });
    window.addEventListener("scroll", schedule, {
      passive: true,
      capture: true,
    });
    track.addEventListener("focusin", onFocus);
    fit();

    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      window.removeEventListener("resize", fit);
      window.removeEventListener("scroll", schedule, { capture: true });
      track.removeEventListener("focusin", onFocus);
    };
  }, []);

  return (
    <div
      ref={runRef}
      data-project-run
      className="work-run"
      style={{ "--panels": count } as CSSProperties}
    >
      <div className="work-stage">
        <div
          data-project-swipe
          role="group"
          aria-label={label}
          className="work-swipe"
        >
          <div ref={trackRef} className="work-track">
            {children}
          </div>
        </div>

        <div aria-hidden className="work-progress">
          <span className="hud tabular text-gold">
            {twoDigits(current + 1)}
          </span>
          <span className="relative h-0.5 flex-1 overflow-hidden rounded-full bg-hairline">
            <span
              ref={barRef}
              className="absolute inset-0 origin-left rounded-full bg-gold"
              style={{ transform: `scaleX(${1 / count})` }}
            />
          </span>
          <span className="hud tabular">{twoDigits(count)}</span>
        </div>
      </div>
    </div>
  );
}
