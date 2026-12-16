"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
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
 * One proof-strip tile. On hover-capable devices the card scales and tilts
 * (see .proof-card in globals.css, a variant of the .tilt technique) and
 * crossfades its note into the fuller `description`. Touch has no hover, so
 * the same reveal is also driven by a tap-toggled `data-expanded` attribute,
 * collapsed by tapping outside — keyboard users get the same reveal via
 * :focus-visible, for free from the native button.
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
  const valueClassName =
    "tabular mt-4 text-[clamp(2rem,3vw,2.6rem)] font-bold leading-none text-gold";

  useEffect(() => {
    if (!expanded) return;
    const onPointerDown = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setExpanded(false);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [expanded]);

  return (
    <button
      ref={ref}
      type="button"
      aria-expanded={description ? expanded : undefined}
      onClick={() => description && setExpanded((v) => !v)}
      className="proof-card block h-full w-full rounded-[var(--radius-card)] border border-hairline bg-elevated p-6 text-left"
      data-expanded={expanded}
    >
      <span className="proof-fade">{icon}</span>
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
      <div className="relative mt-2">
        {note && <p className="proof-fade hud">{note}</p>}
        {description && (
          <p className="proof-description absolute -inset-x-4 -top-2 rounded-2xl border border-hairline bg-overlay p-4 leading-normal text-ink/90 shadow-[var(--shadow)]">
            {description}
          </p>
        )}
      </div>
    </button>
  );
}
