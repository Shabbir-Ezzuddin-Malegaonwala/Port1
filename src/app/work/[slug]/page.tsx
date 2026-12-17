import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { PageBody, PageHero } from "@/components/studio/PageHero";
import { ArchitectureDiagram } from "@/components/work/ArchitectureDiagram";
import { Reveal } from "@/components/ui/Reveal";
import { caseStudies, getCaseStudy } from "@/content/work";
import { profile } from "@/content/profile";
import { coverImageClassName, coverImagePath } from "@/lib/cover";
import { pageMetadata } from "@/lib/metadata";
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
    title: study.title,
    description: study.summary,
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

  const next =
    caseStudies[(caseStudies.indexOf(study) + 1) % caseStudies.length];

  const schema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: study.title,
    description: study.summary,
    author: { "@type": "Person", name: profile.fullName, url: profile.siteUrl },
    dateCreated: study.year,
    keywords: study.stack.join(","),
  };

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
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
          <div aria-hidden className="panel relative p-3">
            <div className="relative aspect-[3/1] overflow-hidden rounded-[calc(var(--radius-card)-12px)]">
              <Image
                src={coverImagePath(study.slug)}
                alt=""
                fill
                sizes="(min-width: 1400px) 1296px, 100vw"
                className={cn(
                  coverImageClassName(study.slug),
                  "grayscale contrast-[0.92] brightness-[1.12]",
                )}
                priority
              />
              <div className="cover-photo-overlay absolute inset-0" />
            </div>
          </div>
        )}

        <Section index="01" label="The opportunity">
          <p className="max-w-2xl text-pretty text-lg leading-relaxed text-ink/85">
            {study.context}
          </p>
        </Section>

        <Section index="02" label="The challenge">
          <p className="max-w-2xl text-pretty text-lg leading-relaxed text-ink/85">
            {study.problem}
          </p>
        </Section>

        <Section index="03" label="The product">
          <ul className="space-y-4">
            {study.built.map((b, i) => (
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
        </Section>

        <Section index="04" label="How it works">
          <ArchitectureDiagram
            caption={study.architecture.caption}
            layers={study.architecture.layers}
          />
        </Section>

        <Section index="05" label="What sets it apart">
          <div className="max-w-4xl space-y-5">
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
          </div>
        </Section>

        <Section index="06" label="The impact">
          <div className="grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-4">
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
          </div>
        </Section>

        {study.links && study.links.length > 0 && (
          <Section index="07" label="See it live">
            <ul className="flex flex-wrap gap-3">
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
            </ul>
          </Section>
        )}

        <nav
          className="mt-20 border-t border-hairline pt-8"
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
      </PageBody>
    </article>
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
