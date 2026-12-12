import { Reveal } from "@/components/ui/Reveal";
import { ProofCard } from "@/components/ui/ProofCard";
import { proofMetrics } from "@/content/profile";
import { PROOF_ICONS } from "@/components/ui/ProofIcons";

/** Matches "67%" or "100+" — a bare integer plus a simple suffix. Deliberately
 * doesn't match "Zero" or "6 → 1", which get a plain reveal instead of a
 * count-up that wouldn't make sense for them. */
const COUNT_UP = /^(\d+)(%|\+)$/;

/**
 * A showcase strip, not a spreadsheet: each number gets an icon and a frame,
 * introduced by one line of context so it reads as part of the portfolio
 * rather than a resume table pasted onto the page.
 */
export function ProofStrip() {
  return (
    <section
      aria-label="Key figures"
      className="border-y border-hairline bg-elevated/40"
    >
      <div className="mx-auto max-w-6xl px-6 pt-10 sm:px-10">
        <Reveal className="flex items-center gap-4">
          <span className="hud text-gold">Proof</span>
          <span className="rule-fade flex-1" aria-hidden />
        </Reveal>
        <Reveal delay={0.05}>
          <p className="mt-4 max-w-xl text-pretty text-sm text-muted">
            A track record measured in outcomes.
          </p>
        </Reveal>
      </div>

      {/* The expanded description overflows below its card (see ProofCard) —
          this buffer gives it room to do that without visually breaching
          the section's own bottom border on the last row. */}
      <div className="mx-auto max-w-6xl pb-24 sm:pb-28 lg:pb-32">
        <div className="mt-8 grid grid-cols-1 gap-px bg-hairline sm:grid-cols-2 lg:grid-cols-4">
          {proofMetrics.map((m, i) => {
            const Icon = PROOF_ICONS[i % PROOF_ICONS.length];
            const match = COUNT_UP.exec(m.value);
            const countUp = match
              ? { target: Number(match[1]), suffix: match[2] }
              : null;
            return (
              <Reveal key={m.label} delay={0.1 + i * 0.06}>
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
      </div>
    </section>
  );
}
