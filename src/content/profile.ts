import type { Capability, Metric } from "@/lib/types";

export const profile = {
  /** Public professional name, used everywhere on the site. */
  fullName: "Shabbir Ezzuddin",
  /** Full legal name first, then the spellings people search for. */
  alternateName: [
    "Shabbir Ezzuddin Malegaonwala",
    "Shabbir Malegaonwala",
    "Shabbir Malegaon",
  ],
  /**
   * Google Search Console "HTML tag" value: only the content="…" part.
   * Empty means no tag is rendered.
   */
  googleSiteVerification: "",
  /** Studio portrait, used in structured data. */
  photo: "/shabbir-ezzuddin.jpg",
  /** Home page and site-wide search description, under 160 characters. */
  metaDescription:
    "Shabbir Ezzuddin is an AI Engineer and Forward Deployed Engineer in Dubai, UAE, delivering agentic AI, generative AI, AI automation and enterprise software.",
  firstName: "Shabbir",
  initials: "SEM",
  role: "AI Engineer & Forward Deployed Engineer",
  roleLong: "AI Engineer · Generative AI · Agentic AI · Enterprise Automation",
  location: "Dubai, United Arab Emirates",
  timezone: "Asia/Dubai",
  available: true,
  availabilityLine:
    "Open to full-time AI Engineer roles in Dubai or remote, and new projects and consulting work",

  pitch:
    "From AI agents and enterprise automation to full-stack applications — transforming business requirements into practical technology solutions.",

  /** Used for meta description and the about intro. Humanised, first person, no em-dashes. */
  bio: [
    "I build AI products and automation that remove repetitive work and give people their time back. My path ran through a Bachelor's in Computer Applications, a completed Master of Computer Applications (MCA) at MIT World Peace University, and into AI and automation as a discipline.",
    "I learned by owning the full data lifecycle: scraping, cleaning, feature engineering, modelling, and turning the results into decisions for people who do not read code. That set my standard. A model in a notebook is a starting point; a system in production is the deliverable.",
    "At Rubikon Labs I worked as a Generative AI Engineer, building on an enterprise agentic AI platform with Claude at the core. My focus is making models answer correctly, cheaply and consistently at scale. Getting an agent to respond once is a demo; keeping it reliable, fast and cost-efficient under real demand is the engineering I own.",
    "I also build independent products on the same mission: AI agents, automation and software that take repetitive work off people's desks. One touch or one voice, and the result simply appears.",
  ],

  email: "shabbirmalegaon786@gmail.com",
  /** Dubai mobile: shown as written, dialled and messaged without spaces. */
  phone: "+971 58 917 7873",
  phoneHref: "tel:+971589177873",
  whatsapp:
    "https://wa.me/971589177873?text=Hi%20Shabbir%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20talk.",
  github: "https://github.com/Shabbir-Ezzuddin-Malegaonwala",
  linkedin: "https://www.linkedin.com/in/shabbir-malegaonwala-950546267/",
  resume: "/resume.pdf",
  ctaHref:
    "mailto:shabbirmalegaon786@gmail.com?subject=New%20project&body=Hi%20Shabbir%2C%0A%0AHere%20is%20what%20I%20need%3A%0A%0A",
  ctaLabel: "Start a project",
  siteUrl: "https://semcorp.vercel.app",
  /** Alternate site name for search results; the preferred one is fullName. */
  siteBrand: "SEMcorp",
} as const;

/** Section 02: numbers before claims. */
/**
 * Outcome and judgment metrics, deliberately not activity counts. Lines of
 * code, raw record counts and bare test-pass numbers read as effort, not
 * impact, so none of those lead here even though they are all true and
 * cited in detail inside the relevant case studies.
 */
export const proofMetrics: Metric[] = [
  {
    value: "67%",
    label: "Projected cut in AI operating cost",
    note: "modelled on live production traffic",
    description:
      "An enterprise AI platform's model and token spend, traced to the exact prompt and call path creating it, then re-engineered on paper and in benchmarks: remove the calls adding no value to the user and match the right model to each job.",
  },
  {
    value: "Zero",
    label: "Users disrupted by a platform-wide AI upgrade",
    note: "four experiences, one seamless switch",
    description:
      "Four live AI products were each running their own real-time delivery system. All four were moved onto one shared, more reliable pipeline underneath them, and not a single user noticed the switch.",
  },
  {
    value: "6 → 1",
    label: "Marketplaces unified into one intelligence engine",
    note: "every recommendation explained",
    description:
      "Six real-estate marketplaces, each with their own inconsistent listings, merged into one clean market view, so every price recommendation traces straight back to the real listings behind it.",
  },
  {
    value: "100+",
    label: "Agentic AI engineering playbooks",
    note: "built once, reused on every build",
    description:
      "A reusable library covering the hard parts of an AI platform — agent orchestration, cost control, security, data — each piece ready to drop into a new build without starting over.",
  },
];

export const capabilities: Capability[] = [
  {
    index: "01",
    title: "AI automation",
    body: "Your team stops doing the repetitive work, and the business keeps moving.",
    points: [
      "AI agents that handle support, sales and back-office work",
      "Plain-English workflow automation with 10+ building blocks",
      "Invoice, document and voice capture that fills the system for you",
      "Operations that run around the clock without adding headcount",
    ],
  },
  {
    index: "02",
    title: "AI products",
    body: "From a blank page to a live product people rely on every day.",
    points: [
      "Multi-tenant SaaS with enterprise-grade isolation",
      "Role-based platforms built around how teams work",
      "Real-time AI experiences that feel instant",
      "Dashboards and reports decision-makers open every morning",
    ],
  },
  {
    index: "03",
    title: "Intelligence and data",
    body: "Messy data becomes a decision you can defend.",
    points: [
      "Market and competitor intelligence from scattered sources",
      "Valuation, pricing and forecasting models with explainable outputs",
      "Document, voice and image data turned into structured records",
      "Power BI and Tableau dashboards that put the evidence behind every number in front of decision-makers",
      "Built to run on AWS, GCP or Azure, containerised with Docker",
    ],
  },
];
