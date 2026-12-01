import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { chromium, expect } from "@playwright/test";
import { createEmptyState } from "../app/os/circle-os-model.js";
import { createChapterRun } from "../app/os/chapters/chapter-model.js";
import { createReliefImprintRecipe } from "../app/os/home/imprint-relief-recipe.js";

const origin = process.env.CIRCLE_IMPRINT_PILOT_ORIGIN;
const still = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+a89sAAAAASUVORK5CYII=";
const accountMarker = "circle-os-development-test-scope-v1";

async function expectOneScreen(page) {
  await expect.poll(() => page.evaluate(() => {
    const root = document.scrollingElement;
    window.scrollTo({ top: root.scrollHeight, behavior: "instant" });
    return { height: root.scrollHeight - root.clientHeight, scroll: window.scrollY };
  })).toEqual({ height: 0, scroll: 0 });
}

function filmFixture() {
  const steps = 96, strands = 4, routes = [];
  for (let strand = 0; strand < strands; strand++) {
    for (let step = 0; step <= steps; step++) {
      const t = step * 2 * Math.PI / steps, radius = 110 + 16 * strand;
      routes.push(512 + Math.cos(t) * radius, 768 + Math.sin(t) * radius * 1.5, 0, 5);
    }
  }
  return {
    steps, strands, routes: Buffer.from(Float32Array.from(routes).buffer).toString("base64"),
    baked: Buffer.alloc(strands * (steps + 1), 190).toString("base64"), depthMin: -10, depthRange: 20,
  };
}

