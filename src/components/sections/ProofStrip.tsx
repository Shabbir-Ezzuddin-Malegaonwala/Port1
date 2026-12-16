import { Station } from "@/components/studio/Station";
import { Reveal } from "@/components/ui/Reveal";
import { ProofCard } from "@/components/ui/ProofCard";
import { proofMetrics } from "@/content/profile";
import { PROOF_ICONS } from "@/components/ui/ProofIcons";

/** Matches "67%" or "100+" — a bare integer plus a simple suffix. Deliberately
 * doesn't match "Zero" or "6 → 1", which get a plain reveal instead of a
 * count-up that wouldn't make sense for them. */
const COUNT_UP = /^(\d+)(%|\+)$/;

/** Each number gets an icon, a frame and, on hover/tap/focus, its story. */
export function ProofStrip() {
  return (
    <Station name="proof" label="Key figures">
      <Reveal className="flex items-center gap-4">
        <span className="hud text-gold">Proof</span>
        <span className="rule-fade flex-1" aria-hidden />
      </Reveal>
      <Reveal delay={0.05}>
        <p className="display mt-6 text-balance text-[clamp(1.75rem,3.2vw,2.75rem)]">
          A track record measured in outcomes.
        </p>
      </Reveal>

      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        {proofMetrics.map((m, i) => {
          const Icon = PROOF_ICONS[i % PROOF_ICONS.length];
          const match = COUNT_UP.exec(m.value);
          const countUp = match
            ? { target: Number(match[1]), suffix: match[2] }
            : null;
          return (
            <Reveal key={m.label} delay={0.1 + i * 0.06} className="proof-cell">
              <ProofCard
                icon={<Icon className="size-4 text-gold/70" aria-hidden />}
                value={m.value}
                countUp={countUp}
                label={m.label}
                note={m.note}
                description={m.description}
              />
            </Reveal>
          );
        })}
      </div>
    </Station>
  );
}
