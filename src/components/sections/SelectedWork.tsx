import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { Station } from "@/components/studio/Station";
import { Reveal } from "@/components/ui/Reveal";
import { featuredWork } from "@/content/work";
import type { CaseStudy } from "@/lib/types";

const STACK_SHOWN = 5;

/** One project per step, so the wall screen can show the matching product. */
function WorkStep({ study, index }: { study: CaseStudy; index: number }) {
  return (
    <div
      data-project={index}
      className="border-t border-hairline py-10 min-[900px]:flex min-[900px]:min-h-[78vh] min-[900px]:items-center min-[900px]:border-t-0 min-[900px]:py-12"
    >
      <Reveal className="group relative w-full">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
          <span className="hud text-gold">{study.index}</span>
          <span className="rule-fade hidden flex-1 sm:block" aria-hidden />
          <span className="hud">{study.status}</span>
        </div>

        <h3 className="display mt-5 text-balance text-[clamp(1.75rem,3.4vw,3rem)]">
          {/* Stretched over the whole step, so all of it is clickable. */}
          <Link
            href={`/work/${study.slug}`}
            className="transition-colors duration-300 after:absolute after:inset-0 group-hover:text-gold-bright"
          >
            {study.title}
          </Link>
        </h3>
        <p className="accent mt-2 text-[clamp(1.35rem,2vw,1.75rem)] leading-tight">
          {study.kicker}
        </p>

        <p className="mt-5 text-pretty leading-relaxed text-muted">
          {study.summary}
        </p>

        <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-hairline pt-5">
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

        <ul className="mt-6 flex flex-wrap gap-1.5">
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

        <span className="mt-6 inline-flex items-center gap-1.5 font-medium text-gold">
          Read the case study
          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </Reveal>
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

      {featuredWork.map((study, i) => (
        <WorkStep key={study.slug} study={study} index={i} />
      ))}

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
