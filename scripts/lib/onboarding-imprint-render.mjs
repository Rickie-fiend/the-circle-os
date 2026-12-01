import { mkdir, mkdtemp, readFile, rename, rm, writeFile } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import { tmpdir } from "node:os";
import { resolve, sep } from "node:path";
import { parentPort, workerData } from "node:worker_threads";
import { deserialize } from "node:v8";
import { gzipSync } from "node:zlib";
import { createStrandLayout, PHONE_HEIGHT, PHONE_WIDTH, visibleBends, visibleCourses } from "./imprint-strand-layout.mjs";
import { exportStrands } from "./imprint-strand-export.mjs";
import { renderImprintMaterial } from "./imprint-material-renderer.mjs";
import { COLOR_GROUPS } from "../../app/os/home/imprint-color-model.js";
import { encodeStrandMap, INK, ORANGE } from "../../app/os/home/imprint-strand-raster.js";
import sharp from "sharp";
import { validateReliefImprintRecipe } from "../../app/os/home/imprint-relief-recipe.js";
import { roundedCourses } from "../../app/os/home/imprint-relief-courses.js";
import { buildReliefBase, finishReliefGeometry } from "./imprint-relief-geometry.mjs";
import { inspectReliefGeometry } from "./imprint-relief-inspection.mjs";
import { inspectOnboardingLoopGeometry } from "./onboarding-imprint-inspection.mjs";
import { evenStrandDepth } from "./onboarding-imprint-crossings.mjs";
import { rasterDepth } from "./imprint-network-geometry.mjs";
import { decodeImprintBase, encodeImprintBase } from "./onboarding-imprint-base.mjs";

const directory = workerData?.directory ?? resolve(".next/cache/circle-onboarding-imprint");
const report = new URL("../../docs/design/personal-imprint-generator-v1-inspection.json", import.meta.url);
const { settings } = JSON.parse(await readFile(report, "utf8"));
const bases = new Map();
const prefetchedBases = new Map();
const clamp = value => Math.min(1, Math.max(0, value));

function readBaseFile(key) {
  return readFile(resolve(directory, `base-v2-${key}.bin`)).catch(() => undefined);
}

async function readBase(course, steps, key) {
  try {
    const bytes = await (prefetchedBases.get(key) ?? readBaseFile(key));
    prefetchedBases.delete(key);
    if (!bytes) return;
    return decodeImprintBase(bytes, course, steps);
  } catch {
    // Missing or stale derived data can be rebuilt from the checked course.
  }
}

async function familyBase(course, steps) {
  const key = `${course.family}-${steps}`;
  if (bases.has(key)) return bases.get(key);
  const path = resolve(directory, `base-v2-${key}.bin`);
  let base = await readBase(course, steps, key);
  if (!base) {
    let legacy;
    try {
      const candidate = deserialize(await readFile(resolve(directory, `base-v1-${key}.bin`)));
      if (JSON.stringify(candidate.recipe) === JSON.stringify(course) && candidate.steps === steps) legacy = candidate;
    } catch {
      // A cache made by the previous format is optional.
    }
    const bytes = encodeImprintBase(legacy ?? buildReliefBase(course, steps));
    await mkdir(directory, { recursive: true });
    const temporary = `${path}.${randomUUID()}.partial`;
    try {
      await writeFile(temporary, bytes);
      await rename(temporary, path);
    } finally {
      await rm(temporary, { force: true });
    }
    base = decodeImprintBase(bytes, course, steps);
  }
  bases.set(key, base);
  return base;
}

async function geometryFor(recipe, attempts) {
  for (const steps of [3072, 6144]) {
    const baseStarted = performance.now();
    const base = await familyBase(recipe.course, steps);
    const shapeStarted = performance.now();
    const geometry = finishReliefGeometry(base, recipe);
    const checksStarted = performance.now();
    const attempt = {
      steps,
      baseMs: Math.round(shapeStarted - baseStarted),
      shapeMs: Math.round(checksStarted - shapeStarted),
    };
    const checked = inspectReliefGeometry(geometry, timings => Object.assign(attempt, timings),
      (geometry, options) => inspectOnboardingLoopGeometry(geometry, { ...options, retryRoughTurns: steps === 3072 }));
    attempts.push({ ...attempt, checksMs: Math.round(performance.now() - checksStarted) });
    if (!checked) continue;
    const { gates } = checked;
    const failures = Object.keys(gates).filter(name => !gates[name]);
    if (failures.length) throw new Error(`Imprint geometry check failed: ${failures.join(", ")}`);
    return geometry;
  }
}

