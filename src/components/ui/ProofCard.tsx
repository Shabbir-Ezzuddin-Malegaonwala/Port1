"use client";

import {
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import { Plus } from "lucide-react";
import { AnimatedMetric } from "@/components/ui/AnimatedMetric";

type Props = {
  icon: ReactNode;
  value: string;
  countUp: { target: number; suffix: string } | null;
  label: string;
  note?: string;
  description?: string;
};

/**
 * One proof-strip tile. Hover, keyboard focus or a tap covers the tile with its
 * fuller `description`; leaving, blurring, tapping outside or Escape closes it.
 * All of them drive one `expanded` state, so `aria-expanded` is always true to
 * what is on screen. Both faces share a single grid cell: the tile is as tall
 * as the longer one, so the description can never be clipped.
 */
export function ProofCard({
  icon,
  value,
  countUp,
  label,
  note,
  description,
}: Props) {
  const [expanded, setExpanded] = useState(false);
  const ref = useRef<HTMLButtonElement>(null);
  const pointerType = useRef("");
  const valueClassName =
    "tabular mt-4 text-[clamp(2rem,3vw,2.6rem)] font-bold leading-none text-gold";

  useEffect(() => {
    if (!expanded) return;
    const onPointerDown = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setExpanded(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setExpanded(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [expanded]);

  const onHover = (e: ReactPointerEvent, over: boolean) => {
    if (e.pointerType === "mouse") setExpanded(over);
  };

  const onClick = (e: MouseEvent) => {
    // A mouse is already hovering, so its click must not close the tile.
    // `detail` is 0 when the click came from the keyboard.
    const byMouse = e.detail > 0 && pointerType.current === "mouse";
    setExpanded((v) => byMouse || !v);
  };

  return (
    <button
      ref={ref}
      type="button"
      aria-expanded={description ? expanded : undefined}
      onPointerEnter={(e) => onHover(e, true)}
      onPointerLeave={(e) => onHover(e, false)}
      onPointerDown={(e) => {
        pointerType.current = e.pointerType;
      }}
      onFocus={(e) => {
        if (e.currentTarget.matches(":focus-visible")) setExpanded(true);
      }}
      onBlur={() => setExpanded(false)}
      onClick={onClick}
      className="proof-card grid h-full w-full content-stretch items-stretch rounded-[var(--radius-card)] border border-hairline bg-elevated text-left"
      data-expanded={expanded}
    >
      <div className="p-6 [grid-area:1/1]">
        <div className="flex items-start justify-between">
          {icon}
          {description && <Plus className="size-4 text-muted" aria-hidden />}
        </div>
        {countUp ? (
          <AnimatedMetric
            target={countUp.target}
            suffix={countUp.suffix}
            className={valueClassName}
          />
        ) : (
          <p className={valueClassName}>{value}</p>
        )}
        <p className="mt-3 leading-snug text-ink/85">{label}</p>
        {note && <p className="hud mt-2">{note}</p>}
      </div>
      {description && (
        <p className="proof-description rounded-[inherit] bg-overlay p-5 text-sm leading-snug text-ink/90 [grid-area:1/1]">
          {description}
        </p>
      )}
    </button>
  );
}