test("the Imprint pilot owns entry, preserves artwork through Home, and retires Day One", {
  timeout: 240_000, skip: !origin,
}, async () => {
  const { chapters } = JSON.parse(await readFile(new URL("../app/os/chapters/published/index.json", import.meta.url), "utf8"));
  const definition = chapters.find(chapter => chapter.id === "day-one" && chapter.version === 2);
  const recipe = await createReliefImprintRecipe({
    inputVersion: 3, name: "Maya", birthday: "2000-02-29",
    answers: { situations: ["Studying"], pastEffort: { kind: "nothing-comes-to-mind" },
      wantedChanges: [{ choice: "I’m not sure yet" }], primaryFocus: "" },
  });
  const browser = await chromium.launch({ args: ["--enable-webgl", "--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
  try {
    for (const status of [null, "in-progress", "completed"]) {
      const animate = status === null;
      const page = await browser.newPage({ viewport: { width: status ? 390 : 360, height: status ? 844 : 740 },
        ignoreHTTPSErrors: origin.startsWith("https:"),
        reducedMotion: animate ? "no-preference" : "reduce" });
      page.setDefaultNavigationTimeout(90_000);
      try {
        await page.route("**/onboarding-preview/imprint?warm=1", route => route.fulfill({ status: 204 }));
        await page.goto(`${origin}/os/today#protocol`, { waitUntil: "domcontentloaded" });
        const first = page.getByRole("textbox", { name: "What should we call you?" });
        await expect(first).toBeVisible({ timeout: 60_000 });
        const state = createEmptyState();
        if (status) {
          const run = createChapterRun(definition);
          state.chapters.runs[run.runId] = { ...run, status, startedAt: run.updatedAt,
            completedAt: status === "completed" ? run.updatedAt : null };
        }
        const owner = await page.evaluate(({ marker, state }) => {
          const owner = JSON.parse(localStorage.getItem(marker)).accountId;
          localStorage.setItem(`circle-os-state-v2:account:${owner}`,
            JSON.stringify({ savedAt: "2099-01-01T00:00:00.000Z", state }));
          return owner;
        }, { marker: accountMarker, state });
        await page.reload({ waitUntil: "domcontentloaded" });
        await expect(first).toBeVisible();
        await expect(page.getByRole("navigation", { name: "Circle OS" })).toHaveCount(0);
        await expect(page.locator(".os-day-one-session")).toHaveCount(0);

        let release = () => {};
        const pending = new Promise(resolve => { release = resolve; });
        await page.route("**/onboarding-preview/imprint", async route => {
          await pending;
          await route.fulfill({ json: animate ? filmFixture() : { bone: still } });
        });
        await page.evaluate(({ owner, recipe }) => {
          localStorage.setItem(`circle-os-imprint-onboarding-pilot-v1:account:${owner}`, JSON.stringify({
            step: 14, name: "Maya", birthday: "2000-02-29", situations: ["Studying"],
            experienceAnswers: [{ category: "Nothing comes to mind yet", description: "", status: "" }],
            beforeWantedChange: 3, direction: { selected: ["I’m not sure yet"], details: {}, focus: "", wake: "07:00", bed: "23:00" },
            habit: { path: "Start a new habit", suggestion: "Read one page", cue: "Before bed", customAction: "",
              existingAction: "", customCue: "", confirmed: { action: "Read one page", cue: "Before bed" } },
            feeling: 4, feelingSaved: false, imprintRecipe: recipe,
          }));
        }, { owner, recipe });
        await page.reload({ waitUntil: "domcontentloaded" });
        const dial = page.getByRole("radiogroup", { name: "How do you feel right now?" });
        await expect(dial.locator(".onboarding-feeling-strands")).toBeVisible();
        await expect(dial.getByRole("radio", { name: "4 out of 10", exact: true })).toBeChecked();
        await page.getByRole("button", { name: "Continue", exact: true }).click();
        const art = page.locator(".onboarding-imprint-art");
        await expect(page.getByRole("heading", { name: "Creating your Imprint…" })).toBeVisible();
        await art.evaluate(node => { window.pilotArtwork = node; });
        const bounds = await art.boundingBox();
        release();
        if (animate) {
          await expect(art.locator("canvas")).toBeVisible();
          await expect(page.getByRole("heading", { name: "Creating your Imprint…" })).toBeVisible();
          await expect(page.getByRole("navigation", { name: "Circle OS" })).toHaveCount(0);
        }
        await expect(page).toHaveURL(`${origin}/os/home`, { timeout: 30_000 });
        await expect(page.getByRole("heading", { name: "Maya’s imprint" })).toBeVisible();
        assert.equal(await art.evaluate(node => node === window.pilotArtwork), true);
        assert.deepEqual(await art.boundingBox(), bounds);
        await expect(page.getByRole("navigation", { name: "Circle OS" })).toBeVisible();
        const shared = page.locator(".os-app-shell > .os-shared-imprint");
        await expect(shared).toHaveAttribute("data-imprint-view", "home");
        const heading = await page.getByRole("heading", { name: "Maya’s imprint" }).boundingBox();
        const navigation = await page.getByRole("navigation", { name: "Circle OS" }).boundingBox();
        assert.ok(heading.y + heading.height <= bounds.y, JSON.stringify({ heading, bounds }));
        assert.ok(bounds.y + bounds.height <= navigation.y, JSON.stringify({ bounds, navigation }));
        await expectOneScreen(page);
        await page.getByRole("link", { name: "Today", exact: true }).click();
        await expect(shared).toHaveAttribute("data-imprint-view", "today", { timeout: 30_000 });
        assert.equal(await art.evaluate(node => node === window.pilotArtwork), true);
        const greeting = page.locator(".os-route-layer.is-current .os-checkin .os-context-row h1");
        await expect(greeting).toBeVisible();
        assert.ok(Math.abs((await greeting.boundingBox()).x - heading.x) < 1);
        await page.getByRole("link", { name: "Reflect", exact: true }).click();
        await expect(shared).toHaveAttribute("data-imprint-view", "reflect", { timeout: 30_000 });
        assert.equal(await art.evaluate(node => node === window.pilotArtwork), true);
        await page.getByRole("link", { name: "Home", exact: true }).click();
        await expect(shared).toHaveAttribute("data-imprint-view", "home", { timeout: 30_000 });
        await expectOneScreen(page);
        await page.reload({ waitUntil: "domcontentloaded" });
        await expect(page.getByRole("heading", { name: "Maya’s imprint" })).toBeVisible();
        await expectOneScreen(page);

        await page.goto(`${origin}/os`);
        await expect(page).toHaveURL(`${origin}/os/home`);
        await expect(page.getByRole("heading", { name: "Maya’s imprint" })).toBeVisible();
        await page.goto(`${origin}/os/mirror`);
        await expect(page.locator(".os-reflect-personal")).toContainText("I’m not sure yet");
        await page.getByRole("button", { name: "What matters to me", exact: true }).click();
        await expect(page.getByRole("heading", { name: "The life you want." })).toBeVisible();
        await page.locator(".os-reflect-back").getByRole("button", { name: "Back", exact: true }).click();
        await expect(page.getByRole("button", { name: "Resume Day One" })).toHaveCount(0);
        await expect(page.getByRole("region", { name: "Chapter History" })).toHaveCount(0);
        await page.goto(`${origin}/os/today#protocol`);
        await expect(page.getByRole("navigation", { name: "Circle OS" })).toBeVisible();
        await expect(page.locator(".os-day-one-session")).toHaveCount(0);
      } finally {
        await page.close();
      }
    }
  } finally {
    await browser.close();
  }
});
