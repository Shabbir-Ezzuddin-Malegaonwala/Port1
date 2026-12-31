/**
 * Builds the public CV, public/resume.pdf, from the site's own content
 * (src/content), so the CV never says more than the portfolio can show.
 *
 * Public by design: no employment dates or durations, no years of experience,
 * no CGPA, no street address. Official records and application-specific CVs
 * live elsewhere and are not touched by this script.
 *
 * Regenerate: npm run build:cv (uses the playwright-core dev dependency and a
 * Chromium installed for Playwright).
 */
import { writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";
import { certifications, education, experience, languages, stackGroups } from "../../src/content/career";
import { expertise } from "../../src/content/expertise";
import { profile } from "../../src/content/profile";
import { caseStudies } from "../../src/content/work";

const root = process.cwd();
const OUT = join(root, "public", "resume.pdf");

/** Projects shown, with the technologies to name: each must appear in that study's own content. */
const PROJECTS: [slug: string, tech: string[]][] = [
  ["workflow-builder-assistant", ["Conversational AI", "No-code automation", "Guardrailed generation"]],
  ["rfq-purchase-order-automation", ["Microsoft 365 email", "Microsoft Graph webhooks", "LLM agent steps", "PostgreSQL"]],
  ["nexadesk", ["Next.js", "FastAPI", "LangChain", "Llama 3.3 70B on Groq", "PostgreSQL"]],
  ["buddyai-platform", ["React", "Express", "Agent · LangGraph", "Qdrant retrieval", "MongoDB", "Docker per service"]],
  ["stockpilot", ["Next.js", "Elysia on Bun", "FastAPI", "LangChain", "PostgreSQL"]],
  ["llm-cost-optimisation", ["AI cost engineering", "Model strategy", "Production analytics"]],
  ["dubai-operations-platform", ["React", "TanStack Start", "Elysia on Bun", "PostgreSQL", "Docker"]],
  ["b2b-lead-intelligence", ["Python", "pandas", "Playwright"]],
];

/** Experience highlights to keep, by position in career.ts (strongest first). */
const HIGHLIGHTS = [0, 1, 2, 3, 5, 6];

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const link = (href: string, text = href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")) =>
  `<a href="${esc(href)}">${esc(text)}</a>`;

function projectRows() {
  return PROJECTS.map(([slug, tech]) => {
    const c = caseStudies.find((s) => s.slug === slug);
    if (!c) throw new Error(`Unknown case study ${slug}`);
    const evidence = JSON.stringify([c.stack, c.architecture, c.tech ?? null]);
    for (const t of tech)
      if (!evidence.includes(t)) throw new Error(`${slug}: "${t}" is not in the case study`);
    const url = `${profile.siteUrl}/work/${slug}`;
    return `<div class="project">
      <div class="row"><strong>${esc(c.metaTitle ?? c.title)}</strong><span class="status">${esc(c.status)}</span></div>
      <p>${esc(c.metaDescription ?? c.summary)}</p>
      <p class="meta">${esc(tech.map((t) => t.replace("Agent · ", "")).join(" · "))} · ${link(url)}</p>
    </div>`;
  }).join("\n");
}

function html() {
  const job = experience[0];
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<title>${esc(profile.fullName)} · CV</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;700&display=swap" rel="stylesheet">
<style>
  @page { size: A4; margin: 13mm 14mm; }
  * { box-sizing: border-box; }
  body { margin: 0; font-family: Manrope, "Segoe UI", Arial, sans-serif; font-size: 9.3pt; line-height: 1.42; color: #16171c; }
  a { color: #16171c; text-decoration: none; border-bottom: 0.6pt solid #9a7432; }
  h1 { font-size: 22pt; letter-spacing: -0.02em; margin: 0; font-weight: 700; }
  .role { color: #9a7432; font-weight: 700; font-size: 11pt; margin: 2pt 0 4pt; }
  .line { margin: 1pt 0; color: #33343a; }
  h2 { font-size: 8.6pt; text-transform: uppercase; letter-spacing: 0.16em; color: #9a7432; margin: 11pt 0 4pt; padding-bottom: 2pt; border-bottom: 0.6pt solid #e2d6bf; }
  p { margin: 2pt 0; }
  ul { margin: 2pt 0 0; padding-left: 12pt; }
  li { margin: 1.5pt 0; }
  .row { display: flex; justify-content: space-between; gap: 10pt; align-items: baseline; }
  .status { color: #6b5122; font-size: 8.4pt; white-space: nowrap; }
  .project { margin: 0 0 5pt; break-inside: avoid; }
  .meta { color: #4a4b52; font-size: 8.5pt; }
  .chips { margin: 2pt 0; }
  .two { display: grid; grid-template-columns: 1fr 1fr; gap: 0 16pt; }
  .small { font-size: 8.5pt; color: #4a4b52; }
</style></head>
<body>
  <header>
    <h1>${esc(profile.fullName)}</h1>
    <p class="role">${esc(profile.role)}</p>
    <p class="line">${esc(profile.location)} · Available immediately · Open to roles in Dubai or remote</p>
    <p class="line">${link(`mailto:${profile.email}`, profile.email)} · ${link(profile.phoneHref, profile.phone)} · Portfolio: ${link(profile.siteUrl)}</p>
    <p class="line">GitHub: ${link(profile.github)} · LinkedIn: ${link(profile.linkedin)}</p>
  </header>

  <h2>Summary</h2>
  <p>${esc(profile.metaDescription)} I build AI products and automation that remove repetitive work, and my focus is making models answer correctly, cheaply and consistently at scale: agentic AI, LLM applications, RAG and enterprise automation, delivered end to end in Python and TypeScript.</p>

  <h2>Core expertise</h2>
  <p class="chips">${esc(expertise.map((e) => e.label).join(" · "))}</p>

  <h2>Experience</h2>
  <div class="row"><strong>${esc(job.role)}, ${esc(job.company)}</strong><span class="status">${esc(job.location)}</span></div>
  <p>${esc(job.summary)}</p>
  <ul>${HIGHLIGHTS.map((i) => `<li>${esc(job.highlights[i])}</li>`).join("")}</ul>

  <h2>Selected projects</h2>
  ${projectRows()}

  <h2>Skills</h2>
  ${stackGroups.map((g) => `<p><strong>${esc(g.label)}:</strong> ${esc(g.items.join(", "))}</p>`).join("\n")}

  <div class="two">
    <div>
      <h2>Certifications</h2>
      ${certifications.map((c) => `<p><strong>${esc(c.name)}</strong><br><span class="small">${esc(c.issuer)}${c.link ? ` · ${link(c.link, "verify")}` : ""}</span></p>`).join("\n")}
    </div>
    <div>
      <h2>Education</h2>
      ${education.map((e) => `<p><strong>${esc(e.degree)}</strong><br><span class="small">${esc(e.school)}</span></p>`).join("\n")}
      <h2>Languages</h2>
      <p>${esc(languages.join(", "))}</p>
    </div>
  </div>
</body></html>`;
}

const page = html();
const htmlArg = process.argv.indexOf("--html");
if (htmlArg > -1) writeFileSync(process.argv[htmlArg + 1], page);

const req = createRequire(join(process.env.PLAYWRIGHT_CORE_DIR ?? root, "noop.js"));
const { chromium } = req("playwright-core");
const browser = await chromium.launch();
const tab = await browser.newPage();
await tab.setContent(page, { waitUntil: "networkidle" });
await tab.pdf({ path: OUT, format: "A4", printBackground: true, preferCSSPageSize: true });
await browser.close();
console.log(`Wrote ${OUT}`);
