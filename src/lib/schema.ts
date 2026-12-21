import { profile } from "@/content/profile";

/** Stable ids, so every page's JSON-LD points at the same person and site. */
export const PERSON_ID = `${profile.siteUrl}/#person`;
export const WEBSITE_ID = `${profile.siteUrl}/#website`;

const absolute = (path: string) => `${profile.siteUrl}${path}`;

/** Site-wide graph: the site and the person it belongs to. */
export const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: profile.siteUrl,
      name: profile.fullName,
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
      image: absolute(profile.photo),
      jobTitle: profile.role,
      description: profile.metaDescription,
      email: `mailto:${profile.email}`,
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
        "Forward Deployed Engineering",
        "Full-Stack Software Development",
      ],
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