function lightingFor(geometry) {
  const width = 768, height = 1152, scale = .75;
  const depth = rasterDepth(geometry.surface, width, height, scale);
  const { fibre, light, shadow, surface } = settings;
  const [lx, ly, lz] = light.direction;
  const length = Math.hypot(lx, ly, lz);
  const key = [lx / length, ly / length, lz / length];
  const xy = Math.hypot(key[0], key[1]);
  const rays = Array.from({ length: shadow.steps }, (_, step) => {
    const distance = shadow.maxDistance * ((step + 1) / shadow.steps) ** 1.6;
    return [key[0] * distance / xy, key[1] * distance / xy, distance];
  });
  const depthAt = (x, y) => x < 0 || y < 0 || x >= width || y >= height
    ? -Infinity : depth[Math.floor(y) * width + Math.floor(x)];
  const guide = new Float32Array(width * height * 2);
  const radius = surface.normalRadius * scale;
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
    const z = depth[y * width + x];
    if (!Number.isFinite(z)) continue;
    const slope = (a, b) => ((Number.isFinite(b) ? b : z) - (Number.isFinite(a) ? a : z)) * surface.depthScale / (2 * surface.normalRadius);
    const gx = slope(depthAt(x - radius, y), depthAt(x + radius, y));
    const gy = slope(depthAt(x, y - radius), depthAt(x, y + radius));
    let horizon = -Infinity;
    for (const [dx, dy, distance] of rays) {
      const other = depthAt(x + dx * scale, y + dy * scale);
      horizon = Math.max(horizon, ((other - z) * surface.depthScale - shadow.bias) / distance);
    }
    const blocked = clamp((horizon - key[2] / xy + light.angularRadius) / (2 * light.angularRadius));
    const index = (y * width + x) * 2;
    guide[index] = .3 + .7 * Math.max(0, (-gx * key[0] - gy * key[1] + key[2]) / Math.hypot(gx, gy, 1));
    guide[index + 1] = 1 - shadow.strength * blocked;
  }
  return (strand, step, steps) => {
    const stride = geometry.steps / steps;
    const [x, y, z] = strand.route[step * stride];
    const a = strand.route[((step - 1 + steps) % steps) * stride];
    const b = strand.route[((step + 1) % steps) * stride];
    const dx = b[0] - a[0], dy = b[1] - a[1], dz = (b[2] - a[2]) * surface.depthScale;
    const planar = Math.hypot(dx, dy) || 1;
    const diffuse = Math.max(0, ((-dx * key[0] - dy * key[1]) * dz / planar + planar * key[2]) / (Math.hypot(planar, dz) || 1));
    const p = Math.floor(y * scale) * width + Math.floor(x * scale);
    const face = guide[2 * p] || .55;
    const visibility = guide[2 * p + 1] || 1;
    const indirect = Math.exp(-Math.max(0, depth[p] - z) / 45);
    const shade = (fibre.ambient + fibre.diffuse * diffuse * face * visibility) * strand.reflectance * indirect;
    const tone = shade <= .0031308 ? 12.92 * shade : 1.055 * shade ** (1 / 2.4) - .055;
    return Math.round(255 * clamp(tone * .94));
  };
}

