// Run: npm run test:indexnow
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { KEY, SITE, parseSitemap, payload, pickUrls } from "./indexnow.mjs";

const XML = `<urlset>
<url><loc>${SITE}</loc><lastmod>2026-12-29</lastmod><image:image><image:loc>${SITE}/a.webp</image:loc></image:image></url>
<url><loc>${SITE}/work</loc><lastmod>2026-12-24</lastmod></url>
<url><loc>${SITE}/about</loc></url>
<url><loc>https://elsewhere.example/x</loc><lastmod>2026-12-29</lastmod></url>
</urlset>`;
const NOW = new Date("2026-12-29T12:00:00Z");

test("parses page URLs and lastmod, ignoring image locations", () => {
  const entries = parseSitemap(XML);
  assert.equal(entries.length, 4);
  assert.deepEqual(entries[0], { loc: SITE, lastmod: "2026-12-29" });
  assert.equal(entries[2].lastmod, undefined);
});

test("submits only pages changed within the window", () => {
  assert.deepEqual(pickUrls(parseSitemap(XML), { days: 3, now: NOW }), [SITE]);
  assert.deepEqual(pickUrls(parseSitemap(XML), { days: 6, now: NOW }), [
    SITE,
    `${SITE}/work`,
  ]);
});

test("--all submits every own-site page, including ones without lastmod", () => {
  assert.deepEqual(pickUrls(parseSitemap(XML), { all: true, now: NOW }), [
    SITE,
    `${SITE}/work`,
    `${SITE}/about`,
  ]);
});

test("an empty sitemap submits nothing", () => {
  assert.deepEqual(
    pickUrls(parseSitemap("<urlset></urlset>"), { all: true }),
    [],
  );
});

test("payload points at a key file that holds the key", () => {
  const p = payload([SITE]);
  assert.equal(p.host, "semcorp.vercel.app");
  assert.equal(p.keyLocation, `${SITE}/${KEY}.txt`);
  assert.equal(readFileSync(`public/${KEY}.txt`, "utf8").trim(), KEY);
});
