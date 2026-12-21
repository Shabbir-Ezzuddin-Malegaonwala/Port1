import { ArrowUpRight } from "lucide-react";
import { PageBody, PageHero } from "@/components/studio/PageHero";
import { WorkCard } from "@/components/work/WorkCard";
import { Reveal } from "@/components/ui/Reveal";
import { caseStudies, sideProjects } from "@/content/work";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "AI Engineering and Automation Case Studies",
  description:
    "Case studies in agentic AI, LLM applications, enterprise automation and full-stack software, each with the business challenge, architecture and outcome.",
  path: "/work",
});

/** The lead case studies, in the order a visitor should meet them. */
const PRIORITY = 5;

/** An odd last card in the two-column grid sits centred instead of leaving a hole. */
const lone = (i: number, count: number) =>
  i === count - 1 && count % 2
    ? "md:col-span-2 md:mx-auto md:w-[calc(50%-0.625rem)]"
    : undefined;

export default function WorkPage() {
  return (
    <>
      <PageHero station="work">
        <header>
          <div className="flex items-center gap-4">
            <span className="hud text-gold">Work</span>
            <span className="rule-fade flex-1" aria-hidden />
            <span className="hud">{caseStudies.length} case studies</span>
          </div>

          <h1 className="display mt-7 text-balance text-[clamp(2.5rem,4.2vw,4.25rem)]">
            Products built for
            <span className="accent"> the real world.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted">
            Each case study follows the same thread: the opportunity, what the
            product does, and the difference it made.
          </p>
        </header>
      </PageHero>

      <PageBody>
        <div className="grid gap-5 md:grid-cols-2">
          {caseStudies.slice(0, PRIORITY).map((study, i) => (
            <Reveal
              key={study.slug}
              delay={i * 0.05}
              className={lone(i, PRIORITY)}
            >
              <WorkCard study={study} />
            </Reveal>
          ))}
        </div>

        <div className="mt-20 flex items-center gap-4">
          <h2 className="hud text-gold">More case studies</h2>
          <span className="rule-fade flex-1" aria-hidden />
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {caseStudies.slice(PRIORITY).map((study, i) => (
            <Reveal
              key={study.slug}
              delay={i * 0.05}
              className={lone(i, caseStudies.length - PRIORITY)}
            >
              <WorkCard study={study} />
            </Reveal>
          ))}
        </div>

        <section className="mt-28">
          <div className="flex items-center gap-4">
            <span className="hud text-gold">Archive</span>
            <span className="rule-fade flex-1" aria-hidden />
          </div>

          <h2 className="mt-6 text-[clamp(1.75rem,3.6vw,2.5rem)] font-semibold tracking-[-0.03em]">
            Earlier projects and
            <span className="accent"> experiments</span>
          </h2>

          <ul className="mt-10 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-hairline bg-hairline sm:grid-cols-3">
            {sideProjects.map((p, i) => {
              const body = (
                <>
                  <h3 className="flex items-start justify-between gap-2 font-medium leading-snug">
                    {p.name}
                    {p.href && (
                      <ArrowUpRight className="size-4 shrink-0 text-gold opacity-0 transition-opacity group-hover:opacity-100" />
                    )}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {p.blurb}
                  </p>
                  <p className="hud mt-4">{p.stack}</p>
                </>
              );

              return (
                <Reveal
                  key={p.name}
                  as="li"
                  delay={i * 0.04}
                  className="bg-elevated/60 transition-colors hover:bg-elevated"
                >
                  {p.href ? (
                    <a
                      href={p.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group block h-full p-6"
                    >
                      {body}
                    </a>
                  ) : (
                    <div className="h-full p-6">{body}</div>
                  )}
                </Reveal>
              );
            })}
          </ul>
        </section>
      </PageBody>
    </>
  );
}
