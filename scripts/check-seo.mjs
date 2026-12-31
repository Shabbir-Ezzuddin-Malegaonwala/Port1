// Runs after `next build` (npm "postbuild", so on every Vercel deploy too) and
// fails the build when search-facing output breaks: robots.txt, sitemap.xml,
// llms.txt, llms-full.txt, canonicals, h1s, JSON-LD, internal links, and text
// the site must never publish. Reads the static output in .next/server/app.
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const root = process.cwd();
const out = join(root, ".next", "server", "app");
const site = readFileSync(join(root, "src/content/profile.ts"), "utf8").match(
  /siteUrl:\s*"([^"]+)"/,
)[1];

const errors = [];
const fail = (where, msg) => errors.push(`${where}: ${msg}`);

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

// Route path for each prerendered page, e.g. work/nexadesk.html -> /work/nexadesk.
const pages = new Map();
for (const file of walk(out).filter((f) => f.endsWith(".html"))) {
  const rel = relative(out, file)
    .split(sep)
    .join("/")
    .replace(/\.html$/, "");
  if (rel.startsWith("_")) continue; // _not-found, _global-error
  pages.set(rel === "index" ? "/" : `/${rel}`, readFileSync(file, "utf8"));
}

const body = (name) => {
  const p = join(out, `${name}.body`);
  if (!existsSync(p)) return (fail(name, "missing from the build"), "");
  return readFileSync(p, "utf8");
};

// Anything a link may point at besides a page.
const publicFiles = new Set(
  walk(join(root, "public")).map(
    (f) => `/${relative(join(root, "public"), f).split(sep).join("/")}`,
  ),
);
const metadataRoutes = new Set(
  readdirSync(out)
    .filter((f) => f.endsWith(".body"))
    .map((f) => `/${f.replace(/\.body$/, "")}`),
);
const redirects = new Set(
  [
    ...readFileSync(join(root, "next.config.ts"), "utf8").matchAll(
      /source:\s*"([^"]+)"/g,
    ),
  ].map((m) => m[1]),
);
const resolves = (path) =>
  pages.has(path) ||
  publicFiles.has(path) ||
  metadataRoutes.has(path) ||
  redirects.has(path);

// robots.txt: crawlers allowed, sitemap advertised.
const robots = body("robots.txt");
if (!/User-Agent: \*\s+Allow: \//i.test(robots))
  fail("robots.txt", "must allow / for all user agents");
if (/^Disallow: \/\s*$/im.test(robots))
  fail("robots.txt", "blocks the whole site");
if (!robots.includes(`Sitemap: ${site}/sitemap.xml`))
  fail("robots.txt", "sitemap line missing");

// sitemap.xml: every URL is a real page, no duplicates, every page listed.
const locs = [...body("sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>/g)].map(
  (m) => m[1],
);
const seen = new Set();
for (const loc of locs) {
  if (!loc.startsWith(site)) fail("sitemap.xml", `foreign URL ${loc}`);
  const path = loc.slice(site.length) || "/";
  if (seen.has(path)) fail("sitemap.xml", `duplicate ${path}`);
  seen.add(path);
  if (!pages.has(path)) fail("sitemap.xml", `${path} is not a built page`);
}
// /resume only frames the PDF CV, which is kept out of search on purpose.
const UNLISTED = new Set(["/resume"]);
for (const path of pages.keys())
  if (!seen.has(path) && !UNLISTED.has(path))
    fail("sitemap.xml", `${path} not listed`);

// Never published anywhere (CLAUDE.md content rules).
const MONTH =
  "Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|June?|July?|Aug(?:ust)?|Sep(?:t(?:ember)?)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?";
const FORBIDDEN = [
  /CGPA/i,
  /\$57k/i,
  /49% → 92%/,
  // Employment ranges such as "Jan 2025 – Dec 2026" or "March 2024 to Present".
  new RegExp(
    `\\b(?:${MONTH}) 20\\d\\d\\s*(?:–|-|to)\\s*(?:(?:${MONTH}) 20\\d\\d|Present)`,
    "i",
  ),
];
const scan = (where, text) => {
  for (const re of FORBIDDEN)
    if (re.test(text)) fail(where, `contains forbidden text ${re}`);
};

// Pages: one canonical equal to the page URL, one h1, valid JSON-LD, links resolve.
for (const [path, html] of pages) {
  const canon = [...html.matchAll(/<link rel="canonical" href="([^"]+)"/g)].map(
    (m) => m[1],
  );
  const want = path === "/" ? site : `${site}${path}`;
  if (canon.length !== 1 || canon[0] !== want)
    fail(path, `canonical ${canon.join(", ") || "missing"}, want ${want}`);
  const h1 = (html.match(/<h1[\s>]/g) ?? []).length;
  if (h1 !== 1) fail(path, `${h1} h1 elements`);
  if (/<meta name="robots" content="[^"]*noindex/.test(html))
    fail(path, "noindex");
  for (const m of html.matchAll(
    /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,
  )) {
    try {
      const data = JSON.parse(m[1]);
      if (!data["@context"]) fail(path, "JSON-LD without @context");
    } catch {
      fail(path, "JSON-LD does not parse");
    }
  }
  for (const m of html.matchAll(/href="(\/[^"#?]*)/g)) {
    const href = m[1];
    if (href.startsWith("/_next/") || resolves(href.replace(/\/$/, "") || "/"))
      continue;
    fail(path, `broken internal link ${href}`);
  }
  scan(
    path,
    html.replace(/<script[\s\S]*?<\/script>/g, (s) =>
      s.includes("ld+json") ? s : "",
    ),
  );
}

// llms.txt files: present, titled, every site link resolves.
for (const name of ["llms.txt", "llms-full.txt"]) {
  const text = body(name);
  if (!text.startsWith("# ")) fail(name, "must start with a '# ' title");
  for (const m of text.matchAll(
    new RegExp(`${site.replace(/\./g, "\\.")}(/[^\\s),]*)?`, "g"),
  )) {
    const path = m[1] || "/";
    if (!resolves(path)) fail(name, `link to missing page ${path}`);
  }
  scan(name, text);
}

if (errors.length) {
  console.error(
    `SEO check failed (${errors.length}):\n- ${errors.join("\n- ")}`,
  );
  process.exit(1);
}
console.log(
  `SEO check passed: ${pages.size} pages, ${locs.length} sitemap URLs, robots.txt, llms.txt, llms-full.txt.`,
);
