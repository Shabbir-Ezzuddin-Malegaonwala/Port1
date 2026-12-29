import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageBody, PageHero } from "@/components/studio/PageHero";
import { WorkCard } from "@/components/work/WorkCard";
import { JsonLd } from "@/components/ui/JsonLd";
import { Reveal } from "@/components/ui/Reveal";
import { expertise } from "@/content/expertise";
import { profile } from "@/content/profile";
import { caseStudies, projectCategories, sideProjects } from "@/content/work";
import { pageMetadata } from "@/lib/metadata";
import { PERSON_ID, WEBSITE_ID, breadcrumbSchema } from "@/lib/schema";

export const metadata = pageMetadata({
  title: "AI Engineering and Automation Case Studies",
  description:
    "Case studies in agentic AI, LLM applications, enterprise automation and full-stack software, each with the business challenge, architecture and outcome.",
  path: "/work",
});

/** The lead case studies, in the order a visitor should meet them. */
const PRIORITY = 6;

const featured = caseStudies.slice(0, PRIORITY);
const library = caseStudies.slice(PRIORITY);

/** "Full-Stack Applications" becomes "full-stack-applications", for anchors. */
const anchor = (category: string) =>
  category
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** An odd last card in the two-column grid sits centred instead of leaving a hole. */
const lone = (i: number, count: number) =>
  i === count - 1 && count % 2
    ? "md:col-span-2 md:mx-auto md:w-[calc(50%-0.625rem)]"
    : undefined;

/** One row of the library list: a featured case study or a smaller project. */
type Entry = {
  name: string;
  blurb: string;
  meta: string;
  href?: string;
  internal?: boolean;
};

const sections = projectCategories
  .map((category) => ({
    category,
    cards: library.filter((c) => c.category === category),
    entries: [
      ...featured
        .filter((c) => c.category === category)
        .map((c): Entry => ({
          name: c.title,
          blurb: c.kicker,
          meta: "Featured case study",
          href: `/work/${c.slug}`,
          internal: true,
        })),
      ...sideProjects
        .filter((p) => p.category === category)
        .map((p): Entry => ({
          name: p.name,
          blurb: p.blurb,
          meta: p.stack,
          href: p.href,
        })),
    ],
  }))
  .filter((s) => s.cards.length + s.entries.length > 0);

function EntryBody({ entry }: { entry: Entry }) {
  return (
    <>
      <h4 className="flex items-start justify-between gap-2 font-medium leading-snug">
        {entry.name}
        {entry.href && (
          <ArrowUpRight className="size-4 shrink-0 text-gold opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" />
        )}
      </h4>
      <p className="mt-2.5 text-sm leading-relaxed text-muted">{entry.blurb}</p>
      <p className="hud mt-4">{entry.meta}</p>
    </>
  );
}

const collectionSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${profile.siteUrl}/work#page`,
  url: `${profile.siteUrl}/work`,
  name: "AI Engineering and Automation Case Studies",
  isPartOf: { "@id": WEBSITE_ID },
  about: { "@id": PERSON_ID },
  inLanguage: "en",
  mainEntity: {
    "@type": "ItemList",
    itemListElement: caseStudies.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${profile.siteUrl}/work/${c.slug}`,
      name: c.title,
    })),
  },
};

export default function WorkPage() {
  return (
    <>
      <JsonLd data={collectionSchema} />
      <JsonLd
        data={breadcrumbSchema([
          ["Home", ""],
          ["Work", "/work"],
        ])}
      />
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
            Case studies in agentic AI, generative AI, enterprise automation and
            full-stack software. Featured work first, then the full library by
            discipline, each following the same thread: the opportunity, what
            the product does, and the difference it made.
          </p>
          <nav aria-label="Expertise" className="mt-8">
            <ul className="flex flex-wrap gap-2">
              {expertise.map((e) => (
                <li key={e.slug}>
                  <Link href={`/expertise/${e.slug}`} className="chip">
                    {e.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </header>
      </PageHero>

      <PageBody>
        <div className="flex items-center gap-4">
          <h2 className="hud text-gold">Featured</h2>
          <span className="rule-fade flex-1" aria-hidden />
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {featured.map((study, i) => (
            <Reveal
              key={study.slug}
              delay={i * 0.05}
              className={lone(i, featured.length)}
            >
              <WorkCard study={study} heading="h3" />
            </Reveal>
          ))}
        </div>

        <section className="mt-28" aria-labelledby="library">
          <div className="flex items-center gap-4">
            <span className="hud text-gold">Library</span>
            <span className="rule-fade flex-1" aria-hidden />
            <span className="hud">
              {caseStudies.length + sideProjects.length} projects
            </span>
          </div>

          <h2
            id="library"
            className="mt-6 text-[clamp(1.75rem,3.6vw,2.5rem)] font-semibold tracking-[-0.03em]"
          >
            The full project
            <span className="accent"> library</span>
          </h2>

          <nav aria-label="Project categories" className="mt-8">
            <ul className="flex flex-wrap gap-2">
              {sections.map(({ category }) => (
                <li key={category}>
                  <a href={`#${anchor(category)}`} className="chip">
                    {category}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {sections.map(({ category, cards, entries }) => (
            <section
              key={category}
              id={anchor(category)}
              aria-labelledby={`${anchor(category)}-title`}
              className="mt-20 scroll-mt-28"
            >
              <div className="flex items-center gap-4">
                <h3
                  id={`${anchor(category)}-title`}
                  className="text-[clamp(1.25rem,2.4vw,1.6rem)] font-semibold tracking-[-0.02em]"
                >
                  {category}
                </h3>
                <span className="rule-fade flex-1" aria-hidden />
                <span className="hud tabular">
                  {cards.length + entries.length}
                </span>
              </div>

              {cards.length > 0 && (
                <div className="mt-8 grid gap-5 md:grid-cols-2">
                  {cards.map((study, i) => (
                    <Reveal
                      key={study.slug}
                      delay={i * 0.05}
                      className={lone(i, cards.length)}
                    >
                      <WorkCard study={study} heading="h4" />
                    </Reveal>
                  ))}
                </div>
              )}

              {entries.length > 0 && (
                <ul className="mt-5 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-hairline bg-elevated/60 sm:grid-cols-2 lg:grid-cols-3">
                  {entries.map((entry, i) => (
                    <Reveal
                      key={entry.name}
                      as="li"
                      delay={i * 0.04}
                      className="shadow-[0_0_0_1px_var(--hairline)] transition-colors hover:bg-elevated"
                    >
                      {entry.internal ? (
                        <Link
                          href={entry.href!}
                          className="group block h-full p-6"
                        >
                          <EntryBody entry={entry} />
                        </Link>
                      ) : entry.href ? (
                        <a
                          href={entry.href}
                          target="_blank"
                          rel="noreferrer"
                          className="group block h-full p-6"
                        >
                          <EntryBody entry={entry} />
                        </a>
                      ) : (
                        <div className="h-full p-6">
                          <EntryBody entry={entry} />
                        </div>
                      )}
                    </Reveal>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </section>
      </PageBody>
    </>
  );
}
