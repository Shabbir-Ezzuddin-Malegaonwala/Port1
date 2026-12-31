import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { PageBody, PageHero } from "@/components/studio/PageHero";
import { JsonLd } from "@/components/ui/JsonLd";
import { Reveal } from "@/components/ui/Reveal";
import { TapScale } from "@/components/ui/TapScale";
import { WorkCard } from "@/components/work/WorkCard";
import { expertise, getExpertise } from "@/content/expertise";
import { articlesForExpertise } from "@/content/insights";
import { profile } from "@/content/profile";
import { getCaseStudy } from "@/content/work";
import { pageMetadata } from "@/lib/metadata";
import { PERSON_ID, WEBSITE_ID, breadcrumbSchema } from "@/lib/schema";
import type { CaseStudy } from "@/lib/types";

export function generateStaticParams() {
  return expertise.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/expertise/[slug]">): Promise<Metadata> {
  const page = getExpertise((await params).slug);
  if (!page) return {};
  return pageMetadata({
    title: page.metaTitle,
    description: page.metaDescription,
    path: `/expertise/${page.slug}`,
  });
}

export default async function ExpertisePage({
  params,
}: PageProps<"/expertise/[slug]">) {
  const page = getExpertise((await params).slug);
  if (!page) notFound();

  const studies = page.studies
    .map(getCaseStudy)
    .filter((s): s is CaseStudy => Boolean(s));
  const others = expertise.filter((e) => e !== page);
  const reading = articlesForExpertise(page.slug);
  const path = `/expertise/${page.slug}`;
  const url = `${profile.siteUrl}${path}`;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${url}#page`,
          url,
          name: page.metaTitle,
          description: page.metaDescription,
          isPartOf: { "@id": WEBSITE_ID },
          about: { "@id": PERSON_ID },
          dateModified: page.updated,
          inLanguage: "en",
          mainEntity: {
            "@type": "ItemList",
            name: `${page.label}: case studies`,
            itemListElement: studies.map((s, i) => ({
              "@type": "ListItem",
              position: i + 1,
              url: `${profile.siteUrl}/work/${s.slug}`,
              name: s.title,
            })),
          },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "@id": `${url}#faq`,
          url,
          mainEntity: page.faq.map(({ q, a }) => ({
            "@type": "Question",
            name: q,
            acceptedAnswer: { "@type": "Answer", text: a },
          })),
        }}
      />
      <JsonLd
        data={breadcrumbSchema([
          ["Home", ""],
          [page.label, path],
        ])}
      />

      <PageHero station="capabilities">
        <header>
          <div className="flex items-center gap-4">
            <span className="hud text-gold">Expertise</span>
            <span className="rule-fade flex-1" aria-hidden />
            <span className="hud">{profile.location}</span>
          </div>
          <h1 className="display mt-7 text-balance text-[clamp(2.25rem,3.8vw,3.75rem)]">
            {page.title}
            <span className="accent"> {page.accent}</span>
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-ink/85">
            {page.intro}
          </p>
          <p className="hud mt-6">
            <Link href="/about" className="link-rule text-ink">
              {profile.fullName}
            </Link>{" "}
            · {profile.role}
          </p>
        </header>
      </PageHero>

      <PageBody>
        <Section index="01" label="What it means">
          <div className="max-w-2xl space-y-5 text-pretty leading-relaxed text-ink/85">
            {page.explained.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Section>

        <Section index="02" label="How I work">
          <ul className="grid gap-5 md:grid-cols-2">
            {page.approach.map((a) => (
              <li key={a.title} className="panel bg-elevated p-6">
                <h3 className="font-semibold tracking-[-0.01em]">{a.title}</h3>
                <p className="mt-3 text-pretty text-sm leading-relaxed text-muted">
                  {a.body}
                </p>
              </li>
            ))}
          </ul>
        </Section>

        <Section index="03" label="Where it pays off">
          <ul className="space-y-4">
            {page.applications.map((a, i) => (
              <li key={a} className="flex gap-4">
                <span className="hud mt-1 shrink-0 text-gold/70">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="max-w-2xl text-pretty leading-relaxed text-ink/85">
                  {a}
                </span>
              </li>
            ))}
          </ul>
        </Section>

        <Section index="04" label="The evidence">
          <div className="grid gap-5 md:grid-cols-2">
            {studies.map((study) => (
              <WorkCard key={study.slug} study={study} heading="h3" />
            ))}
          </div>
        </Section>

        <Section index="05" label="Questions">
          <dl className="max-w-3xl">
            {page.faq.map(({ q, a }) => (
              <div key={q} className="ledger-row">
                <dt className="font-semibold tracking-[-0.01em]">{q}</dt>
                <dd className="mt-3 text-pretty leading-relaxed text-ink/85">
                  {a}
                </dd>
              </div>
            ))}
          </dl>
        </Section>

        <nav
          className="mt-20 border-t border-hairline pt-8"
          aria-label="Related expertise"
        >
          <p className="hud">Related expertise</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {others.map((e) => (
              <li key={e.slug}>
                <Link href={`/expertise/${e.slug}`} className="chip">
                  {e.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {reading.length > 0 && (
          <nav
            className="mt-12 border-t border-hairline pt-8"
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

        <Reveal className="mt-12 flex flex-wrap gap-3">
          <TapScale className="inline-block">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-medium text-canvas"
            >
              Talk about a role or project
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </TapScale>
          <TapScale className="inline-block">
            <Link
              href="/work"
              className="panel inline-flex items-center gap-2 bg-elevated px-6 py-3 text-sm font-medium transition-colors hover:bg-overlay"
            >
              All case studies
            </Link>
          </TapScale>
        </Reveal>
      </PageBody>
    </>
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
    <Reveal as="section" className="mt-16 first:mt-0 md:mt-20 md:first:mt-0">
      <div className="mb-6 flex items-center gap-4">
        <span className="hud text-gold">{index}</span>
        <h2 className="hud">{label}</h2>
        <span className="rule-fade flex-1" aria-hidden />
      </div>
      {children}
    </Reveal>
  );
}
