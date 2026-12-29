// Tells Bing (and other IndexNow engines) which pages changed, straight after a production deploy.
// usage: node scripts/indexnow.mjs [--all] [--days N] [--dry-run]
// Without --all it submits only pages whose sitemap lastmod is within the last N days (default 3).
import { pathToFileURL } from "node:url";

export const SITE = "https://semcorp.vercel.app";
export const KEY = "afb5f098e41f1b716fc236b8471a0b7b";

/** Page URLs from a sitemap, with their lastmod date; image entries are skipped. */
export function parseSitemap(xml) {
  return [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, block]) => ({
    loc: block.match(/<loc>([^<]+)<\/loc>/)[1].trim(),
    lastmod: block.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1].trim(),
  }));
}

/** URLs to submit: all of them, or those changed within `days` of `now`. */
export function pickUrls(
  entries,
  { all = false, days = 3, now = new Date() } = {},
) {
  const cutoff = now.getTime() - days * 86_400_000;
  return entries
    .filter((e) => e.loc.startsWith(SITE))
    .filter((e) => all || (e.lastmod && Date.parse(e.lastmod) >= cutoff))
    .map((e) => e.loc);
}

export function payload(urlList) {
  return {
    host: new URL(SITE).host,
    key: KEY,
    keyLocation: `${SITE}/${KEY}.txt`,
    urlList,
  };
}

async function main(argv) {
  const all = argv.includes("--all");
  const dry = argv.includes("--dry-run");
  const daysArg = argv.indexOf("--days");
  const days = daysArg >= 0 ? Number(argv[daysArg + 1]) : 3;

  const res = await fetch(`${SITE}/sitemap.xml`);
  if (!res.ok) throw new Error(`sitemap returned ${res.status}`);
  const urls = pickUrls(parseSitemap(await res.text()), { all, days });
  if (urls.length === 0)
    return console.log("IndexNow: no recently changed pages to submit.");

  console.log(`IndexNow: ${urls.length} URL(s)\n${urls.join("\n")}`);
  if (dry) return;

  const r = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload(urls)),
  });
  console.log(`IndexNow responded ${r.status} ${r.statusText}`);
  // 200 accepted, 202 accepted while the key is being verified.
  if (r.status !== 200 && r.status !== 202) process.exit(1);
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  main(process.argv.slice(2)).catch((e) => {
    console.error(e.message);
    process.exit(1);
  });
}
