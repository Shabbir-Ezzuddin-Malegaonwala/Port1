// Run: npm run test:assets
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { cropRect, loadManifest, publicPath } from "./assets-lib.mjs";

const A3_MASTER = [3000, 2000];

test("About cut is 4:5, full height, centred on the subject at 68%", () => {
  const r = cropRect(...A3_MASTER, {
    aspect: [4, 5],
    centerX: 0.68,
    centerY: 0.5,
  });
  assert.deepEqual(r, { left: 1240, top: 0, width: 1600, height: 2000 });
});

test("Share card cut is full width at 1200:630", () => {
  const r = cropRect(...A3_MASTER, {
    aspect: [1200, 630],
    centerX: 0.5,
    centerY: 0.42,
  });
  assert.equal(r.width, 3000);
  assert.equal(r.height, 1575);
  assert.ok(r.top >= 0 && r.top + r.height <= 2000);
});

test("Crop is clamped inside the frame when the centre is near an edge", () => {
  const r = cropRect(3000, 2000, {
    aspect: [1, 1],
    centerX: 0.99,
    centerY: 0.5,
  });
  assert.equal(r.left + r.width, 3000);
  const l = cropRect(3000, 2000, { aspect: [1, 1], centerX: 0, centerY: 0.5 });
  assert.equal(l.left, 0);
});

test("Scale zooms in around the centre and stays in frame", () => {
  const r = cropRect(1536, 1024, {
    aspect: [1200, 630],
    centerX: 0.578,
    centerY: 0.35,
    scale: 0.85,
  });
  assert.equal(r.width, 1306);
  assert.equal(r.height, 685);
  assert.ok(r.left >= 0 && r.left + r.width <= 1536);
  assert.ok(r.top >= 0 && r.top + r.height <= 1024);
});

test("Exact-aspect source is used whole", () => {
  const r = cropRect(2400, 1500, {
    aspect: [16, 10],
    centerX: 0.5,
    centerY: 0.5,
  });
  assert.deepEqual(r, { left: 0, top: 0, width: 2400, height: 1500 });
});

test("Tall source crops height, not width", () => {
  const r = cropRect(1000, 3000, {
    aspect: [16, 10],
    centerX: 0.5,
    centerY: 0.5,
  });
  assert.equal(r.width, 1000);
  assert.equal(r.height, 625);
});

test("Manifest entries are complete and every fallback file exists", () => {
  for (const [id, a] of Object.entries(loadManifest())) {
    assert.ok(["pending", "ready"].includes(a.status), `${id} status`);
    assert.match(a.file, /^\/(assets|studio)\//, `${id} file path`);
    assert.equal(a.size.length, 2, `${id} size`);
    assert.ok(a.maxKB > 0, `${id} budget`);
    assert.ok(a.placement, `${id} placement`);
    if (a.fallback?.file) {
      assert.ok(existsSync(publicPath(a.fallback.file)), `${id} fallback`);
    }
  }
});

test("Every case-study cover asset is 16:10 with a centred crop", () => {
  for (const [id, a] of Object.entries(loadManifest())) {
    if (!id.startsWith("cover-")) continue;
    assert.equal(a.size[0] / a.size[1], 1.6, id);
    assert.deepEqual(
      a.crop,
      { aspect: [16, 10], centerX: 0.5, centerY: 0.5 },
      id,
    );
  }
});
