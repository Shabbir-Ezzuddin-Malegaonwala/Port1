import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageBody, PageHero } from "@/components/studio/PageHero";
import { JsonLd } from "@/components/ui/JsonLd";
import { Reveal } from "@/components/ui/Reveal";
import { articles } from "@/content/insights";
import { profile } from "@/content/profile";
import { pageMetadata } from "@/lib/metadata";
import { PERSON_ID, WEBSITE_ID, breadcrumbSchema } from "@/lib/schema";

const TITLE = "Insights: AI Engineering Articles";
const DESCRIPTION =
  "Practical articles on agentic AI, RAG, LLM cost optimisation, enterprise automation and forward deployed engineering, drawn from delivered projects.";

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/insights",
});

const dateLabel = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

export default function InsightsPage() {
  const url = `${profile.siteUrl}/insights`;
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          "@id": `${url}#blog`,
          url,
          name: TITLE,
          description: DESCRIPTION,
          isPartOf: { "@id": WEBSITE_ID },
          author: { "@id": PERSON_ID },
          inLanguage: "en",
          blogPost: articles.map((a) => ({
            "@type": "BlogPosting",
            headline: a.metaTitle,
            url: `${url}/${a.slug}`,
            datePublished: a.published,
            dateModified: a.updated,
          })),
        }}
      />
      <JsonLd
        data={breadcrumbSchema([
          ["Home", ""],
          ["Insights", "/insights"],
        ])}
      />

      <PageHero station="desk">
        <header>
          <div className="flex items-center gap-4">
            <span className="hud text-gold">Insights</span>
            <span className="rule-fade flex-1" aria-hidden />
            <span className="hud tabular">{articles.length} articles</span>
          </div>
          <h1 className="display mt-7 text-balance text-[clamp(2.5rem,4.2vw,4.25rem)]">
            Notes from building
            <span className="accent"> AI that ships.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-ink/85">
            How I design agentic AI, RAG systems and enterprise automation, and
            what the delivered projects taught me. Every figure says whether it
            was measured or projected.
          </p>
        </header>
      </PageHero>

      <PageBody>
        <ul className="grid gap-5 md:grid-cols-2">
          {articles.map((a, i) => (
            <Reveal key={a.slug} as="li" delay={i * 0.05}>
              <Link
                href={`/insights/${a.slug}`}
                className="panel group flex h-full flex-col bg-elevated/60 p-7 transition-colors duration-500 hover:bg-elevated md:p-9"
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                  <span className="hud text-gold tabular">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className="rule-fade hidden flex-1 sm:block"
                    aria-hidden
                  />
                  <span className="hud tabular">
                    <time dateTime={a.published}>{dateLabel(a.published)}</time>{" "}
                    · {a.readingMinutes} min read
                  </span>
                </div>
                <h2 className="mt-6 flex items-start justify-between gap-3 text-[clamp(1.35rem,2.4vw,1.75rem)] font-semibold leading-tight tracking-[-0.025em]">
                  {a.metaTitle}
                  <ArrowUpRight className="mt-1 size-5 shrink-0 text-gold opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" />
                </h2>
                <p className="mt-4 flex-1 text-pretty text-sm leading-relaxed text-muted">
                  {a.summary}
                </p>
              </Link>
            </Reveal>
          ))}
        </ul>
      </PageBody>
    </>
  );
}
