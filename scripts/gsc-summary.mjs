// Summarises one Google Search Console Performance export (the unzipped CSVs)
// as markdown, ending with a row ready for the weekly table in docs/seo/dashboard.md.
//
//   node scripts/gsc-summary.mjs docs/seo/gsc/2027-01-07
//
// No dependencies. Fields the export cannot know are printed as "fill".
import { existsSync, readFileSync, statSync } from "node:fs";
import { basename, join } from "node:path";

const BRANDED = /shabbir|ezzuddin|malegaonwala/i;
const RECRUITER =
  /\b(hire|hiring|engineer|developer|consultant|specialist|cv|resume|portfolio|jobs?|dubai|uae|remote)\b/i;

/** RFC 4180 CSV: quoted fields, escaped quotes, commas and newlines inside quotes. */
export function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let quoted = false;
  const src = text.replace(/^﻿/, "");
  for (let i = 0; i < src.length; i++) {
    const c = src[i];
    if (quoted) {
      if (c === '"' && src[i + 1] === '"') {
        field += '"';
        i++;
      } else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") {
      row.push(field);
      field = "";
    }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && src[i + 1] === "\n") i++;
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else field += c;
  }
  if (field !== "" || row.length) {
    row.push(field);
    rows.push(row);
  }
  return rows.filter((r) => r.some((f) => f.trim() !== ""));
}

/** "1,234" -> 1234, "3.2%" -> 3.2, "" -> 0. */
export const num = (s) => Number(String(s ?? "").replace(/[,%\s]/g, "")) || 0;

/** Rows as objects keyed by a normalised header: key, clicks, impressions, ctr, position. */
function readTable(dir, file) {
  const path = join(dir, file);
  if (!existsSync(path)) return null;
  const [header = [], ...body] = parseCsv(readFileSync(path, "utf8"));
  const col = (re) => header.findIndex((h) => re.test(h.trim()));
  const key = 0; // "Top queries", "Top pages", "Country": always the first column
  const at = {
    clicks: col(/^clicks$/i),
    impressions: col(/^impressions$/i),
    ctr: col(/^ctr$/i),
    position: col(/^position$/i),
  };
  return body.map((r) => ({
    key: r[key] ?? "",
    clicks: num(r[at.clicks]),
    impressions: num(r[at.impressions]),
    ctr: num(r[at.ctr]),
    position: num(r[at.position]),
  }));
}

const sum = (rows, k) => rows.reduce((t, r) => t + r[k], 0);
const pct = (clicks, impressions) =>
  impressions ? `${((clicks / impressions) * 100).toFixed(1)}%` : "0.0%";
/** Impression-weighted average position. */
const avgPosition = (rows) => {
  const imp = sum(rows, "impressions");
  return imp
    ? (rows.reduce((t, r) => t + r.position * r.impressions, 0) / imp).toFixed(1)
    : "n/a";
};

export function summarise(dir) {
  if (!existsSync(dir) || !statSync(dir).isDirectory())
    throw new Error(`Export folder not found: ${dir}`);
  const queries = readTable(dir, "Queries.csv");
  if (!queries) throw new Error(`Queries.csv not found in ${dir}`);
  const pages = readTable(dir, "Pages.csv") ?? [];
  const countries = readTable(dir, "Countries.csv");

  const branded = queries.filter((q) => BRANDED.test(q.key));
  const unbranded = queries.filter((q) => !BRANDED.test(q.key));
  const recruiter = queries
    .filter((q) => RECRUITER.test(q.key))
    .sort((a, b) => b.impressions - a.impressions);
  const uae = countries
    ? countries.find((c) => /^united arab emirates$/i.test(c.key.trim()))
    : null;
  const uaeText = !countries ? "unknown" : uae ? String(uae.impressions) : "0";

  const clicks = sum(queries, "clicks");
  const impressions = sum(queries, "impressions");
  const bImp = sum(branded, "impressions");
  const uImp = sum(unbranded, "impressions");

  const out = [];
  out.push(`# Search Console summary: ${basename(dir)}`, "");
  out.push(
    "Totals are summed over the exported query rows; Search Console hides rare queries,",
    "so they can be lower than the totals shown in the Search Console chart.",
    "",
  );
  out.push("| Measure | Value |", "| --- | --- |");
  out.push(`| Query rows | ${queries.length} |`);
  out.push(`| Impressions | ${impressions} |`);
  out.push(`| Clicks | ${clicks} |`);
  out.push(`| CTR | ${pct(clicks, impressions)} |`);
  out.push(`| Average position (impression-weighted) | ${avgPosition(queries)} |`);
  out.push(
    `| Branded impressions / clicks | ${bImp} / ${sum(branded, "clicks")} |`,
  );
  out.push(
    `| Non-branded impressions / clicks | ${uImp} / ${sum(unbranded, "clicks")} |`,
  );
  out.push(`| UAE impressions | ${uaeText} |`, "");

  out.push("## Recruiter-intent queries (top 15 by impressions)", "");
  if (recruiter.length) {
    out.push("| Query | Impressions | Clicks | Position |", "| --- | --- | --- | --- |");
    for (const q of recruiter.slice(0, 15))
      out.push(`| ${q.key} | ${q.impressions} | ${q.clicks} | ${q.position} |`);
  } else out.push("None this week.");
  out.push("");

  out.push("## Top pages (top 10 by impressions)", "");
  if (pages.length) {
    out.push("| Page | Impressions | Clicks | Position |", "| --- | --- | --- | --- |");
    for (const p of [...pages].sort((a, b) => b.impressions - a.impressions).slice(0, 10))
      out.push(`| ${p.key} | ${p.impressions} | ${p.clicks} | ${p.position} |`);
  } else out.push("No page rows (Pages.csv missing or empty).");
  out.push("");

  // Same column order as the weekly table in docs/seo/dashboard.md.
  const row = [
    basename(dir),
    `${bImp} / ${uImp}`,
    clicks,
    pct(clicks, impressions),
    avgPosition(queries),
    uaeText,
    "fill",
    recruiter.length,
    "fill",
    "fill",
    "fill",
  ];
  out.push("## Row for dashboard.md", "", `| ${row.join(" | ")} |`, "");
  return out.join("\n");
}

// Run as a command (not when imported by the tests).
if (process.argv[1]?.endsWith("gsc-summary.mjs")) {
  const dir = process.argv[2];
  if (!dir) {
    console.error("Usage: node scripts/gsc-summary.mjs <export-folder>");
    process.exit(2);
  }
  try {
    console.log(summarise(dir));
  } catch (e) {
    console.error(e.message);
    process.exit(1);
  }
}
