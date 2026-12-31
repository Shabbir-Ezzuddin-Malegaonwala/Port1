import {
  certifications,
  education,
  experience,
  stackGroups,
} from "@/content/career";
import { expertise } from "@/content/expertise";
import { articles } from "@/content/insights";
import { profile } from "@/content/profile";
import { caseStudies } from "@/content/work";
import { clipDescription } from "@/lib/metadata";
import type { CaseStudy } from "@/lib/types";

/*
 * Plain-text maps of the site for AI assistants and answer engines (/llms.txt
 * and /llms-full.txt). Built from the same content as the pages so the facts
 * never drift. They make first-party facts easy to read; they guarantee nothing.
 */

const url = (path: string) => `${profile.siteUrl}${path}`;
const studyTitle = (c: CaseStudy) => c.metaTitle ?? c.title;
const studyLine = (c: CaseStudy) =>
  `- [${studyTitle(c)}](${url(`/work/${c.slug}`)}) (${c.status}): ${c.metaDescription ?? clipDescription(c.summary)}`;

function identity() {
  return [
    `# ${profile.fullName}`,
    "",
    `> ${profile.metaDescription}`,
    "",
    `${profile.fullName} (full name ${profile.alternateName[0]}) is an ${profile.role}, based in ${profile.location}.`,
    profile.available
      ? `Available immediately. ${profile.availabilityLine}.`
      : "",
    "",
    "## Contact and profiles",
    `- Contact: ${url("/contact")}`,
    `- GitHub: ${profile.github}`,
    `- LinkedIn: ${profile.linkedin}`,
    `- About: ${url("/about")}`,
    "",
  ];
}

function credentials() {
  return [
    "## Certifications",
    ...certifications.map(
      (c) => `- ${c.name} (${c.issuer})${c.link ? `, verify: ${c.link}` : ""}`,
    ),
    "",
    "## Education",
    ...education.map((e) => `- ${e.degree}, ${e.school}`),
    "",
  ];
}

/** Collapses runs of blank lines left by optional entries. */
const join = (lines: string[]) =>
  lines.filter((l, i) => l !== "" || lines[i - 1] !== "").join("\n");

export function llmsSummary() {
  return join([
    ...identity(),
    "## Summary",
    profile.bio[0],
    "",
    "## Experience",
    ...experience.map((e) => `- ${e.role}, ${e.company}: ${e.summary}`),
    "",
    "## Skills",
    ...stackGroups.map((g) => `- ${g.label}: ${g.items.join(", ")}`),
    "",
    ...credentials(),
    "## Expertise",
    ...expertise.map(
      (e) =>
        `- [${e.metaTitle}](${url(`/expertise/${e.slug}`)}): ${e.metaDescription}`,
    ),
    "",
    "## Case studies",
    ...caseStudies.map(studyLine),
    "",
    "## Articles",
    ...articles.map(
      (a) =>
        `- [${a.metaTitle}](${url(`/insights/${a.slug}`)}): ${a.metaDescription}`,
    ),
    "",
    `More detail: ${url("/llms-full.txt")}`,
    "",
  ]);
}

export function llmsFull() {
  const studies = caseStudies.flatMap((c) => [
    `### ${studyTitle(c)}`,
    `${url(`/work/${c.slug}`)} · ${c.category} · Status: ${c.status} · Role: ${c.role}`,
    "",
    c.summary,
    "",
    `Problem: ${c.problem}`,
    "",
    "What was built:",
    ...c.built.map((b) => `- ${b}`),
    ...(c.tech
      ? [
          "",
          "Technology:",
          ...c.tech.layers.map((l) => `- ${l.label}: ${l.nodes.join(", ")}`),
        ]
      : []),
    "",
    "Results:",
    ...c.results.map(
      (r) => `- ${r.value} ${r.label}${r.note ? ` (${r.note})` : ""}`,
    ),
    ...(c.links?.length
      ? ["", ...c.links.map((l) => `${l.label}: ${l.href}`)]
      : []),
    "",
  ]);

  const pages = expertise.flatMap((e) => [
    `### ${e.metaTitle}`,
    url(`/expertise/${e.slug}`),
    "",
    e.intro,
    "",
    ...e.explained,
    "",
    "Questions:",
    ...e.faq.flatMap((f) => [`- Q: ${f.q}`, `  A: ${f.a}`]),
    "",
    `Evidence: ${e.studies.map((s) => url(`/work/${s}`)).join(", ")}`,
    "",
  ]);

  const writing = articles.flatMap((a) => [
    `### ${a.title} ${a.accent}`,
    `${url(`/insights/${a.slug}`)} · Published ${a.published}`,
    "",
    a.summary,
    "",
    "Key takeaways:",
    ...a.takeaways.map((t) => `- ${t}`),
    "",
    `About the figures: ${a.evidence}`,
    "",
  ]);

  return join([
    ...identity(),
    "## Biography",
    ...profile.bio.flatMap((p) => [p, ""]),
    "## Experience",
    ...experience.flatMap((e) => [
      `### ${e.role}, ${e.company}`,
      e.summary,
      ...e.highlights.map((h) => `- ${h}`),
      "",
    ]),
    "## Skills",
    ...stackGroups.map((g) => `- ${g.label}: ${g.items.join(", ")}`),
    "",
    ...credentials(),
    "## Expertise",
    "",
    ...pages,
    "## Case studies",
    "",
    ...studies,
    "## Articles",
    "",
    ...writing,
  ]);
}

export const textResponse = (body: string) =>
  new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
