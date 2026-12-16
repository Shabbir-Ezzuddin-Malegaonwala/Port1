import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { WorkTrack } from "@/components/sections/WorkTrack";
import { Station } from "@/components/studio/Station";
import { Reveal } from "@/components/ui/Reveal";
import { featuredWork } from "@/content/work";
import type { CaseStudy } from "@/lib/types";

const STACK_SHOWN = 5;

/** One panel of the sideways run; the wall screen shows the matching product. */
function ProjectPanel({ study, index }: { study: CaseStudy; index: number }) {
  return (
    <div data-project={index} className="work-panel">
      <div className="work-fit">
        {" "}
        <article className="group relative flex h-full flex-col max-[1024px]:rounded-[var(--radius-card)] max-[1024px]:border max-[1024px]:border-hairline max-[1024px]:bg-elevated max-[1024px]:p-6 min-[1024px]:h-auto">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <span className="hud text-gold">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="rule-fade hidden flex-1 sm:block" aria-hidden />
            <span className="hud">{study.status}</span>
          </div>

          <h3 className="display mt-3 text-balance text-[clamp(1.75rem,min(3.4vw,5.2vh),3rem)] min-[1024px]:mt-[min(1.25rem,2vh)]">
            {/* Stretched over the whole step, so all of it is clickable. */}
            <Link
              href={`/work/${study.slug}`}
              className="transition-colors duration-300 after:absolute after:inset-0 group-hover:text-gold-bright"
            >
              {study.title}
            </Link>
          </h3>
          <p className="accent mt-1.5 text-[clamp(1.35rem,2vw,1.75rem)] leading-tight min-[1024px]:mt-2">
            {study.kicker}
          </p>

          <p className="mt-3 text-pretty leading-relaxed text-muted min-[1024px]:mt-[min(1.25rem,2vh)]">
            {study.summary}
          </p>

          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-hairline pt-4 min-[1024px]:mt-[min(1.5rem,2.4vh)] min-[1024px]:gap-y-[min(1rem,1.6vh)] min-[1024px]:pt-[min(1.25rem,2vh)]">
            {study.results.map((r) => (
              <li key={r.label}>
                <span className="tabular block text-xl font-semibold leading-tight text-gold">
                  {r.value}
                </span>
                <span className="mt-1 block text-sm leading-snug text-ink/85">
                  {r.label}
                </span>
              </li>
            ))}
          </ul>

          <ul className="mt-4 flex flex-wrap gap-1.5 min-[1024px]:mt-[min(1.5rem,2.4vh)]">
            {study.stack.slice(0, STACK_SHOWN).map((s) => (
              <li
                key={s}
                className="rounded-full border border-hairline px-2.5 py-1 text-xs text-muted"
              >
                {s}
              </li>
            ))}
            {study.stack.length > STACK_SHOWN && (
              <li className="rounded-full border border-hairline px-2.5 py-1 text-xs text-muted">
                +{study.stack.length - STACK_SHOWN}
              </li>
            )}
          </ul>

          <span className="mt-auto inline-flex items-center gap-1.5 pt-4 font-medium text-gold min-[1024px]:pt-[min(1.5rem,2.4vh)]">
            Read the case study
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </article>
      </div>
    </div>
  );
}

export function SelectedWork() {
  return (
    <Station name="work">
      <SectionHeader
        index="03"
        label="Selected work"
        title="Selected"
        accent="work that performs"
        lede="Real products, real users, real outcomes. Each case study shows the opportunity, what the product does, and the difference it made."
      />

      <WorkTrack label="Selected work" count={featuredWork.length}>
        {featuredWork.map((study, i) => (
          <ProjectPanel key={study.slug} study={study} index={i} />
        ))}
      </WorkTrack>

      <Reveal delay={0.1}>
        <Link
          href="/work"
          className="group mt-10 inline-flex items-center gap-2 font-medium text-gold"
        >
          Explore the full body of work
          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </Reveal>
    </Station>
  );
}
