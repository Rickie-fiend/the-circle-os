import { createHash, randomUUID } from "node:crypto";
import { mkdir, readFile, rename, unlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { resolve } from "node:path";
import { Worker } from "node:worker_threads";
import { validateReliefImprintRecipe } from "../../os/home/imprint-relief-recipe.js";
import { isHostedImprintOnboardingPilot, isVerifiedImprintPilot } from "../../os/imprint-onboarding-pilot";
import { catalogAccount } from "../../os/catalog/server";

export const runtime = "nodejs";
export const maxDuration = 180;
const hosted = isHostedImprintOnboardingPilot();
const directory = hosted ? resolve(tmpdir(), "circle-onboarding-imprint") : resolve(".next/cache/circle-onboarding-imprint");
const hostedCache = new Set<string>();
type Recipe = ReturnType<typeof validateReliefImprintRecipe>;
type WorkerReply = { error?: string; asset?: unknown };
type Result = { asset: string; queueMs: number };
type Job = { promise: Promise<Result>; listeners: number };
type JobState = { worker?: Worker; tail: Promise<unknown>; pending: Map<string, Job> };
const preview = globalThis as typeof globalThis & { onboardingSpacedMaterialJobs?: JobState };
const jobs: JobState = preview.onboardingSpacedMaterialJobs ??= { tail: Promise.resolve(), pending: new Map() };

function getWorker() {
  if (jobs.worker) return jobs.worker;
  const worker = new Worker(resolve("scripts/lib/onboarding-imprint-render.mjs"), {
    workerData: { directory },
    resourceLimits: { maxOldGenerationSizeMb: 4096 },
  });
  worker.on("error", error => console.error("Onboarding Imprint worker failed", error));
  worker.once("exit", () => { if (jobs.worker === worker) jobs.worker = undefined; });
  jobs.worker = worker;
  return worker;
}

async function render(job: { recipe: Recipe; prepareHome: true }) {
  const worker = getWorker();
  const asset = await new Promise<unknown>((accept, reject) => {
    const cleanup = () => {
      worker.off("message", onMessage);
      worker.off("error", onError);
      worker.off("exit", onExit);
    };
    function onMessage(reply: WorkerReply) {
      cleanup();
      if (reply.error || !reply.asset) reject(new Error(reply.error ?? "No Imprint was rendered."));
      else accept(reply.asset);
    }
    function onError(error: Error) {
      cleanup();
      jobs.worker = undefined;
      reject(error);
    }
    function onExit() { onError(new Error("The preview renderer stopped.")); }
    worker.once("message", onMessage);
    worker.once("error", onError);
    worker.once("exit", onExit);
    worker.postMessage(job);
  });
  return JSON.stringify(asset);
}

async function cachedAsset(path: string) {
  try { return await readFile(path, "utf8"); }
  catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
  }
}

async function writeAsset(path: string, asset: string) {
  if (hosted && hostedCache.size >= 8) {
    const oldest = hostedCache.values().next().value;
    if (oldest) {
      await unlink(oldest).catch(error => {
        if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
      });
      hostedCache.delete(oldest);
    }
  }
  await mkdir(directory, { recursive: true });
  const partial = `${path}.${randomUUID()}.partial`;
  try {
    await writeFile(partial, asset);
    await rename(partial, path);
  } finally {
    await unlink(partial).catch(error => {
      if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
    });
  }
  if (hosted) hostedCache.add(path);
}

export async function POST(request: Request) {
  const verified = isVerifiedImprintPilot();
  if (!verified && (process.env.NODE_ENV !== "development" || process.env.NEXT_PUBLIC_CIRCLE_AUTH_MODE !== "test")) {
    return new Response(null, { status: 404 });
  }
  const origin = request.headers.get("origin");
  const site = request.headers.get("sec-fetch-site");
  if (site !== "same-origin" && (!origin || origin !== new URL(request.url).origin)) {
    return new Response(null, { status: 403 });
  }
  if (verified) {
    try { await catalogAccount(request); }
    catch { return new Response(null, { status: 401 }); }
  }
  if (new URL(request.url).searchParams.get("warm") === "1") {
    getWorker();
    return new Response(null, { status: 204 });
  }
  let recipe: Recipe;
  try {
    const body = await request.text();
    if (body.length > 8192) return new Response(null, { status: 413 });
    recipe = validateReliefImprintRecipe(JSON.parse(body));
  } catch {
    return new Response(null, { status: 400 });
  }
  const key = createHash("sha256").update("imprint-reference-material-v3:").update(JSON.stringify(recipe)).digest("hex");
  const path = resolve(directory, `${key}.json`);
  const still = ["home", "still"].includes(request.headers.get("x-circle-imprint") ?? "");
  function reply(bundle: string, timing: string) {
    const asset = JSON.parse(bundle);
    const json = JSON.stringify(still ? asset.home : asset.reveal);
    let offset = 0;
    const body = new ReadableStream<string>({
      pull(controller) {
        const chunk = json.slice(offset, offset + 64 * 1024);
        offset += chunk.length;
        controller.enqueue(chunk);
        if (offset >= json.length) controller.close();
      },
    }).pipeThrough(new TextEncoderStream());
    return new Response(body, {
      headers: { "Content-Type": "application/json", "Cache-Control": "private, no-store", "Server-Timing": timing },
    });
  }
  try {
    const cached = await cachedAsset(path);
    if (cached !== undefined) return reply(cached, "cache;desc=hit");
    let job = jobs.pending.get(key);
    if (!job) {
      if ([...jobs.pending.values()].filter(entry => entry.listeners > 0).length >= 3) {
        return new Response(null, { status: 503 });
      }
      const queuedAt = performance.now();
      const entry: Job = { listeners: 0, promise: jobs.tail.then(async () => {
        if (!entry.listeners) throw new Error("The queued preview was closed.");
        const queueMs = Math.round(performance.now() - queuedAt);
        const asset = await render({ recipe, prepareHome: true });
        await writeAsset(path, asset);
        return { asset, queueMs };
      }).finally(() => { jobs.pending.delete(key); }) };
      job = entry;
      jobs.pending.set(key, job);
      jobs.tail = job.promise.catch(() => {});
    }
    const subscribed = job;
    subscribed.listeners++;
    let listening = true;
    function unsubscribe() {
      if (!listening) return;
      listening = false;
      subscribed.listeners--;
    }
    request.signal.addEventListener("abort", unsubscribe, { once: true });
    if (request.signal.aborted) unsubscribe();
    try {
      const { asset, queueMs } = await subscribed.promise;
      return reply(asset, `queue;dur=${queueMs}`);
    } finally {
      request.signal.removeEventListener("abort", unsubscribe);
      unsubscribe();
    }
  } catch (error) {
    console.error("Onboarding Imprint render failed", error);
    return new Response(null, { status: 500 });
  }
}
