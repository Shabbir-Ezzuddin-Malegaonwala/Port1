import type { MetadataRoute } from "next";
import { expertise } from "@/content/expertise";
import { articles } from "@/content/insights";
import { caseStudies } from "@/content/work";
import { profile } from "@/content/profile";
import { resolveImage } from "@/lib/assets";

/** When each page's content last really changed. Update with the content. */
const UPDATED: Record<string, string> = {
  "": "2026-12-29",
  "/work": "2026-12-29",
  "/about": "2026-12-29",
  "/contact": "2026-12-26",
  "/insights": "2026-12-29",
};
/** Case studies without their own `updated` date last changed here. */
const STUDIES_UPDATED = "2026-12-19";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = Object.entries(UPDATED).map(([path, date]) => ({
    url: `${profile.siteUrl}${path}`,
    lastModified: date,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.8,
    // The portrait, so image search ties the face to the name.
    ...((path === "" || path === "/about") && {
      images: [`${profile.siteUrl}${resolveImage("about-portrait").src}`],
    }),
  }));

  const studyRoutes = caseStudies.map((c) => ({
    url: `${profile.siteUrl}/work/${c.slug}`,
    lastModified: c.updated ?? STUDIES_UPDATED,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const expertiseRoutes = expertise.map((e) => ({
    url: `${profile.siteUrl}/expertise/${e.slug}`,
    lastModified: e.updated,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const articleRoutes = articles.map((a) => ({
    url: `${profile.siteUrl}/insights/${a.slug}`,
    lastModified: a.updated,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [
    ...staticRoutes,
    ...expertiseRoutes,
    ...articleRoutes,
    ...studyRoutes,
  ];
}
