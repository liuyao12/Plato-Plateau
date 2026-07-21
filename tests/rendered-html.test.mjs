import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

test("ships the interactive tiling atlas", async () => {
  const page = await readFile(new URL("app/page.tsx", root), "utf8");
  assert.match(page, /Combinatorial plane/);
  assert.match(page, /Corner plane/);
  assert.match(page, /TilingViewer/);
  assert.match(page, /type="range"/);
  assert.match(page, /drag to pan/);
  assert.match(page, /Soft cells and the geometry of seashells/);
});

test("replaces all starter metadata", async () => {
  const layout = await readFile(new URL("app/layout.tsx", root), "utf8");
  const packageJson = await readFile(new URL("package.json", root), "utf8");
  assert.match(layout, /From Plato to Plateau/);
  assert.match(layout, /og\.png/);
  assert.doesNotMatch(layout, /Starter Project|codex-preview/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
});
