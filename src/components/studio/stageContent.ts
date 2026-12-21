import { certifications, education, languages } from "@/content/career";
import { capabilities, profile } from "@/content/profile";
import { caseStudies, featuredWork } from "@/content/work";
import { scriptSymbol } from "@/lib/scripts";
import type { StudioOptions } from "./createStudio";

const logosOf = (entries: { logo?: string }[]) =>
  entries.flatMap(({ logo }) => logo ?? []);

/**
 * The facts the scene draws. Kept out of StudioCanvas so it loads in the same
 * deferred chunk as the scene, not in the initial bundle.
 */
export const stageContent: Pick<
  StudioOptions,
  "capabilities" | "projects" | "code" | "schools" | "certificates" | "scripts"
> = {
  capabilities: capabilities.map((c) => c.title),
  // The home page's run first, by position; case study pages look up their slug.
  projects: [...new Set([...featuredWork, ...caseStudies])].map(
    ({ slug, title, architecture, results, screenshot }) => ({
      slug,
      title,
      layers: architecture.layers,
      results,
      screenshot: screenshot?.src,
    }),
  ),
  code: [
    profile.fullName,
    "AI Engineer",
    "Forward Deployed Engineer",
    "Agentic AI",
    "Enterprise Automation",
    "Dubai, UAE",
  ],
  schools: logosOf(education),
  certificates: logosOf(certifications),
  scripts: languages.map(scriptSymbol),
};
