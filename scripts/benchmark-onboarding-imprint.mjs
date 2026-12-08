import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { gunzipSync, gzipSync } from "node:zlib";
import sharp from "sharp";
import { validateReliefImprintRecipe } from "../app/os/home/imprint-relief-recipe.js";
import { renderPhoneStrands } from "./lib/imprint-phone-renderer.mjs";
import { buildReliefBase, finishReliefGeometry } from "./lib/imprint-relief-geometry.mjs";
import { inspectReliefGeometry } from "./lib/imprint-relief-inspection.mjs";

const input = "outputs/onboarding-imprint";
const output = join(input, "compact-phone");
const settings = JSON.parse(await readFile("docs/design/personal-imprint-loops-v2.json", "utf8"));
const width = 390;
const height = 585;
const phoneSettings = {
  width, height, supersampling: settings.supersampling, palette: settings.palette,
};
const elapsed = (started) => Math.round(performance.now() - started);
const geometryHash = (geometry) => createHash("sha256").update(JSON.stringify(geometry)).digest("hex");
const baseFiles = new Map();
const results = [];

function compactBase(base) {
  return { ...base, surface: { id: base.surface.id } };
}

function restoreBase(base) {
  const { surface, steps, strands } = base;
  const vertices = [];
  const triangles = [];
  const count = strands.length;
  for (let step = 0; step < steps; step++) {
    const row = step * count;
    const nextRow = ((step + 1) % steps) * count;
    for (let index = 0; index < count; index++) {
      const next = (index + 1) % count;
      const [x, y, z] = strands[index].route[step];
      vertices.push([x, y, z - .45]);
      triangles.push([row + index, nextRow + index, nextRow + next], [row + index, nextRow + next, row + next]);
    }
  }
  return { ...base, surface: { ...surface, vertices, triangles } };
}

await mkdir(output, { recursive: true });
for (const name of ["wanted-change", "unsure"]) {
  const recipe = validateReliefImprintRecipe(JSON.parse(await readFile(join(input, `${name}.json`), "utf8")));
  const family = recipe.course.family;
  const baseFile = join(output, `base-${family}-3072.json.gz`);
  let expectedGeometryHash;
  if (!baseFiles.has(family)) {
    const started = performance.now();
    const base = buildReliefBase(recipe.course);
    const buildMs = elapsed(started);
    expectedGeometryHash = geometryHash(finishReliefGeometry(base, recipe));
    const bytes = gzipSync(JSON.stringify(compactBase(base)));
    await writeFile(baseFile, bytes);
    baseFiles.set(family, { buildMs, bytes: bytes.length });
    console.log(family, baseFiles.get(family));
  }

  const loadStarted = performance.now();
  const cached = restoreBase(JSON.parse(gunzipSync(await readFile(baseFile)).toString("utf8")));
  const loadMs = elapsed(loadStarted);
  const finishStarted = performance.now();
  const geometry = finishReliefGeometry(cached, recipe);
  const finishMs = elapsed(finishStarted);
  if (expectedGeometryHash) assert.equal(geometryHash(geometry), expectedGeometryHash);

  const inspectStarted = performance.now();
  const { gates } = inspectReliefGeometry(geometry);
  const inspectMs = elapsed(inspectStarted);
  assert.ok(Object.values(gates).every(Boolean), JSON.stringify(gates));
  const renderStarted = performance.now();
  const { pixels, columns, rows, represented } = renderPhoneStrands(geometry.strands, phoneSettings);
  const path = join(output, `${name}-390.png`);
  const png = await sharp(pixels, { raw: { width: columns, height: rows, channels: 3 } })
    .resize(width, height, { kernel: settings.resamplingKernel }).png().toBuffer();
  await writeFile(path, png);
  const renderMs = elapsed(renderStarted);
  assert.equal(represented, geometry.strands.length);
  const image = { path, hash: createHash("sha256").update(png).digest("hex") };
  const metadata = await sharp(image.path).metadata();
  assert.deepEqual([metadata.width, metadata.height], [width, height]);
  const result = { name, family, loadMs, finishMs, inspectMs, renderMs, image, gates };
  results.push(result);
  console.log(JSON.stringify(result));
}
assert.notEqual(results[0].image.hash, results[1].image.hash);
await writeFile(join(output, "timings.json"), JSON.stringify({ bases: Object.fromEntries(baseFiles), results }, null, 2) + "\n");