async function fallbackFor(routes, baked, steps, strands, home) {
  const width = 768, height = 1152, scale = .75;
  const depth = new Float32Array(width * height).fill(-Infinity);
  const rgba = Buffer.alloc(width * height * 4);
  const strandOwner = home ? new Int16Array(width * height).fill(-1) : null;
  const coursePosition = home ? new Float32Array(width * height) : null;
  for (let strand = 0; strand < strands; strand++) {
    for (let step = 0; step < steps; step++) {
      const index = strand * (steps + 1) + step;
      const offset = index * 4;
      const x = routes[offset] * scale, y = routes[offset + 1] * scale;
      const dx = routes[offset + 4] * scale - x, dy = routes[offset + 5] * scale - y;
      const length = dx * dx + dy * dy;
      if (!length) continue;
      const radius = routes[offset + 3] * scale;
      const z = routes[offset + 2], dz = routes[offset + 6] - z;
      for (let py = Math.max(0, Math.floor(Math.min(y, y + dy) - radius)); py <= Math.min(height - 1, Math.ceil(Math.max(y, y + dy) + radius)); py++) {
        for (let px = Math.max(0, Math.floor(Math.min(x, x + dx) - radius)); px <= Math.min(width - 1, Math.ceil(Math.max(x, x + dx) + radius)); px++) {
          const u = px + .5 - x, v = py + .5 - y;
          const t = clamp((u * dx + v * dy) / length);
          const distance = Math.hypot(u - t * dx, v - t * dy);
          const opacity = clamp(radius - distance + .5);
          const p = py * width + px;
          const face = Math.sqrt(Math.max(0, 1 - (distance / radius) ** 2));
          const peak = z + dz * t + radius * face;
          if (!opacity || peak <= depth[p]) continue;
          depth[p] = peak;
          if (strandOwner && coursePosition) {
            strandOwner[p] = strand;
            coursePosition[p] = (step + t) / steps;
          }
          const tone = (baked[index] + (baked[index + 1] - baked[index]) * t) * (.72 + .28 * face);
          rgba[4 * p] = tone;
          rgba[4 * p + 1] = tone * .991;
          rgba[4 * p + 2] = tone * .961;
          rgba[4 * p + 3] = Math.round(opacity * 255);
        }
      }
    }
  }
  const image = await sharp(rgba, { raw: { width, height, channels: 4 } }).webp({ lossless: true }).toBuffer();
  const bone = `data:image/webp;base64,${image.toString("base64")}`;
  if (!strandOwner || !coursePosition) return { bone };
  const anchors = activityAnchors({ width, height, rgba, strandOwner, coursePosition }, strands);
  const geometry = { strands: Array.from({ length: strands }, (_, strand) => ({
    route: Array.from({ length: steps + 1 }, (_, step) => {
      const index = (strand * (steps + 1) + step) * 4;
      return routes.subarray(index, index + 3);
    }),
  })) };
  const { courses, clarity } = visibleBends({ width, height, rgba, strandOwner, coursePosition });
  const { groups, keys } = createStrandLayout(geometry, settings, anchors, courses, clarity);
  const records = [width, height, 0, 0];
  for (let pixel = 0; pixel < strandOwner.length; pixel++) {
    const strand = strandOwner[pixel];
    if (strand < 0) continue;
    const key = keys[strand][Math.min(steps, Math.round(coursePosition[pixel] * steps))];
    const light = (Math.max(0, rgba[pixel * 4] - INK[0]) / 230) ** .43;
    const color = ORANGE.reduce((packed, pigment, channel) =>
      packed | (Math.round(INK[channel] + (pigment - INK[channel]) * light) << (8 * channel)), 0);
    records.push(pixel, key, 0, color);
  }
  records[2] = (records.length - 4) / 4;
  return { bone, groups, width, height, coordinates: gzipSync(encodeStrandMap(Uint32Array.from(records))).toString("base64") };
}

function activityAnchors({ width, height, rgba, strandOwner, coursePosition }, strands) {
  const targets = [[.4, .2], [.7, .34], [.28, .45], [.68, .59], [.32, .73], [.6, .85]];
  const anchors = {};
  const wrap = value => value - Math.round(value);
  for (const [index, group] of COLOR_GROUPS.entries()) {
    let best = Infinity;
    for (let y = 0; y < height; y += 2) for (let x = 0; x < width; x += 2) {
      const pixel = y * width + x;
      if (strandOwner[pixel] < 0 || rgba[pixel * 4] < 65) continue;
      const [tx, ty] = targets[index];
      const score = (x / width - tx) ** 2 + (y / height - ty) ** 2;
      if (score >= best) continue;
      const t = coursePosition[pixel], u = strandOwner[pixel] / strands;
      if (Object.values(anchors).some(anchor => Math.hypot(wrap(t - anchor.t), .4 * wrap(u - anchor.u)) < .085)) continue;
      anchors[group] = { t, u };
      best = score;
    }
    if (!anchors[group]) throw Error(`No visible activity anchor for ${group}.`);
  }
  return anchors;
}

async function captureMaterial(geometry, strands) {
  const prefix = resolve(tmpdir(), "circle-imprint-");
  const path = await mkdtemp(prefix);
  let scene;
  try {
    await renderImprintMaterial({
      geometry: { ...geometry, strands }, settings: { ...settings, supersampling: 2 },
      base: resolve(path, "material"), capture: value => { scene = value; },
    });
    for (let pixel = 0; pixel < scene.strandOwner.length; pixel++) {
      if (scene.strandOwner[pixel] < 0) scene.rgba[pixel * 4 + 3] = 0;
    }
    return scene;
  } finally {
    const scratch = resolve(path);
    if (scratch.startsWith(prefix) && !scratch.slice(prefix.length).includes(sep)) {
      await rm(scratch, { recursive: true, force: true });
    }
  }
}

