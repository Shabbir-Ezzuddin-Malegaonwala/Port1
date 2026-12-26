import { ArrowUpRight, Download, FileText, Mail, Phone } from "lucide-react";
import {
  GithubIcon,
  LinkedinIcon,
  WhatsappIcon,
} from "@/components/ui/BrandIcons";
import { PageBody, PageHero } from "@/components/studio/PageHero";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { Reveal } from "@/components/ui/Reveal";
import { StatusChip } from "@/components/ui/StatusChip";
import { languages } from "@/content/career";
import { profile } from "@/content/profile";
import { JsonLd } from "@/components/ui/JsonLd";
import { pageMetadata } from "@/lib/metadata";
import { PERSON_ID, WEBSITE_ID, breadcrumbSchema } from "@/lib/schema";

export const metadata = pageMetadata({
  title: "Contact: AI Engineer in Dubai",
  description: `Contact ${profile.fullName}, AI Engineer and Forward Deployed Engineer in Dubai, about full-time roles, AI projects and consulting. CV available.`,
  path: "/contact",
});

const CHANNELS = [
  {
    label: "WhatsApp",
    value: profile.phone,
    href: profile.whatsapp,
    Icon: WhatsappIcon,
    note: "Message me directly",
  },
  {
    label: "Call",
    value: profile.phone,
    href: profile.phoneHref,
    Icon: Phone,
    note: "Dubai, UAE (GST, UTC+4)",
  },
  {
    label: "GitHub",
    value: "Shabbir-Ezzuddin-Malegaonwala",
    href: profile.github,
    Icon: GithubIcon,
    note: "Open builds and experiments",
  },
  {
    label: "LinkedIn",
    value: "shabbir-malegaonwala",
    href: profile.linkedin,
    Icon: LinkedinIcon,
    note: "Profile, updates and recommendations",
  },
  {
    label: "CV",
    value: "Shabbir Ezzuddin, PDF",
    href: profile.resume,
    Icon: Download,
    note: "The latest version, ready to share",
  },
  {
    label: "Start a project",
    value: "One email is enough",
    href: profile.ctaHref,
    Icon: FileText,
    note: "Tell me the problem and the outcome you need",
  },
];

const FIT = [
  "AI products from concept to launch",
  "Automation that removes a recurring cost from your business",
  "A second opinion on an AI system that is slow, expensive or unreliable",
  "Partnerships where the hard part is making AI dependable at scale",
];

/** How an engagement works, for recruiters and clients deciding to write. */
const WORKING = [
  {
    term: "Ways to work together",
    detail: `${profile.availabilityLine}.`,
  },
  {
    term: "Location and hours",
    detail:
      "Based in Dubai, on Gulf Standard Time (UTC+4). On site with teams in the UAE, or remote.",
  },
  {
    term: "Languages",
    detail: `${languages.join(", ")}.`,
  },
  {
    term: "First step",
    detail:
      "A short call about the problem and what a win looks like. You get a straight answer on whether I am the right person for it.",
  },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          "@id": `${profile.siteUrl}/contact#page`,
          url: `${profile.siteUrl}/contact`,
          name: `Contact ${profile.fullName}`,
          isPartOf: { "@id": WEBSITE_ID },
          mainEntity: { "@id": PERSON_ID },
        }}
      />
      <JsonLd
        data={breadcrumbSchema([
          ["Home", ""],
          ["Contact", "/contact"],
        ])}
      />
      <PageHero station="contact">
        <header>
          <div className="flex items-center gap-4">
            <span className="hud text-gold">Contact</span>
            <span className="rule-fade flex-1" aria-hidden />
          </div>

          <h1 className="display mt-7 text-balance text-[clamp(2.5rem,4.2vw,4.25rem)]">
            Tell me what needs to
            <span className="accent"> work better.</span>
          </h1>

          <p className="mt-6 max-w-xl text-pretty min-[1024px]:max-w-[460px] text-lg leading-relaxed text-muted">
            I read every message and reply personally. Tell me the problem on
            your plate and what a win looks like, and we can start from there.
          </p>

          <div className="mt-8">
            <StatusChip />
          </div>
        </header>

        <Reveal className="panel mt-8 bg-elevated/60 p-6 md:p-8">
          <h2 className="hud">Email</h2>
          <a
            href={`mailto:${profile.email}`}
            className="mt-3 inline-flex items-center gap-3 break-all text-[clamp(1.1rem,1.7vw,1.5rem)] font-medium tracking-[-0.02em] transition-colors hover:text-gold"
          >
            <Mail
              className="hidden size-6 shrink-0 text-gold sm:block"
              aria-hidden
            />
            {profile.email}
          </a>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="group inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-medium text-canvas transition-transform duration-200 hover:scale-[0.98]"
            >
              Open mail client
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <CopyEmail email={profile.email} />
          </div>
        </Reveal>
      </PageHero>

      <PageBody>
        <section>
          <div className="flex items-center gap-4">
            <h2 className="hud text-gold">Elsewhere</h2>
            <span className="rule-fade flex-1" aria-hidden />
          </div>

          <ul className="mt-8 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-3">
            {CHANNELS.map(({ label, value, href, Icon, note }, i) => (
              <Reveal
                key={label}
                as="li"
                delay={i * 0.06}
                className="bg-elevated/60"
              >
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noreferrer" : undefined}
                  className="group block h-full p-7 transition-colors hover:bg-overlay"
                >
                  <div className="flex items-center justify-between">
                    <Icon className="size-5 text-gold" />
                    <ArrowUpRight className="size-4 text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </div>
                  <p className="mt-5 font-medium">{label}</p>
                  <p className="mt-1 break-all text-sm text-muted">{value}</p>
                  <p className="hud mt-4">{note}</p>
                </a>
              </Reveal>
            ))}
          </ul>
        </section>

        <section className="mt-16">
          <div className="flex items-center gap-4">
            <h2 className="hud text-gold">Good fit for</h2>
            <span className="rule-fade flex-1" aria-hidden />
          </div>

          <ul className="mt-8 space-y-3.5">
            {FIT.map((f, i) => (
              <Reveal key={f} as="li" delay={i * 0.05} className="flex gap-3.5">
                <span
                  className="mt-2.5 size-1 shrink-0 rounded-full bg-gold"
                  aria-hidden
                />
                <span className="text-pretty leading-relaxed text-ink/85">
                  {f}
                </span>
              </Reveal>
            ))}
          </ul>
        </section>

        <section className="mt-16">
          <div className="flex items-center gap-4">
            <h2 className="hud text-gold">Working together</h2>
            <span className="rule-fade flex-1" aria-hidden />
          </div>

          <dl className="mt-8 max-w-3xl">
            {WORKING.map(({ term, detail }) => (
              <Reveal key={term} className="ledger-row sm:flex sm:gap-8">
                <dt className="hud shrink-0 pt-0.5 sm:w-48">{term}</dt>
                <dd className="mt-2 text-pretty leading-relaxed text-ink/85 sm:mt-0">
                  {detail}
                </dd>
              </Reveal>
            ))}
          </dl>
        </section>
      </PageBody>
    </>
  );
}
