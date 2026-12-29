export type Metric = {
  value: string;
  label: string;
  note?: string;
  description?: string;
};

export type ArchitectureLayer = {
  label: string;
  nodes: string[];
};

/** Where a project sits in the Work page library. */
export type ProjectCategory =
  | "Artificial Intelligence & Agentic AI"
  | "Enterprise Automation"
  | "SaaS & Product Development"
  | "Full-Stack Applications"
  | "Data Analytics & Machine Learning"
  | "Software Engineering & Database Systems";

export type CaseStudy = {
  slug: string;
  category: ProjectCategory;
  /** Search title and description, when the display copy is too long. */
  metaTitle?: string;
  metaDescription?: string;
  /** Last real content change, YYYY-MM-DD, for the sitemap. */
  updated?: string;
  index: string;
  title: string;
  kicker: string;
  summary: string;
  year: string;
  role: string;
  /** Shown verbatim on the card and the case page. */
  status: string;
  featured: boolean;
  /** Bento span on the home grid. */
  span: "wide" | "narrow" | "half";
  stack: string[];
  context: string;
  problem: string;
  built: string[];
  architecture: {
    caption: string;
    layers: ArchitectureLayer[];
  };
  /** What he personally did. Verified facts only: leave it out when unsure. */
  contribution?: string[];
  /** The real technology underneath, layer by layer, from the project's own code. */
  tech?: {
    caption: string;
    layers: ArchitectureLayer[];
  };
  decisions: { title: string; body: string }[];
  /** More real captures of the product, 1600x1000 each. Never mock-ups. */
  gallery?: { src: string; alt: string; caption: string }[];
  results: Metric[];
  links?: { label: string; href: string }[];
  /**
   * A real capture of the product: public/projects/<slug>.webp, 1600x1000. It
   * replaces the stock cover and the drawn illustration on the wall screen.
   */
  screenshot?: { src: string; alt: string };
};

export type SideProject = {
  name: string;
  category: ProjectCategory;
  blurb: string;
  stack: string;
  href?: string;
};

export type ExperienceEntry = {
  company: string;
  href?: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
};

export type StackGroup = {
  label: string;
  items: string[];
};

export type Certification = {
  name: string;
  issuer: string;
  link?: string;
  logo?: string;
};

export type Education = {
  degree: string;
  school: string;
  href: string;
  period: string;
  detail: string;
  logo?: string;
};

export type Capability = {
  index: string;
  title: string;
  body: string;
  points: string[];
};

/** A discipline page under /expertise, backed by the case studies it names. */
export type Expertise = {
  slug: string;
  /** Short name for links and breadcrumbs. */
  label: string;
  metaTitle: string;
  metaDescription: string;
  /** Last real content change, YYYY-MM-DD, for the sitemap. */
  updated: string;
  /** H1, then its one gold serif phrase. */
  title: string;
  accent: string;
  intro: string;
  explained: string[];
  approach: { title: string; body: string }[];
  applications: string[];
  /** Case study slugs, strongest evidence first. */
  studies: string[];
  /** Real questions recruiters and clients ask, answered from the work. */
  faq: { q: string; a: string }[];
};

/** A technical article under /insights, grounded in the case studies it names. */
export type Article = {
  slug: string;
  /** H1, then its one gold serif phrase. */
  title: string;
  accent: string;
  metaTitle: string;
  metaDescription: string;
  /** YYYY-MM-DD. */
  published: string;
  updated: string;
  readingMinutes: number;
  /** Case study slug whose cover illustrates the article. */
  cover: string;
  /** The standfirst under the H1. */
  summary: string;
  takeaways: string[];
  sections: { heading: string; body: string[]; points?: string[] }[];
  /** Says plainly which figures are measured and which are projected. */
  evidence: string;
  /** Case study slugs, strongest evidence first. */
  studies: string[];
  /** Expertise slugs this article supports. */
  expertise: string[];
  faq: { q: string; a: string }[];
};