export async function build(recipe, prepareHome = false) {
  validateReliefImprintRecipe(recipe);
  const started = performance.now();
  const attempts = [];
  const original = await geometryFor(recipe, attempts);
  const geometry = prepareHome ? evenStrandDepth(original) : original;
  const geometryMs = Math.round(performance.now() - started);
  const lightingStart = performance.now();
  // Narrow the old per-thread variation for newly rendered artwork. The cap
  // can only increase clearance at validated crossings.
  const paths = prepareHome ? geometry.strands.map(strand => ({
    ...strand, width: Math.min(strand.width, 1.65), reflectance: .81 + (strand.reflectance - .55) * .24,
  })) : geometry.strands;
  const strands = paths.length, steps = prepareHome ? 1536 : 768;
  const lightAt = lightingFor(geometry);
  let home, referenceTones;
  if (prepareHome) {
    const scene = await captureMaterial(geometry, paths);
    const coordinates = new Float32Array(PHONE_WIDTH * PHONE_HEIGHT * 3);
    for (let y = 0; y < PHONE_HEIGHT; y++) for (let x = 0; x < PHONE_WIDTH; x++) {
      const pixel = Math.floor((y + .5) * scene.height / PHONE_HEIGHT) * scene.width +
        Math.floor((x + .5) * scene.width / PHONE_WIDTH);
      const owner = scene.strandOwner[pixel];
      if (owner >= 0) coordinates.set([1, scene.coursePosition[pixel], owner / strands], (y * PHONE_WIDTH + x) * 3);
    }
    const { courses, clarity } = visibleBends(scene);
    const { groups, keys } = createStrandLayout(geometry, settings, activityAnchors(scene, strands), courses, clarity);
    const art = await exportStrands(scene, 960, coordinates, visibleCourses(coordinates), keys, { transparent: true });
    home = { bone: `data:image/webp;base64,${art.artwork.toString("base64")}`, groups,
      width: art.width, height: art.height, coordinates: gzipSync(encodeStrandMap(art.packed)).toString("base64") };
    referenceTones = new Uint8Array(strands * steps);
    for (let pixel = 0; pixel < scene.strandOwner.length; pixel++) {
      const owner = scene.strandOwner[pixel];
      if (owner < 0) continue;
      const index = owner * steps + Math.round(scene.coursePosition[pixel] * steps) % steps;
      referenceTones[index] = Math.max(referenceTones[index], scene.rgba[pixel * 4]);
    }
  }
  const routes = new Float32Array(strands * (steps + 1) * 4);
  const baked = new Uint8Array(strands * (steps + 1));
  let min = Infinity, max = -Infinity;
  for (const [strand, path] of paths.entries()) {
    const tones = Uint8Array.from({ length: steps }, (_, step) =>
      referenceTones?.[strand * steps + step] || lightAt(path, step, steps));
    for (let step = 0; step <= steps; step++) {
      const point = path.route[step * (geometry.steps / steps)];
      const index = strand * (steps + 1) + step;
      routes.set([...point, path.width / 2], index * 4);
      let sum = 0;
      for (let offset = -3; offset <= 3; offset++) {
        sum += tones[(step + offset + steps) % steps] * (4 - Math.abs(offset));
      }
      baked[index] = Math.round(sum / 16);
      min = Math.min(min, point[2]);
      max = Math.max(max, point[2]);
    }
  }
  const lightingMs = Math.round(performance.now() - lightingStart);
  const reveal = { steps, strands, depthMin: min - 2, depthRange: max - min + 4,
    routes: Buffer.from(routes.buffer).toString("base64"),
    baked: Buffer.from(baked).toString("base64"),
    timings: { geometryMs, lightingMs, attempts } };
  return home ? { reveal, home: { ...home, timings: reveal.timings } } : reveal;
}

export async function buildStill(reveal, home = false) {
  const fallbackStart = performance.now();
  const bytes = Buffer.from(reveal.routes, "base64");
  const routes = new Float32Array(bytes.buffer, bytes.byteOffset, bytes.byteLength / 4);
  const baked = Buffer.from(reveal.baked, "base64");
  const artwork = await fallbackFor(routes, baked, reveal.steps, reveal.strands, home);
  return { ...artwork, timings: { ...reveal.timings, fallbackMs: Math.round(performance.now() - fallbackStart) } };
}

if (parentPort) {
  // Prefetch disk bytes independently. Deserialize only the requested family.
  for (const { family } of Object.values(roundedCourses)) {
    const key = `${family}-3072`;
    prefetchedBases.set(key, readBaseFile(key));
  }
  parentPort.on("message", async ({ recipe, reveal, home, prepareHome }) => {
    try {
      parentPort.postMessage({ asset: recipe ? await build(recipe, prepareHome) : await buildStill(reveal, home) });
    }
    catch (error) { parentPort.postMessage({ error: error.message }); }
  });
} else if (process.argv.includes("--prewarm")) {
  for (const course of Object.values(roundedCourses)) {
    for (const steps of [3072, 6144]) {
      const start = performance.now();
      await familyBase(course, steps);
      bases.delete(`${course.family}-${steps}`);
      console.log(`${course.family} at ${steps}: ${Math.round(performance.now() - start)} ms`);
    }
  }
}
