import { certifications, languages } from "@/content/career";
import { profile } from "@/content/profile";
import { resolveImage } from "@/lib/assets";

/** Stable ids, so every page's JSON-LD points at the same person and site. */
export const PERSON_ID = `${profile.siteUrl}/#person`;
export const WEBSITE_ID = `${profile.siteUrl}/#website`;

const absolute = (path: string) => `${profile.siteUrl}${path}`;

const portrait = resolveImage("about-portrait");

/** Site-wide graph: the site and the person it belongs to. */
export const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      // Same URL as the home page canonical: Google reads the site name here.
      url: profile.siteUrl,
      name: profile.fullName,
      alternateName: profile.siteBrand,
      description: profile.metaDescription,
      inLanguage: "en",
      publisher: { "@id": PERSON_ID },
    },
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: profile.fullName,
      alternateName: profile.alternateName,
      url: profile.siteUrl,
      // The portrait shown on the about page first, so search sees one face.
      image: [
        {
          "@type": "ImageObject",
          url: absolute(portrait.src),
          width: portrait.width,
          height: portrait.height,
          caption: portrait.alt,
        },
        absolute(profile.photo),
      ],
      jobTitle: profile.role,
      hasOccupation: {
        "@type": "Occupation",
        name: "AI Engineer and Forward Deployed Engineer",
        occupationLocation: { "@type": "City", name: "Dubai" },
        skills:
          "Agentic AI, generative AI, LLM applications, AI automation, enterprise software, system integration",
      },
      description: profile.metaDescription,
      email: `mailto:${profile.email}`,
      telephone: profile.phoneHref.slice(4),
      workLocation: {
        "@type": "Place",
        name: profile.location,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Dubai",
          addressCountry: "AE",
        },
      },
      knowsLanguage: languages,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Dubai",
        addressCountry: "AE",
      },
      sameAs: [profile.linkedin, profile.github],
      alumniOf: [
        { "@type": "CollegeOrUniversity", name: "MIT World Peace University" },
        {
          "@type": "CollegeOrUniversity",
          name: "Tilak Maharashtra Vidyapeeth",
        },
      ],
      knowsAbout: [
        "Artificial Intelligence",
        "Generative AI",
        "Agentic AI",
        "Large Language Models",
        "Retrieval-Augmented Generation",
        "Enterprise Automation",
        "Intelligent Workflow Automation",
        "AI Solutions Engineering",
        "AI-Native Software Development",
        "System Integration",
        "AI Infrastructure Cost Optimization",
        "Forward Deployed Engineering",
        "Full-Stack Software Development",
        "Python",
        "FastAPI",
        "LangChain",
        "LangGraph",
        "Next.js",
        "React",
        "PostgreSQL",
        "Vector Databases",
        "Prompt Engineering",
        "AI-Assisted Software Development with Claude Code",
        "Data Analytics",
        "Business Intelligence",
        "SQL",
      ],
      // Only certificates listed on the site; the verify link where one exists.
      hasCredential: certifications.map((c) => ({
        "@type": "EducationalOccupationalCredential",
        name: c.name,
        credentialCategory: "certificate",
        recognizedBy: {
          "@type": "Organization",
          name: c.issuer.split(" · ")[0],
        },
        ...(c.link && { url: c.link }),
      })),
    },
  ],
};

/** A page about the person: the home page and the about page. */
export const profilePageSchema = (path: string, name: string) => ({
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${absolute(path)}#page`,
  url: absolute(path),
  name,
  isPartOf: { "@id": WEBSITE_ID },
  mainEntity: { "@id": PERSON_ID },
});

/** Breadcrumb trail from the home page, one `[name, path]` per step. */
export const breadcrumbSchema = (steps: [name: string, path: string][]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: steps.map(([name, path], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: absolute(path),
  })),
});
