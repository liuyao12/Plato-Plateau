import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

test("ships the interactive tiling atlas", async () => {
  const page = await readFile(new URL("app/page.tsx", root), "utf8");
  assert.match(page, /Three regions/);
  assert.match(page, /REGION I/);
  assert.match(page, /Non-convex/);
  assert.match(page, /TilingViewer/);
  assert.match(page, /type="range"/);
  assert.match(page, /drag to pan/);
  assert.match(page, /A two-vertex theorem for normal tilings/);
});

test("replaces all starter metadata", async () => {
  const layout = await readFile(new URL("app/layout.tsx", root), "utf8");
  const packageJson = await readFile(new URL("package.json", root), "utf8");
  assert.match(layout, /From Plato to Plateau/);
  assert.match(layout, /og\.png/);
  assert.doesNotMatch(layout, /Starter Project|codex-preview/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
});
