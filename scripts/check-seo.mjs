// Checks the search-facing output: robots.txt, sitemap.xml, llms.txt,
// llms-full.txt, one canonical and one h1 per page, parseable JSON-LD, internal
// links, and text the site must never publish.
//
//   node scripts/check-seo.mjs                 build output in .next (npm postbuild)
//   node scripts/check-seo.mjs --live <url>    a deployed site, over HTTP
//
// After `next build` on Vercel the metadata routes (robots, sitemap, llms) are
// not always written as files, so a missing one is a warning there; the live
// run after each production deploy (.github/workflows/seo-check.yml) fetches
// them for real.
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const root = process.cwd();
const liveArg = process.argv.indexOf("--live");
const live =
  liveArg > -1 ? process.argv[liveArg + 1]?.replace(/\/$/, "") : null;
const site = readFileSync(join(root, "src/content/profile.ts"), "utf8").match(
  /siteUrl:\s*"([^"]+)"/,
)[1];
const TEXTS = ["robots.txt", "sitemap.xml", "llms.txt", "llms-full.txt"];

const errors = [];
const warnings = [];
const fail = (where, msg) => errors.push(`${where}: ${msg}`);

const walk = (dir) =>
  existsSync(dir)
    ? readdirSync(dir).flatMap((name) => {
        const p = join(dir, name);
        return statSync(p).isDirectory() ? walk(p) : [p];
      })
    : [];

const fetchText = async (path) => {
  const res = await fetch(`${live}${path}`, { redirect: "follow" });
  return {
    ok: res.ok,
    status: res.status,
    text: res.ok ? await res.text() : "",
  };
};

// --- Collect pages and text files from the build or the live site ---------

const pages = new Map();
const texts = new Map();

if (live) {
  for (const name of TEXTS) {
    const r = await fetchText(`/${name}`);
    if (r.ok) texts.set(name, r.text);
    else fail(name, `HTTP ${r.status}`);
  }
  const paths = [
    ...(texts.get("sitemap.xml") ?? "").matchAll(/<loc>([^<]+)<\/loc>/g),
  ].map((m) => m[1].slice(site.length) || "/");
  for (const path of paths) {
    const r = await fetchText(path);
    if (r.ok) pages.set(path, r.text);
    else fail(path, `HTTP ${r.status}`);
  }
} else {
  const out = join(root, ".next", "server", "app");
  for (const file of walk(out).filter((f) => f.endsWith(".html"))) {
    const rel = relative(out, file)
      .split(sep)
      .join("/")
      .replace(/\.html$/, "");
    if (rel.startsWith("_")) continue; // _not-found, _global-error
    pages.set(rel === "index" ? "/" : `/${rel}`, readFileSync(file, "utf8"));
  }
  const built = walk(join(root, ".next")).filter((f) => f.endsWith(".body"));
  for (const name of TEXTS) {
    const file = built.find((f) => f.endsWith(`${sep}${name}.body`));
    if (file) texts.set(name, readFileSync(file, "utf8"));
    else if (process.env.VERCEL)
      warnings.push(
        `${name}: not in the build output, checked live after deploy`,
      );
    else fail(name, "missing from the build");
  }
}

// --- What an internal link may point at ------------------------------------

const publicFiles = new Set(
  walk(join(root, "public")).map(
    (f) => `/${relative(join(root, "public"), f).split(sep).join("/")}`,
  ),
);
const routeFiles = new Set(
  readdirSync(join(root, "src/app"))
    .filter((f) => /\.(png|ico|txt|xml)$/.test(f))
    .map((f) => `/${f}`),
);
const redirects = new Set(
  [
    ...readFileSync(join(root, "next.config.ts"), "utf8").matchAll(
      /source:\s*"([^"]+)"/g,
    ),
  ].map((m) => m[1]),
);
const known = (path) =>
  pages.has(path) ||
  publicFiles.has(path) ||
  routeFiles.has(path) ||
  redirects.has(path) ||
  TEXTS.includes(path.slice(1));

// Pages a live run cannot enumerate from the sitemap (e.g. /resume) are fetched once.
const fetched = new Map();
const resolves = async (path) => {
  if (known(path)) return true;
  if (!live) return false;
  if (!fetched.has(path)) fetched.set(path, (await fetchText(path)).ok);
  return fetched.get(path);
};

// --- Never published anywhere (CLAUDE.md content rules) ---------------------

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

// --- robots.txt: crawlers allowed, sitemap advertised ----------------------

if (texts.has("robots.txt")) {
  const robots = texts.get("robots.txt");
  if (!/User-Agent: \*\s+Allow: \//i.test(robots))
    fail("robots.txt", "must allow / for all user agents");
  if (/^Disallow: \/\s*$/im.test(robots))
    fail("robots.txt", "blocks the whole site");
  if (!robots.includes(`Sitemap: ${site}/sitemap.xml`))
    fail("robots.txt", "sitemap line missing");
}

// --- sitemap.xml: real pages, no duplicates, every page listed --------------

let locs = [];
if (texts.has("sitemap.xml")) {
  locs = [...texts.get("sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>/g)].map(
    (m) => m[1],
  );
  const seen = new Set();
  for (const loc of locs) {
    if (!loc.startsWith(site)) fail("sitemap.xml", `foreign URL ${loc}`);
    const path = loc.slice(site.length) || "/";
    if (seen.has(path)) fail("sitemap.xml", `duplicate ${path}`);
    seen.add(path);
    if (!pages.has(path)) fail("sitemap.xml", `${path} is not a page`);
  }
  // /resume only frames the PDF CV, which is kept out of search on purpose.
  const UNLISTED = new Set(["/resume"]);
  for (const path of pages.keys())
    if (!seen.has(path) && !UNLISTED.has(path))
      fail("sitemap.xml", `${path} not listed`);
}

// --- Pages: canonical, h1, JSON-LD, links, forbidden text -------------------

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
      if (!JSON.parse(m[1])["@context"]) fail(path, "JSON-LD without @context");
    } catch {
      fail(path, "JSON-LD does not parse");
    }
  }
  const hrefs = new Set(
    [...html.matchAll(/href="(\/[^"#?]*)/g)].map((m) => m[1]),
  );
  for (const href of hrefs) {
    if (href.startsWith("/_next/")) continue;
    if (!(await resolves(href.replace(/\/$/, "") || "/")))
      fail(path, `broken internal link ${href}`);
  }
  scan(
    path,
    html.replace(/<script[\s\S]*?<\/script>/g, (s) =>
      s.includes("ld+json") ? s : "",
    ),
  );
}

// --- llms.txt files: titled, every site link resolves -----------------------

for (const name of ["llms.txt", "llms-full.txt"]) {
  if (!texts.has(name)) continue;
  const text = texts.get(name);
  if (!text.startsWith("# ")) fail(name, "must start with a '# ' title");
  for (const m of text.matchAll(
    new RegExp(`${site.replace(/\./g, "\\.")}(/[^\\s),]*)?`, "g"),
  )) {
    const path = m[1] || "/";
    if (!(await resolves(path))) fail(name, `link to missing page ${path}`);
  }
  scan(name, text);
}

// --- Report ----------------------------------------------------------------

for (const w of warnings) console.warn(`SEO check warning: ${w}`);
if (errors.length) {
  console.error(
    `SEO check failed (${errors.length}):\n- ${errors.join("\n- ")}`,
  );
  process.exit(1);
}
console.log(
  `SEO check passed${live ? ` (live ${live})` : ""}: ${pages.size} pages, ${locs.length} sitemap URLs, ${[...texts.keys()].join(", ")}.`,
);
