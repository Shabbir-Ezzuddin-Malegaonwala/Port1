import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { PageBody, PageHero } from "@/components/studio/PageHero";
import { JsonLd } from "@/components/ui/JsonLd";
import { Reveal } from "@/components/ui/Reveal";
import { TapScale } from "@/components/ui/TapScale";
import { WorkCard } from "@/components/work/WorkCard";
import { getExpertise } from "@/content/expertise";
import { articles, getArticle } from "@/content/insights";
import { profile } from "@/content/profile";
import { getCaseStudy } from "@/content/work";
import { coverImage } from "@/lib/cover";
import { pageMetadata } from "@/lib/metadata";
import { PERSON_ID, WEBSITE_ID, breadcrumbSchema } from "@/lib/schema";
import type { CaseStudy, Expertise } from "@/lib/types";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const article = getArticle((await params).slug);
  if (!article) return {};
  return pageMetadata({
    title: article.metaTitle,
    description: article.metaDescription,
    path: `/insights/${article.slug}`,
    type: "article",
  });
}

const dateLabel = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

export default async function ArticlePage({
  params,
}: PageProps<"/insights/[slug]">) {
  const article = getArticle((await params).slug);
  if (!article) notFound();

  const path = `/insights/${article.slug}`;
  const url = `${profile.siteUrl}${path}`;
  const cover = coverImage(article.cover);
  const studies = article.studies
    .map(getCaseStudy)
    .filter((s): s is CaseStudy => Boolean(s));
  const related = article.expertise
    .map(getExpertise)
    .filter((e): e is Expertise => Boolean(e));
  const others = articles.filter((a) => a !== article);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "@id": `${url}#article`,
          url,
          mainEntityOfPage: url,
          headline: article.metaTitle,
          description: article.metaDescription,
          image: `${profile.siteUrl}${cover.src}`,
          datePublished: article.published,
          dateModified: article.updated,
          author: { "@id": PERSON_ID },
          publisher: { "@id": PERSON_ID },
          isPartOf: { "@id": WEBSITE_ID },
          inLanguage: "en",
          about: related.map((e) => e.label),
          citation: studies.map((s) => `${profile.siteUrl}/work/${s.slug}`),
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "@id": `${url}#faq`,
          url,
          mainEntity: article.faq.map(({ q, a }) => ({
            "@type": "Question",
            name: q,
            acceptedAnswer: { "@type": "Answer", text: a },
          })),
        }}
      />
      <JsonLd
        data={breadcrumbSchema([
          ["Home", ""],
          ["Insights", "/insights"],
          [article.metaTitle, path],
        ])}
      />

      <PageHero station="desk">
        <Link
          href="/insights"
          className="hud inline-flex min-h-11 items-center gap-2 text-muted transition-colors hover:text-gold"
        >
          ← All insights
        </Link>
        <header className="mt-4">
          <p className="hud tabular text-gold">
            <time dateTime={article.published}>
              {dateLabel(article.published)}
            </time>{" "}
            · {article.readingMinutes} min read
          </p>
          <h1 className="display mt-6 text-balance text-[clamp(2.25rem,3.8vw,3.5rem)]">
            {article.title}
            <span className="accent"> {article.accent}</span>
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-ink/85">
            {article.summary}
          </p>
          <p className="hud mt-6">
            By{" "}
            <Link href="/about" className="link-rule text-ink">
              {profile.fullName}
            </Link>{" "}
            · {profile.role}
          </p>
        </header>
      </PageHero>

      <PageBody>
        <figure className="panel relative p-3">
          <div className="relative aspect-[3/1] overflow-hidden rounded-[calc(var(--radius-card)-12px)]">
            <Image
              src={cover.src}
              alt={cover.alt}
              fill
              sizes="(min-width: 1400px) 1296px, 100vw"
              className={cover.className}
              style={{ objectPosition: cover.bannerPosition }}
            />
          </div>
        </figure>

        <div className="mx-auto mt-16 max-w-3xl">
          <section
            aria-labelledby="takeaways"
            className="panel bg-elevated p-6 md:p-8"
          >
            <h2 id="takeaways" className="hud text-gold">
              Key takeaways
            </h2>
            <ul className="mt-5 space-y-3">
              {article.takeaways.map((t) => (
                <li
                  key={t}
                  className="flex gap-3 text-pretty leading-relaxed text-ink/85"
                >
                  <span
                    className="mt-2.5 size-1.5 shrink-0 rounded-full bg-gold"
                    aria-hidden
                  />
                  {t}
                </li>
              ))}
            </ul>
          </section>

          {article.sections.map((s) => (
            <section key={s.heading} className="mt-14">
              <h2 className="text-[clamp(1.4rem,2.6vw,1.85rem)] font-semibold leading-tight tracking-[-0.025em]">
                {s.heading}
              </h2>
              <div className="mt-5 space-y-5 text-pretty text-[1.0625rem] leading-relaxed text-ink/85">
                {s.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              {s.points && (
                <ul className="mt-5 space-y-2.5">
                  {s.points.map((p) => (
                    <li
                      key={p}
                      className="flex gap-3 text-pretty leading-relaxed text-ink/85"
                    >
                      <span
                        className="mt-2.5 size-1.5 shrink-0 rounded-full bg-gold/70"
                        aria-hidden
                      />
                      {p}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <aside
            className="mt-14 border-l-2 border-gold/60 pl-5"
            aria-label="About the figures"
          >
            <p className="hud text-gold">About the figures</p>
            <p className="mt-3 text-pretty text-sm leading-relaxed text-muted">
              {article.evidence}
            </p>
          </aside>

          <section aria-labelledby="questions" className="mt-16">
            <h2 id="questions" className="hud">
              Questions
            </h2>
            <dl className="mt-4">
              {article.faq.map(({ q, a }) => (
                <div key={q} className="ledger-row">
                  <dt className="font-semibold tracking-[-0.01em]">{q}</dt>
                  <dd className="mt-3 text-pretty leading-relaxed text-ink/85">
                    {a}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        </div>

        <Reveal as="section" className="mt-20" aria-labelledby="evidence">
          <div className="mb-6 flex items-center gap-4">
            <h2 id="evidence" className="hud text-gold">
              The work behind this article
            </h2>
            <span className="rule-fade flex-1" aria-hidden />
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {studies.map((study) => (
              <WorkCard key={study.slug} study={study} heading="h3" />
            ))}
          </div>
        </Reveal>

        <nav
          className="mt-20 border-t border-hairline pt-8"
          aria-label="Related reading"
        >
          <p className="hud">Expertise</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {related.map((e) => (
              <li key={e.slug}>
                <Link href={`/expertise/${e.slug}`} className="chip">
                  {e.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="hud mt-8">More insights</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {others.map((a) => (
              <li key={a.slug}>
                <Link href={`/insights/${a.slug}`} className="chip">
                  {a.metaTitle}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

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
        </Reveal>
      </PageBody>
    </>
  );
}
