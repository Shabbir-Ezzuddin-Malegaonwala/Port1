import { capabilities, profile } from "@/content/profile";
import { featuredWork } from "@/content/work";
import type { StudioOptions } from "./createStudio";

/**
 * The facts the scene draws. Kept out of StudioCanvas so it loads in the same
 * deferred chunk as the scene, not in the initial bundle.
 */
export const stageContent: Pick<
  StudioOptions,
  "capabilities" | "projects" | "code" | "frames"
> = {
  capabilities: capabilities.map((c) => c.title),
  projects: featuredWork.map(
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
    profile.role,
    "AI Products",
    "Automation",
    ...profile.location.split(" | "),
  ],
  frames: [
    "/logos/mitwpu.png",
    "/logos/tmv.png",
    "/logos/google.png",
    "/logos/ibm.png",
    "/logos/itvedant.png",
  ],
};
