import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { PageBody, PageHero } from "@/components/studio/PageHero";
import { ArchitectureDiagram } from "@/components/work/ArchitectureDiagram";
import { HireBlock } from "@/components/work/HireBlock";
import { Reveal } from "@/components/ui/Reveal";
import { expertiseFor } from "@/content/expertise";
import { articlesFor } from "@/content/insights";
import { caseStudies, getCaseStudy } from "@/content/work";
import { profile } from "@/content/profile";
import { coverImage } from "@/lib/cover";
import { clipDescription, pageMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/ui/JsonLd";
import { PERSON_ID, WEBSITE_ID, breadcrumbSchema } from "@/lib/schema";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};

  return pageMetadata({
    title: study.metaTitle ?? `${study.title}: ${study.kicker}`,
    description: study.metaDescription ?? clipDescription(study.summary),
    path: `/work/${study.slug}`,
    type: "article",
  });
}

export default async function CaseStudyPage({
  params,
}: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();
  const cover = coverImage(study.slug);
  const related = expertiseFor(study.slug);
  const reading = articlesFor(study.slug);

  const next =
    caseStudies[(caseStudies.indexOf(study) + 1) % caseStudies.length];

  const url = `${profile.siteUrl}/work/${study.slug}`;
  const schema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${url}#work`,
    url,
    name: study.title,
    headline: study.metaTitle ?? study.title,
    description: study.metaDescription ?? clipDescription(study.summary),
    image: `${profile.siteUrl}${study.screenshot?.src ?? (cover.stock ? "/opengraph-image" : cover.src)}`,
    author: { "@id": PERSON_ID },
    isPartOf: { "@id": WEBSITE_ID },
    inLanguage: "en",
    dateCreated: study.year,
    ...(study.updated && { dateModified: study.updated }),
    keywords: study.stack.join(", "),
  };

  return (
    <article>
      <JsonLd data={schema} />
      <JsonLd
        data={breadcrumbSchema([
          ["Home", ""],
          ["Work", "/work"],
          [study.title, `/work/${study.slug}`],
        ])}
      />

      <PageHero station="work" project={study.slug}>
        <Link
          href="/work"
          className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
        >
          <ArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-0.5" />
          All work
        </Link>

        <header className="mt-10">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="hud text-gold">{study.index}</span>
            <span className="hud">{study.year}</span>
            <span className="hud">{study.role}</span>
            <span className="rounded-full border border-gold/30 px-3 py-1 text-xs uppercase tracking-[0.12em] text-gold">
              {study.status}
            </span>
          </div>

          <h1 className="display mt-6 text-balance text-[clamp(2.25rem,3.8vw,3.75rem)]">
            {study.title}
          </h1>
          <p className="accent mt-3 text-2xl">{study.kicker}</p>
          <p className="mt-7 max-w-2xl text-pretty text-lg leading-relaxed text-ink/85">
            {study.summary}
          </p>

          <ul className="mt-8 flex flex-wrap gap-2 border-t border-hairline pt-7">
            {study.stack.map((s) => (
              <li
                key={s}
                className="rounded-full border border-hairline bg-elevated/60 px-3 py-1.5 text-[0.8125rem] text-muted"
              >
                {s}
              </li>
            ))}
          </ul>
        </header>
      </PageHero>

      <PageBody>
        {study.screenshot ? (
          <div className="panel relative p-3">
            <WindowBar />
            <div className="relative aspect-[16/10] overflow-hidden rounded-[calc(var(--radius-card)-12px)]">
              <Image
                src={study.screenshot.src}
                alt={study.screenshot.alt}
                fill
                sizes="(min-width: 1400px) 1296px, 100vw"
                className="object-cover object-top"
                priority
              />
            </div>
          </div>
        ) : (
          <div className="panel relative p-3">
            <div className="relative aspect-[3/1] overflow-hidden rounded-[calc(var(--radius-card)-12px)]">
              <Image
                src={cover.src}
                alt={cover.alt}
                fill
                sizes="(min-width: 1400px) 1296px, 100vw"
                className={cn(
                  cover.className,
                  cover.stock && "grayscale contrast-[0.92] brightness-[1.12]",
                )}
                style={{ objectPosition: cover.bannerPosition }}
                priority
              />
              {cover.stock && (
                <div className="cover-photo-overlay absolute inset-0" />
              )}
            </div>
          </div>
        )}

        {numbered([
          [
            "Why it matters",
            <p
              key="context"
              className="max-w-2xl text-pretty text-lg leading-relaxed text-ink/85"
            >
              {study.context}
            </p>,
          ],
          [
            "The business challenge",
            <p
              key="problem"
              className="max-w-2xl text-pretty text-lg leading-relaxed text-ink/85"
            >
              {study.problem}
            </p>,
          ],
          ["The solution", <Numbered key="built" items={study.built} />],
          study.contribution && [
            "My contribution",
            <Numbered key="contribution" items={study.contribution} />,
          ],
          [
            "How it works",
            <ArchitectureDiagram
              key="flow"
              caption={study.architecture.caption}
              layers={study.architecture.layers}
            />,
          ],
          study.tech && [
            "Technical architecture",
            <ArchitectureDiagram
              key="tech"
              caption={study.tech.caption}
              layers={study.tech.layers}
            />,
          ],
          [
            "Engineering decisions",
            <div key="decisions" className="max-w-4xl space-y-5">
              {study.decisions.map((d) => (
                <div key={d.title} className="panel bg-elevated/50 p-6 md:p-7">
                  <h3 className="text-lg font-semibold tracking-[-0.02em]">
                    {d.title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-pretty leading-relaxed text-muted">
                    {d.body}
                  </p>
                </div>
              ))}
            </div>,
          ],
          study.gallery && [
            "Inside the product",
            <ul key="gallery" className="grid gap-5 md:grid-cols-2">
              {study.gallery.map((g) => (
                <li key={g.src}>
                  <figure className="panel p-3">
                    <WindowBar />
                    <div className="relative aspect-[16/10] overflow-hidden rounded-[calc(var(--radius-card)-12px)]">
                      <Image
                        src={g.src}
                        alt={g.alt}
                        fill
                        sizes="(min-width: 768px) 640px, 100vw"
                        className="object-cover object-top"
                      />
                    </div>
                    <figcaption className="px-2 pb-1 pt-4 text-sm text-muted">
                      {g.caption}
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>,
          ],
          [
            "Business value",
            <div
              key="results"
              className="grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-4"
            >
              {study.results.map((r) => (
                <div key={r.label} className="bg-elevated/60 p-6">
                  <p className="tabular text-2xl leading-none text-gold">
                    {r.value}
                  </p>
                  <p className="mt-3 text-sm leading-snug text-ink/85">
                    {r.label}
                  </p>
                  {r.note && <p className="hud mt-2">{r.note}</p>}
                </div>
              ))}
            </div>,
          ],
          study.links?.length && [
            "See it live",
            <ul key="links" className="flex flex-wrap gap-3">
              {study.links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    className="panel group inline-flex items-center gap-2 bg-elevated px-5 py-2.5 text-sm transition-colors hover:bg-overlay"
                  >
                    {l.label}
                    <ArrowUpRight className="size-4 text-gold transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </li>
              ))}
            </ul>,
          ],
        ])}

        {related.length > 0 && (
          <nav
            className="mt-20 border-t border-hairline pt-8"
            aria-label="Related expertise"
          >
            <p className="hud">Expertise behind this work</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {related.map((e) => (
                <li key={e.slug}>
                  <Link href={`/expertise/${e.slug}`} className="chip">
                    {e.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {reading.length > 0 && (
          <nav
            className={cn(
              "border-t border-hairline pt-8",
              related.length > 0 ? "mt-12" : "mt-20",
            )}
            aria-label="Further reading"
          >
            <p className="hud">Further reading</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {reading.map((a) => (
                <li key={a.slug}>
                  <Link href={`/insights/${a.slug}`} className="chip">
                    {a.metaTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <nav
          className={cn(
            "border-t border-hairline pt-8",
            related.length + reading.length > 0 ? "mt-12" : "mt-20",
          )}
          aria-label="Next case study"
        >
          <p className="hud">Next</p>
          <Link
            href={`/work/${next.slug}`}
            className="group mt-3 flex items-baseline gap-3 text-[clamp(1.4rem,3vw,2rem)] font-semibold tracking-[-0.03em] transition-colors hover:text-gold"
          >
            {next.title}
            <ArrowUpRight className="size-5 shrink-0 text-gold transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>
        </nav>

        <HireBlock
          lead={`Need something like ${study.title} built for your business?`}
        />
      </PageBody>
    </article>
  );
}

type Part = [label: string, body: React.ReactNode];

/** Drops the sections a study does not have, then numbers the rest in order. */
function numbered(parts: (Part | false | 0 | undefined)[]) {
  return parts
    .filter((p): p is Part => Boolean(p))
    .map(([label, body], i) => (
      <Section key={label} index={String(i + 1).padStart(2, "0")} label={label}>
        {body}
      </Section>
    ));
}

function Numbered({ items }: { items: string[] }) {
  return (
    <ul className="space-y-4">
      {items.map((b, i) => (
        <li key={b} className="flex gap-4">
          <span className="hud mt-1 shrink-0 text-gold/70">
            {String(i + 1).padStart(2, "0")}
          </span>
          <span className="max-w-2xl text-pretty leading-relaxed text-ink/85">
            {b}
          </span>
        </li>
      ))}
    </ul>
  );
}

/** A quiet window frame above a real capture. */
function WindowBar() {
  return (
    <div aria-hidden className="flex gap-1.5 px-2 pb-3 pt-1">
      {[0, 1, 2].map((i) => (
        <span key={i} className="size-2 rounded-full bg-ink/15" />
      ))}
    </div>
  );
}

function Section({
  index,
  label,
  children,
}: {
  index: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <Reveal as="section" className="mt-16 md:mt-20">
      <div className="mb-6 flex items-center gap-4">
        <span className="hud text-gold">{index}</span>
        <h2 className="hud">{label}</h2>
        <span className="rule-fade flex-1" aria-hidden />
      </div>
      {children}
    </Reveal>
  );
}
