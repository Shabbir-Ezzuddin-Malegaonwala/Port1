// node --test scripts/gsc-summary.test.mjs
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { num, parseCsv, summarise } from "./gsc-summary.mjs";

const script = join(import.meta.dirname, "gsc-summary.mjs");

function exportDir(files) {
  const dir = mkdtempSync(join(tmpdir(), "gsc-"));
  for (const [name, text] of Object.entries(files)) writeFileSync(join(dir, name), text);
  return dir;
}

const FULL = {
  "Queries.csv": [
    "﻿Top queries,Clicks,Impressions,CTR,Position",
    "shabbir ezzuddin,10,100,10%,1.5",
    'ai engineer dubai,2,"1,200",0.17%,18.0',
    '"hire agentic ai developer, remote",1,300,0.33%,25.0',
    "what is rag,0,400,0%,40.0",
    "Shabbir Malegaonwala,3,50,6%,2.0",
  ].join("\r\n"),
  "Pages.csv": [
    "Top pages,Clicks,Impressions,CTR,Position",
    "https://semcorp.vercel.app/,13,150,8.7%,1.6",
    "https://semcorp.vercel.app/expertise/agentic-ai-engineering,2,1500,0.13%,20.0",
  ].join("\n"),
  "Countries.csv": [
    "Country,Clicks,Impressions,CTR,Position",
    "United Arab Emirates,12,900,1.3%,9.0",
    "India,4,1150,0.35%,22.0",
  ].join("\n"),
};

test("parses Google numbers: commas, percent, empty", () => {
  assert.equal(num("1,200"), 1200);
  assert.equal(num("3.2%"), 3.2);
  assert.equal(num(""), 0);
  assert.equal(num(undefined), 0);
});

test("CSV parser keeps commas and escaped quotes inside quoted fields", () => {
  const rows = parseCsv('a,b\n"x, y","say ""hi"""\n');
  assert.deepEqual(rows, [["a", "b"], ["x, y", 'say "hi"']]);
});

test("happy path: totals over all query rows", () => {
  const out = summarise(exportDir(FULL));
  assert.match(out, /\| Impressions \| 2050 \|/);
  assert.match(out, /\| Clicks \| 16 \|/);
  assert.match(out, /\| CTR \| 0\.8% \|/);
});

test("branded vs non-branded split is case-insensitive", () => {
  const out = summarise(exportDir(FULL));
  assert.match(out, /Branded impressions \/ clicks \| 150 \/ 13 \|/);
  assert.match(out, /Non-branded impressions \/ clicks \| 1900 \/ 3 \|/);
});

test("recruiter-intent queries include quoted-comma queries, exclude informational ones", () => {
  const out = summarise(exportDir(FULL));
  assert.match(out, /\| hire agentic ai developer, remote \| 300 \|/);
  assert.match(out, /\| ai engineer dubai \| 1200 \|/);
  assert.doesNotMatch(out, /\| what is rag \|/);
});

test("UAE impressions come from Countries.csv", () => {
  const out = summarise(exportDir(FULL));
  assert.match(out, /\| UAE impressions \| 900 \|/);
});

test("top pages sorted by impressions", () => {
  const out = summarise(exportDir(FULL));
  const agentic = out.indexOf("| https://semcorp.vercel.app/expertise/agentic-ai-engineering |");
  const home = out.indexOf("| https://semcorp.vercel.app/ |");
  assert.ok(agentic > 0 && home > agentic);
});

test("dashboard row matches the 11 weekly-table columns", () => {
  const dir = exportDir(FULL);
  const row = summarise(dir).trim().split("\n").at(-1);
  const cells = row.split("|").slice(1, -1).map((c) => c.trim());
  assert.equal(cells.length, 11);
  assert.equal(cells[1], "150 / 1900");
  assert.equal(cells[5], "900");
  assert.equal(cells[7], "2");
  assert.equal(cells[8], "fill");
});

test("missing Countries.csv: UAE is unknown", () => {
  const out = summarise(exportDir({ "Queries.csv": FULL["Queries.csv"] }));
  assert.match(out, /\| UAE impressions \| unknown \|/);
  assert.match(out, /No page rows/);
});

test("empty export (header only) produces zeros, not errors", () => {
  const out = summarise(
    exportDir({
      "Queries.csv": "Top queries,Clicks,Impressions,CTR,Position\n",
      "Countries.csv": "Country,Clicks,Impressions,CTR,Position\n",
    }),
  );
  assert.match(out, /\| Query rows \| 0 \|/);
  assert.match(out, /\| CTR \| 0\.0% \|/);
  assert.match(out, /None this week\./);
  assert.match(out, /\| UAE impressions \| 0 \|/);
});

test("missing folder: non-zero exit with a clear message", () => {
  const r = spawnSync(process.execPath, [script, join(tmpdir(), "no-such-gsc-export")], {
    encoding: "utf8",
  });
  assert.notEqual(r.status, 0);
  assert.match(r.stderr, /Export folder not found/);
});

test("no argument: usage message and non-zero exit", () => {
  const r = spawnSync(process.execPath, [script], { encoding: "utf8" });
  assert.notEqual(r.status, 0);
  assert.match(r.stderr, /Usage/);
});

test("folder without Queries.csv: clear error", () => {
  const r = spawnSync(process.execPath, [script, exportDir({ "Pages.csv": FULL["Pages.csv"] })], {
    encoding: "utf8",
  });
  assert.notEqual(r.status, 0);
  assert.match(r.stderr, /Queries\.csv not found/);
});

