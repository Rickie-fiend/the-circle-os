import assert from "node:assert/strict";
import { writeFile } from "node:fs/promises";
import { join } from "node:path";
import { after, before, test } from "node:test";
import { chromium, expect } from "@playwright/test";
import { createReliefImprintRecipe, validateReliefImprintRecipe } from "../app/os/home/imprint-relief-recipe.js";

const origin = process.env.CIRCLE_ONBOARDING_PREVIEW_ORIGIN || "http://127.0.0.1:3224";
const productionOrigin = process.env.CIRCLE_ONBOARDING_PRODUCTION_ORIGIN;
const imprintExport = process.env.CIRCLE_ONBOARDING_IMPRINT_EXPORT;
const markerKey = "circle-os-development-test-scope-v1";
const realKey = "circle-os-account-scope-v1";
const realMarker = JSON.stringify({ kind: "account", accountId: "synthetic-real-account", epoch: "original" });
const draftPrefix = "circle-os-onboarding-preview-v1:account:";
const sampleBone = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+a89sAAAAASUVORK5CYII=";
let browser;

before(async () => { browser = await chromium.launch(); });
after(async () => { await browser?.close(); });

async function touchScroll(page, wheel) {
  const box = await wheel.boundingBox();
  const client = await page.context().newCDPSession(page);
  const x = Math.round(box.x + box.width / 2);
  const y = Math.round(box.y + box.height - 20);
  await client.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y }] });
  for (const distance of [15, 28, 42, 55]) {
    await client.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x, y: y - distance }] });
  }
  await client.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  await client.detach();
}

for (const [width, reducedMotion] of [[360, "no-preference"], [390, "reduce"]]) {
  test(`onboarding preview branches, retry, resume and isolated restart at ${width}px`, { timeout: 120_000 }, async () => {
    const context = await browser.newContext({ viewport: { width, height: 844 }, isMobile: true, hasTouch: true, timezoneId: "Asia/Bangkok", reducedMotion });
    const external = [];
    const errors = [];
    try {
      await context.route("**/*", (route) => {
        const requestOrigin = new URL(route.request().url()).origin;
        if (route.request().url() === `${origin}/onboarding-preview/imprint`) {
          return route.fulfill({ json: { routes: "", baked: "AA==", bone: sampleBone } });
        }
        if (requestOrigin === origin) return route.continue();
        external.push(requestOrigin);
        return route.abort();
      });
      await context.addInitScript(({ realKey, realMarker, draftPrefix }) => {
        if (!sessionStorage.getItem("onboarding-test-seeded")) {
          localStorage.setItem(realKey, realMarker);
          localStorage.setItem("circle-os-state-v2:account:synthetic-real-account", "real account sentinel");
          sessionStorage.setItem("onboarding-test-seeded", "true");
        }
        const setItem = Storage.prototype.setItem;
        Storage.prototype.setItem = function (key, value) {
          if (key.startsWith(draftPrefix) && window.failNextDraftSave) {
            window.failNextDraftSave = false;
            throw new DOMException("Synthetic storage failure", "QuotaExceededError");
          }
          return setItem.call(this, key, value);
        };
      }, { realKey, realMarker, draftPrefix });
      const page = await context.newPage();
      page.on("pageerror", (error) => errors.push(error.message));
      await page.clock.setFixedTime(new Date("2026-11-28T12:00:00+07:00"));
      assert.equal((await page.goto(`${origin}/onboarding-preview`)).status(), 200);

      const name = page.getByRole("textbox", { name: "What should we call you?" });
      const next = page.getByRole("button", { name: "Continue", exact: true });
      const progress = page.getByRole("progressbar", { name: "Onboarding progress" });
      const panel = page.locator(".onboarding-glass");
      await expect(name).toBeVisible({ timeout: 45_000 });
      await expect(progress).toHaveAttribute("value", "1");
      await expect(next).toBeDisabled();
      await expect(page.getByRole("button", { name: "New test session" })).toBeVisible();
      await name.fill("   ");
      await expect(next).toBeDisabled();
      const underline = name.locator("..");
      const nameStyle = await name.evaluate((field) => {
        const { fontFamily, fontSize, fontWeight } = getComputedStyle(field);
        return [fontFamily, fontSize, fontWeight];
      });
      assert.equal(await underline.evaluate((field) => getComputedStyle(field).outlineStyle), "none");
      await expect.poll(() => underline.evaluate((field) => getComputedStyle(field, "::after").transform)).toBe("matrix(1, 0, 0, 1, 0, 0)");
      const start = await panel.boundingBox();
      const documentTop = () => panel.evaluate((element) => element.getBoundingClientRect().top + window.scrollY);
      const initialTop = await documentTop();
      const bar = await progress.boundingBox();
      assert.equal(bar.height, 3);
      assert.equal(bar.x, start.x);
      assert.equal(bar.width, start.width);
      assert.ok(bar.y + bar.height < start.y, "the progress bar is above the glass");
      assert.match(await panel.evaluate((element) => getComputedStyle(element).backdropFilter), /blur/);

      await name.fill("Synthetic name");
      await page.evaluate(() => { window.failNextDraftSave = true; });
      await name.press("Enter");
      await expect(panel.getByRole("alert")).toHaveText("Couldn’t save your answers.");
      await expect(name).toHaveValue("Synthetic name");
      await expect(progress).toHaveAttribute("value", "1");
      await panel.evaluate((element) => {
        element.travelFrames = new Promise((resolve) => {
          element.addEventListener("click", () => {
            const start = performance.now();
            const frames = [];
            function sample(now) {
              const { x, y, width } = element.getBoundingClientRect();
              const current = element.querySelector(".os-app-page.current");
              const transform = getComputedStyle(current).transform;
              const offset = transform === "none" ? 0 : new DOMMatrixReadOnly(transform).m41;
              frames.push({ frame: [x, y, width], offset });
              if (now - start < 300) requestAnimationFrame(sample);
              else resolve(frames);
            }
            requestAnimationFrame(sample);
          }, { capture: true, once: true });
        });
      });
      await page.getByRole("button", { name: "Try again" }).click();
      const birthdayHeading = page.getByRole("heading", { name: "When were you born?" });
      await expect(birthdayHeading).toBeFocused();
      const travel = await panel.evaluate((element) => element.travelFrames);
      for (const { frame } of travel) assert.deepEqual(frame, [start.x, start.y, start.width]);
      assert.equal(travel.some(({ offset }) => Math.abs(offset) > 1), reducedMotion === "no-preference");
      await expect(progress).toHaveAttribute("value", "2");
      await expect(page.getByText("Your birthday stays private.")).toBeVisible();
      await expect(next).toBeDisabled();

      const day = page.getByRole("listbox", { name: "Day", exact: true });
      const month = page.getByRole("listbox", { name: "Month", exact: true });
      const year = page.getByRole("listbox", { name: "Year", exact: true });
      await expect(page.getByRole("button", { name: "Back", exact: true })).toHaveText("←");
      for (const [wheel, value] of [[day, "1"], [month, "Jan"], [year, "2026"]]) {
        await expect(wheel.locator(".is-centred")).toHaveText(value);
        assert.ok((await wheel.boundingBox()).width >= 44);
      }
      const [dayBox, monthBox] = await Promise.all([day.boundingBox(), month.boundingBox()]);
      assert.equal(monthBox.x - dayBox.x - dayBox.width, 12);
      for (const option of [year.getByRole("option").first(), year.getByRole("option").last()]) {
        await option.click();
        await expect(option).toHaveAttribute("aria-selected", "true");
        assert.ok(await option.evaluate(button => {
          const range = document.createRange();
          range.selectNodeContents(button);
          const text = range.getBoundingClientRect();
          const wheel = button.parentElement.getBoundingClientRect();
          return text.left >= wheel.left && text.right <= wheel.right;
        }), "all four year digits fit inside the wheel");
      }
      await year.press("ArrowUp");
      await expect(year.getByRole("option", { selected: true })).toHaveText("1901");
      if (width === 360) {
        await touchScroll(page, day);
        await expect(day.getByRole("option", { selected: true })).toHaveCount(1);
      } else {
        await day.press("Enter");
        await expect(day.getByRole("option", { name: "1", exact: true })).toHaveAttribute("aria-selected", "true");
        await expect(next).toBeEnabled();
      }
      await day.getByRole("option", { name: "29", exact: true }).click();
      await month.press("ArrowDown");
      await expect(month.getByRole("option", { name: "Feb", exact: true })).toHaveAttribute("aria-selected", "true");
      await year.getByRole("option", { name: "2001", exact: true }).click();
      await expect(panel.getByRole("alert")).toHaveText("That date doesn\u2019t exist. Check the day and month.");
      await expect(next).toBeDisabled();

      await month.getByRole("option", { name: "Dec", exact: true }).click();
      await year.getByRole("option", { name: "2026", exact: true }).click();
      await expect(panel.getByRole("alert")).toHaveText("Choose today\u2019s date or an earlier one.");
      await expect(next).toBeDisabled();
      await month.getByRole("option", { name: "Feb", exact: true }).click();
      await year.getByRole("option", { name: "2000", exact: true }).click();
      await next.tap();

      const situationHeading = page.getByRole("heading", { name: "What do you do these days?" });
      await expect(situationHeading).toBeFocused();
      await expect(progress).toHaveAttribute("value", "3");
      await expect(page.getByText("Choose all that fit.")).toBeVisible();
      await expect(next).toBeDisabled();
      await page.getByRole("button", { name: "Back", exact: true }).tap();
      await expect(birthdayHeading).toBeFocused();
      await expect(day.getByRole("option", { selected: true })).toHaveText("29");
      await expect(year.getByRole("option", { selected: true })).toHaveText("2000");
      await next.click();

      const studying = page.getByRole("button", { name: "Studying", exact: true });
      const glass = () => studying.evaluate((button) => {
        const face = getComputedStyle(button);
        return [face.backgroundImage, face.borderColor, face.backdropFilter];
      });
      const idleGlass = await glass();
      await studying.tap();
      await expect(studying.locator(".os-creative-button-label")).toHaveCSS("color", "rgb(227, 107, 55)");
      await expect(studying.locator("..")).toHaveAttribute("data-button-lifecycle", "ready");
      assert.deepEqual(await glass(), idleGlass);
      await studying.tap();
      await expect(studying.locator(".os-creative-button-label")).toHaveCSS("color", "rgb(241, 239, 232)");
      await expect(studying.locator("..")).toHaveAttribute("data-button-lifecycle", "ready");
      await studying.tap();
      await page.getByRole("button", { name: "Working for myself", exact: true }).tap();
      await expect(page.getByRole("button", { name: "Studying", pressed: true })).toBeVisible();
      await expect(page.getByRole("button", { name: "Working for myself", pressed: true })).toBeVisible();
      await next.click();
      const pastHeading = page.getByRole("heading", { name: "What have you tried or done?" });
      await expect(pastHeading).toBeFocused();
      await expect(progress).toHaveAttribute("value", "4");
      await expect(page.getByRole("heading", { name: "Which fits you right now?" })).toHaveCount(0);
      await expect(next).toHaveCount(0);
      const end = await panel.boundingBox();
      assert.deepEqual([end.x, await documentTop(), end.width], [start.x, initialTop, start.width]);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth));

      const first = await page.evaluate((key) => JSON.parse(localStorage.getItem(key)).accountId, markerKey);
      const firstKey = `${draftPrefix}${first}`;
      const firstDraft = await page.evaluate((key) => localStorage.getItem(key), firstKey);
      assert.deepEqual(JSON.parse(firstDraft), {
        step: 3, name: "Synthetic name", birthday: "2000-02-29", situations: ["Studying", "Working for myself"],
        experienceAnswers: [{ category: "", description: "", status: "" }], beforeWantedChange: 3,
        direction: { selected: [], details: {}, focus: "", wake: "", bed: "" },
        habit: { path: "", suggestion: "", customAction: "", existingAction: "", cue: "", customCue: "", confirmed: null },
        feeling: null, feelingSaved: false, imprintRecipe: null, imprintFinished: false, feelingAttribution: null,
      });

      await page.evaluate((key) => {
        const { step, name, birthday, situations, experienceAnswers } = JSON.parse(localStorage.getItem(key));
        localStorage.setItem(key, JSON.stringify({ step, name, birthday, situations, experience: experienceAnswers[0].category }));
      }, firstKey);
      await page.reload();
      await expect(pastHeading).toBeVisible();
      await page.getByRole("button", { name: "Back", exact: true }).click();
      await expect(page.getByRole("button", { name: "Studying", pressed: true })).toBeVisible();
      await next.click();
      const freshContext = await browser.newContext();
      let freshOwner;
      try {
        const freshPage = await freshContext.newPage();
        await freshPage.goto(`${origin}/onboarding-preview`);
        await expect(freshPage.getByRole("textbox", { name: "What should we call you?" })).toHaveValue("");
        freshOwner = await freshPage.evaluate((key) => JSON.parse(localStorage.getItem(key)).accountId, markerKey);
      } finally {
        await freshContext.close();
      }

      const retained = await page.evaluate(({ markerKey, realKey, firstKey }) => ({
        owner: JSON.parse(localStorage.getItem(markerKey)).accountId,
        firstDraft: localStorage.getItem(firstKey),
        realMarker: localStorage.getItem(realKey),
        realRecord: localStorage.getItem("circle-os-state-v2:account:synthetic-real-account"),
      }), { markerKey, realKey, firstKey });
      assert.notEqual(freshOwner, first);
      assert.equal(retained.owner, first);
      assert.deepEqual({ feelingAttribution: null, ...JSON.parse(retained.firstDraft) }, JSON.parse(firstDraft));
      assert.deepEqual([retained.realMarker, retained.realRecord], [realMarker, "real account sentinel"]);

      const back = page.getByRole("button", { name: "Back", exact: true });
      const wanted = page.getByRole("heading", { name: "What would you like to change?" });
      const description = page.getByRole("textbox", { name: "What did you do?" });
      const add = page.getByRole("button", { name: "Add another experience" });
      const readDraft = () => page.evaluate((key) => JSON.parse(localStorage.getItem(key)), firstKey);
      await page.getByRole("button", { name: "Nothing comes to mind yet" }).tap();
      await expect(wanted).toBeFocused();
      await expect(progress).toHaveAttribute("value", "5");
      assert.deepEqual((await readDraft()).experienceAnswers, [
        { category: "Nothing comes to mind yet", description: "", status: "" },
      ]);
      await page.reload();
      await expect(wanted).toBeVisible();
      await back.tap();
      await expect(pastHeading).toBeFocused();
      await expect(progress).toHaveAttribute("value", "4");

      await page.getByRole("button", { name: "Learning a skill" }).tap();
      await expect(description).toBeVisible();
      assert.deepEqual(await description.evaluate((field) => {
        const { fontFamily, fontSize, fontWeight } = getComputedStyle(field);
        return [fontFamily, fontSize, fontWeight];
      }), nameStyle);
      const descriptionHeading = page.getByRole("heading", { name: "What did you do?" });
      await expect.poll(() => descriptionHeading.evaluate((heading) => {
        const frame = heading.closest(".onboarding-glass");
        const icon = heading.closest(".onboarding-preview-page").querySelector(".os-routine-back-icon");
        const edge = frame.getBoundingClientRect().left + frame.clientLeft;
        return [heading.getBoundingClientRect().left - edge, icon.getBoundingClientRect().left - edge];
      })).toEqual([24, 24]);
      await description.fill("   ");
      await expect(next).toBeDisabled();
      await description.fill("Learned to sew");
      await description.press("Enter");
      await expect(page.getByRole("heading", { name: "Are you still doing it?" })).toBeFocused();
      await expect(next).toBeDisabled();
      await expect(add).toBeDisabled();
      await expect(progress).toHaveAttribute("value", "4");
      const finished = page.getByRole("button", { name: "Finished" });
      await finished.tap();
      await expect(page.getByRole("heading", { name: "Are you still doing it?" })).toBeVisible();
      await expect(next).toBeEnabled();
      await expect(add).toBeEnabled();
      await expect(finished).toHaveAttribute("aria-pressed", "true");
      await expect(finished.locator(".os-creative-button-label")).toHaveCSS("font-weight", "700");
      await page.evaluate(() => { window.failNextDraftSave = true; });
      await add.tap();
      await expect(panel.getByRole("alert")).toBeVisible();
      assert.equal((await readDraft()).experienceAnswers.length, 1);
      await page.getByRole("button", { name: "Try again" }).tap();
      await expect(pastHeading).toBeFocused();
      await expect(next).toHaveCount(0);
      await expect(progress).toHaveAttribute("value", "4");
      await page.reload();
      await expect(pastHeading).toBeVisible();
      await back.tap();
      await expect(finished).toHaveAttribute("aria-pressed", "true");
      await add.tap();
      await page.getByRole("button", { name: "Making something" }).tap();
      await expect(description).toHaveValue("");
      await description.fill("Built a bookshelf");
      await description.press("Enter");
      await page.getByRole("button", { name: "Stopped" }).tap();
      await next.tap();
      await expect(wanted).toBeFocused();
      const completed = (await readDraft()).experienceAnswers;
      assert.deepEqual(completed, [
        { category: "Learning a skill", description: "Learned to sew", status: "Finished" },
        { category: "Making something", description: "Built a bookshelf", status: "Stopped" },
      ]);
      await page.reload();
      await expect(wanted).toBeVisible();
      await back.tap();
      await expect(page.getByRole("button", { name: "Stopped" })).toHaveAttribute("aria-pressed", "true");
      await next.tap();
      await expect(wanted).toBeFocused();
      assert.deepEqual((await readDraft()).experienceAnswers, completed);

      const change = (name) => page.getByRole("button", { name, exact: true });
      const wake = page.getByRole("heading", { name: "When do you usually wake up?" });
      const bed = page.getByRole("heading", { name: "When do you usually go to bed?" });
      const unsure = change("I’m not sure yet");
      await expect(next).toBeDisabled();
      await change("Find a direction").tap();
      await next.tap();
      await expect(wake).toBeFocused();
      assert.equal((await readDraft()).direction.focus, "Find a direction");
      const firstStartingRecipe = validateReliefImprintRecipe((await readDraft()).imprintRecipe);
      assert.equal((await readDraft()).habit.confirmed, null);
      await page.reload();
      await expect(wake).toBeVisible();
      assert.deepEqual((await readDraft()).imprintRecipe, firstStartingRecipe);
      await back.tap();
      await unsure.tap();
      await expect(change("Find a direction")).toHaveAttribute("aria-pressed", "false");
      await next.tap();
      await expect(wake).toBeFocused();
      assert.deepEqual((await readDraft()).direction, {
        selected: ["I’m not sure yet"], details: {}, focus: "", wake: "", bed: "",
      });
      const earlyUnsureRecipe = validateReliefImprintRecipe((await readDraft()).imprintRecipe);
      assert.notDeepEqual(earlyUnsureRecipe, firstStartingRecipe);
      await back.tap();
      await change("Learn or get better at something").tap();
      await expect(unsure).toHaveAttribute("aria-pressed", "false");
      await change("Work toward something").tap();
      await next.tap();
      const learn = page.getByRole("textbox", { name: "What would you like to learn or get better at?" });
      await expect(learn).toBeVisible();
      await expect(next).toBeDisabled();
      await learn.fill("Play piano");
      await learn.press("Enter");
      const goal = page.getByRole("textbox", { name: "What would you like to work toward?" });
      await expect(goal).toBeVisible();
      await page.reload();
      await expect(goal).toBeVisible();
      await goal.fill("Play a small concert");
      await next.tap();
      await expect(page.getByRole("heading", { name: "Which matters most right now?" })).toBeFocused();
      await expect(progress).toHaveAttribute("value", "5");
      await expect(next).toHaveCount(0);
      await change("Play a small concert").tap();
      await expect(wake).toBeFocused();
      const preparedRecipe = validateReliefImprintRecipe((await readDraft()).imprintRecipe);
      assert.notDeepEqual(preparedRecipe, earlyUnsureRecipe);
      await expect(next).toBeDisabled();
      await expect(page.getByText("Your best estimate is fine.")).toBeVisible();
      const hour = page.getByRole("listbox", { name: "Hour", exact: true });
      const minute = page.getByRole("listbox", { name: "Minute", exact: true });
      if (width === 360) await hour.locator(".is-centred").tap();
      else await hour.press("Enter");
      await expect(next).toBeEnabled();
      await hour.press("ArrowDown");
      await minute.press("ArrowDown");
      await next.tap();
      await expect(bed).toBeFocused();
      await expect(next).toBeDisabled();
      await expect(page.getByText("Your best estimate is fine.")).toHaveCount(0);
      for (let i = 0; i < 5; i++) await hour.press("ArrowUp");
      await next.tap();
      const usual = page.getByRole("heading", { name: "Your usual day." });
      const rows = page.locator(".os-timeline article");
      const hourLabels = rows.locator(".os-time-range");
      const activityLabels = rows.locator(".os-log-copy");
      await expect(usual).toBeFocused();
      await expect(hourLabels).toHaveText(["07:00", "01:00"]);
      await expect(activityLabels).toHaveText(["Wake up", "Bedtime"]);
      await expect(rows.getByRole("button")).toHaveCount(0);
      await expect(activityLabels.first()).toHaveCSS("font-weight", "700");
      await back.tap();
      await hour.press("ArrowDown");
      await minute.press("ArrowDown");
      await next.tap();
      await expect(hourLabels).toHaveText(["07:00", "02:00"]);
      await expect(activityLabels).toHaveText(["Wake up", "Bedtime"]);
      await page.reload();
      await expect(usual).toBeVisible();
      await expect(hourLabels).toHaveText(["07:00", "02:00"]);
      await expect(activityLabels).toHaveText(["Wake up", "Bedtime"]);
      assert.deepEqual((await readDraft()).direction, {
        selected: ["Learn or get better at something", "Work toward something"],
        details: { "Learn or get better at something": "Play piano", "Work toward something": "Play a small concert" },
        focus: "Work toward something", wake: "07:01", bed: "02:01",
      });

      await next.tap();
      await expect(page.getByRole("heading", { name: "Start a habit or keep one?" })).toBeFocused();
      await expect(progress).toHaveAttribute("value", "9");
      await expect(next).toHaveCount(0);
      await page.getByRole("button", { name: "Start a new habit" }).tap();
      await page.getByRole("button", { name: "Read one page" }).tap();
      await page.getByRole("button", { name: "Another time" }).tap();
      const customCue = page.getByRole("textbox", { name: "When?" });
      await customCue.fill("   ");
      await expect(next).toBeDisabled();
      await customCue.fill("After I get home");
      await next.tap();
      const create = page.getByRole("button", { name: "Create habit", exact: true });
      const habitHeading = page.getByRole("heading", { name: "Your Habit page" });
      const habits = page.getByRole("region", { name: "Habits" });
      const unchecked = habits.getByRole("img", { name: "Unchecked" });
      const created = page.getByText("Habit created", { exact: true });
      const feelingHeading = page.getByRole("heading", { name: "How do you feel right now?" });
      const dial = page.getByRole("radiogroup", { name: "How do you feel right now?" });
      await expect(habitHeading).toBeFocused();
      await expect(page.getByRole("heading", { name: "Your daily habit" })).toHaveCount(0);
      await expect(habits).toContainText("Read one page");
      await expect(habits).toContainText("After I get home");
      await expect(habits.getByRole("heading", { name: "Habits" })).toHaveCSS("font-weight", "700");
      await expect(progress).toHaveAttribute("value", "10");
      assert.equal((await readDraft()).habit.confirmed, null);
      // The former confirmation used this same step index and draft shape.
      await page.reload();
      await expect(habitHeading).toBeVisible();
      await expect(create).toBeEnabled();

      await page.evaluate(() => { window.failNextDraftSave = true; });
      await create.tap();
      await expect(panel.getByRole("alert")).toHaveText("Couldn’t save your answers.");
      await expect(habits).toContainText("Read one page");
      assert.equal((await readDraft()).habit.confirmed, null);
      await page.getByRole("button", { name: "Try again" }).tap();
      await expect(feelingHeading).toBeFocused();
      await expect(next).toBeDisabled();
      await expect(dial.getByRole("radio", { checked: true })).toHaveCount(0);
      await expect(progress).toHaveAttribute("value", "11");
      await page.reload();
      await expect(feelingHeading).toBeVisible();
      await expect(dial.locator(".onboarding-feeling-strands")).toBeVisible();

      const ring = await dial.locator("svg").boundingBox();
      assert.ok(ring);
      const touch = await context.newCDPSession(page);
      const point = (angle) => ({
        x: ring.x + ring.width * (0.5 + 0.4 * Math.sin(angle * Math.PI / 180)),
        y: ring.y + ring.height * (0.5 - 0.4 * Math.cos(angle * Math.PI / 180)),
      });
      await touch.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [point(-160)] });
      for (const angle of [-120, -80, -39]) {
        await touch.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [point(angle)] });
      }
      const fill = dial.locator(".onboarding-feeling-fill");
      await expect(dial).toHaveAttribute("data-dragging", "true");
      await expect.poll(async () => parseFloat(await fill.getAttribute("stroke-dasharray"))).toBeCloseTo(3.78, 1);
      await touch.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
      await expect(dial.getByRole("radio", { name: "4 out of 10" })).toBeChecked();
      await expect(fill).toHaveAttribute("stroke-dasharray", "4 10");
      await expect(feelingHeading).toBeVisible();
      await touch.detach();

      const four = dial.getByRole("radio", { name: "4 out of 10" });
      await four.press("End");
      const ten = dial.getByRole("radio", { name: "10 out of 10", exact: true });
      await expect(ten).toBeChecked();
      await ten.press("ArrowRight");
      await expect(ten).toBeChecked();
      await ten.press("Home");
      await expect(dial.getByRole("radio", { name: "0 out of 10", exact: true })).toBeChecked();
      await page.evaluate(() => { window.failNextDraftSave = true; });
      await next.tap();
      await expect(panel.getByRole("alert")).toHaveText("Couldn’t save your answers.");
      await expect(dial.getByRole("radio", { name: "0 out of 10", exact: true })).toBeChecked();
      await expect(progress).toHaveAttribute("value", "11");
      assert.deepEqual((await readDraft()).imprintRecipe, preparedRecipe);
      const beforeFeeling = await readDraft();
      await page.getByRole("button", { name: "Try again" }).tap();
      await expect(page.getByRole("heading", { name: "Home", exact: true })).toBeVisible();
      await expect(page.getByRole("img", { name: "Your Imprint", exact: true })).toBeVisible();
      await expect(progress).toHaveAttribute("value", "12");
      assert.equal((await readDraft()).feeling, 0);
      const firstRecipe = validateReliefImprintRecipe((await readDraft()).imprintRecipe);
      assert.deepEqual(firstRecipe, preparedRecipe);
      await page.reload();
      await expect(page.getByRole("heading", { name: "Home", exact: true })).toBeVisible();
      assert.deepEqual((await readDraft()).imprintRecipe, firstRecipe);
      await page.evaluate(({ key, draft }) => localStorage.setItem(key, JSON.stringify(draft)), {
        key: firstKey, draft: beforeFeeling,
      });
      await page.reload();
      await expect(feelingHeading).toBeVisible();
      await back.tap();
      await expect(created).toHaveCount(0);
      await expect(create).toHaveCount(0);
      await expect(habits).toContainText("Read one page");
      const confirmedDraft = await readDraft();
      await unchecked.tap();
      await expect(unchecked).toBeVisible();
      await expect(habits.getByRole("button")).toHaveCount(0);
      assert.deepEqual(await readDraft(), confirmedDraft);
      await page.reload();
      await expect(habitHeading).toBeVisible();
      await expect(created).toHaveCount(0);
      await expect(habits).toContainText("After I get home");

      // Restore a draft from the former final preview, which had a higher step index.
      await page.evaluate(({ key, draft }) => {
        delete draft.feeling;
        delete draft.feelingSaved;
        delete draft.imprintRecipe;
        localStorage.setItem(key, JSON.stringify({ ...draft, step: draft.step + 1 }));
      }, { key: firstKey, draft: confirmedDraft });
      await page.reload();
      await expect(habitHeading).toBeVisible();
      await expect(created).toHaveCount(0);
      await expect(habits).toContainText("Read one page");

      await back.tap();
      await expect(customCue).toHaveValue("After I get home");
      await page.getByRole("button", { name: "Before bed" }).tap();
      await expect(habitHeading).toBeVisible();
      await back.tap();
      await back.tap();
      await page.getByRole("button", { name: "Write My Own" }).tap();
      const ownAction = page.getByRole("textbox", { name: "Your habit" });
      await ownAction.fill("  ");
      await expect(next).toBeDisabled();
      await ownAction.fill("Stretch for a minute");
      await next.tap();
      await page.getByRole("button", { name: "Before bed", exact: true }).tap();
      await expect(habits).toContainText("Stretch for a minute");
      await expect(habits).toContainText("Before bed");
      await create.tap();
      await expect(feelingHeading).toBeFocused();
      await back.tap();
      await expect(created).toHaveCount(0);
      assert.deepEqual((await readDraft()).habit.confirmed, { action: "Stretch for a minute", cue: "Before bed" });

      for (let i = 0; i < 3; i++) await back.tap();
      await page.getByRole("button", { name: "Keep a habit I already do" }).tap();
      const existingAction = page.getByRole("textbox", { name: "What do you want to keep doing?" });
      await expect(existingAction).toHaveValue("");
      await expect(next).toBeDisabled();
      await existingAction.fill("Make tea");
      await next.tap();
      await page.getByRole("button", { name: "Before bed", exact: true }).tap();
      await create.tap();
      await expect(feelingHeading).toBeFocused();
      await back.tap();
      await expect(created).toHaveCount(0);
      await expect(habits).toContainText("Make tea");
      await expect(unchecked).toBeVisible();
      await expect(habits.locator(".os-template-result-row")).toHaveCount(1);
      assert.deepEqual((await readDraft()).habit.confirmed, { action: "Make tea", cue: "Before bed" });

      // Resume a completed uncertain path, three branching questions shorter.
      const earlierDraft = await readDraft();
      await page.evaluate(({ key, draft }) => {
        localStorage.setItem(key, JSON.stringify({
          ...draft, step: draft.step - 3 + 1, imprintRecipe: null, feeling: 0, feelingSaved: true,
          direction: { ...draft.direction, selected: ["I’m not sure yet"], details: {}, focus: "" },
        }));
      }, { key: firstKey, draft: earlierDraft });
      await page.reload();
      await expect(feelingHeading).toBeVisible();
      await next.tap();
      await expect(page.getByRole("heading", { name: "Home", exact: true })).toBeVisible();
      const unsureRecipe = validateReliefImprintRecipe((await readDraft()).imprintRecipe);
      assert.notDeepEqual(unsureRecipe, firstRecipe);
      if (imprintExport && width === 390) {
        await writeFile(join(imprintExport, "wanted-change.json"), JSON.stringify(firstRecipe));
        await writeFile(join(imprintExport, "unsure.json"), JSON.stringify(unsureRecipe));
      }
      assert.deepEqual(errors, []);
      assert.deepEqual(external, []);
    } finally {
      await context.close();
    }
  });
}

test("onboarding habit preview uses panel glass and stays unchecked", { timeout: 60_000 }, async () => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  try {
    const page = await context.newPage();
    await page.goto(`${origin}/onboarding-preview`);
    await expect(page.getByRole("textbox", { name: "What should we call you?" })).toBeVisible();
    const savedKey = await page.evaluate(({ markerKey, draftPrefix }) => {
      const key = draftPrefix + JSON.parse(localStorage.getItem(markerKey)).accountId;
      localStorage.setItem(key, JSON.stringify({
        step: 13, name: "Preview tester", birthday: "2000-02-29", situations: ["Studying"],
        experienceAnswers: [{ category: "Nothing comes to mind yet", description: "", status: "" }],
        beforeWantedChange: 3,
        direction: { selected: ["I’m not sure yet"], details: {}, focus: "", wake: "07:00", bed: "23:00" },
        habit: { path: "Start a new habit", suggestion: "Read one page", cue: "Before bed",
          customAction: "", existingAction: "", customCue: "", confirmed: null },
      }));
      return key;
    }, { markerKey, draftPrefix });
    await page.reload();
    await expect(page.getByRole("heading", { name: "Your Habit page" })).toBeVisible();
    const create = page.getByRole("button", { name: "Create habit", exact: true });
    await expect(create).toBeEnabled();
    await expect(create).toHaveCSS("min-height", "52px");
    await expect(create).toHaveCSS("font-size", "18px");
    const actionFace = await create.evaluate(element => {
      const style = getComputedStyle(element, "::before");
      return { border: style.borderTopColor, shadow: style.boxShadow, blur: style.backdropFilter };
    });
    assert.equal(actionFace.border, "rgba(241, 239, 232, 0.16)");
    assert.match(actionFace.shadow, /rgba\(25, 24, 19, 0\.16\) 0px 12px 32px/);
    assert.equal(actionFace.blur, "none");
    const habits = page.getByRole("region", { name: "Habits" });
    const unchecked = habits.getByRole("img", { name: "Unchecked" });
    const face = unchecked.locator(".os-checkbox-face");
    await expect(face).toHaveCSS("border-color", "rgba(241, 239, 232, 0.16)");
    await expect(face).toHaveCSS("backdrop-filter", "blur(12px) saturate(1.2)");
    const shadow = await face.evaluate((element) => getComputedStyle(element).boxShadow);
    assert.match(shadow, /rgba\(25, 24, 19, 0\.16\) 0px 12px 32px/);
    assert.doesNotMatch(shadow, /227, 107, 55/);
    const readDraft = () => page.evaluate((key) => localStorage.getItem(key), savedKey);
    const before = await readDraft();
    await unchecked.tap();
    await expect(face.locator(".os-checkbox-mark")).toHaveCSS("opacity", "0");
    await expect(habits.getByRole("button")).toHaveCount(0);
    assert.equal(await readDraft(), before);
  } finally {
    await context.close();
  }
});

test("pending Imprint builds wait on the reveal page and retries retain the recipe", { timeout: 60_000 }, async () => {
  const context = await browser.newContext({ reducedMotion: "reduce", viewport: { width: 390, height: 844 } });
  try {
    await context.addInitScript(prefix => {
      const write = Storage.prototype.setItem;
      Storage.prototype.setItem = function (key, value) {
        if (key.startsWith(prefix) && window.failNextFeelingSave) {
          window.failNextFeelingSave = false;
          throw new Error("Synthetic save failure");
        }
        return write.call(this, key, value);
      };
    }, draftPrefix);
    const page = await context.newPage();
    await page.goto(`${origin}/onboarding-preview`);
    await expect(page.getByRole("textbox", { name: "What should we call you?" })).toBeVisible();
    const recipe = await createReliefImprintRecipe({
      inputVersion: 3, name: "Preview tester", birthday: "2000-02-29", answers: { situations: ["Studying"],
        pastEffort: { kind: "nothing-comes-to-mind" }, wantedChanges: [{ choice: "I’m not sure yet" }], primaryFocus: "" },
    });
    const payloads = [];
    let retrying = false;
    let release;
    const hold = new Promise(resolve => { release = resolve; });
    let holdForRestart = false;
    let releaseRestart;
    const restartGate = new Promise(resolve => { releaseRestart = resolve; });
    await page.route("**/onboarding-preview/imprint", async route => {
      payloads.push(route.request().postDataJSON());
      if (holdForRestart) await restartGate;
      if (!retrying) {
        await hold;
        await route.fulfill({ status: 503 });
      } else {
        await route.fulfill({ json: { routes: "", baked: "AA==", bone: sampleBone } });
      }
    });
    await page.evaluate(({ markerKey, draftPrefix, recipe }) => {
      const owner = JSON.parse(localStorage.getItem(markerKey)).accountId;
      localStorage.setItem(draftPrefix + owner, JSON.stringify({
        step: 14, name: "Preview tester", birthday: "2000-02-29", situations: ["Studying"],
        experienceAnswers: [{ category: "Nothing comes to mind yet", description: "", status: "" }],
        beforeWantedChange: 3, direction: { selected: ["I’m not sure yet"], details: {}, focus: "", wake: "07:00", bed: "23:00" },
        habit: { path: "Start a new habit", suggestion: "Read one page", cue: "Before bed",
          customAction: "", existingAction: "", customCue: "", confirmed: { action: "Read one page", cue: "Before bed" } },
        feeling: null, feelingSaved: false, imprintRecipe: recipe,
      }));
    }, { markerKey, draftPrefix, recipe });
    await page.reload();
    await expect(page.getByRole("heading", { name: "How do you feel right now?" })).toBeVisible();
    const dial = page.getByRole("radiogroup", { name: "How do you feel right now?" });
    const strands = dial.locator("canvas");
    await expect(strands).toBeVisible();
    await expect.poll(() => payloads.length).toBeGreaterThanOrEqual(1);
    const continueButton = page.getByRole("button", { name: "Continue", exact: true });
    await expect(continueButton).toBeDisabled();
    const readBraid = () => strands.evaluate(canvas => canvas.toDataURL());
    const blank = await readBraid();
    const answer = dial.getByRole("radio", { name: "4 out of 10", exact: true });
    await dial.getByRole("radio", { name: "3 out of 10", exact: true }).press("ArrowRight");
    await expect(answer).toBeChecked();
    await expect.poll(readBraid).not.toBe(blank);
    await page.evaluate(() => { window.failNextFeelingSave = true; });
    await continueButton.click();
    await expect(page.locator(".onboarding-glass").getByRole("alert")).toHaveText("Couldn’t save your answers.");
    await expect(answer).toBeChecked();
    const afterFailure = await readBraid();
    assert.notEqual(afterFailure, blank);
    await page.getByRole("button", { name: "Try again" }).click();
    await expect(page.getByRole("heading", { name: "Creating your Imprint…" })).toBeFocused();
    const artwork = page.locator(".onboarding-imprint-art");
    await expect(artwork).toHaveAttribute("aria-busy", "true");
    const creationBox = await artwork.boundingBox();
    release();
    await expect(page.locator(".onboarding-imprint-page").getByRole("alert"))
      .toHaveText("Couldn’t create your Imprint.");
    const initialRequests = payloads.length;
    retrying = true;
    await page.getByRole("button", { name: "Try again" }).click();
    await expect(page.getByRole("heading", { name: "Home", exact: true })).toBeFocused();
    await expect(page.getByRole("img", { name: "Your Imprint" })).toBeVisible();
    assert.deepEqual(await artwork.boundingBox(), creationBox);
    assert.equal(payloads.length, initialRequests + 1);
    for (const payload of payloads) assert.deepEqual(payload, recipe);
    assert.ok(await page.locator("[data-imprint-wait-ms]").getAttribute("data-imprint-wait-ms"));

    const owner = () => page.evaluate(key => JSON.parse(localStorage.getItem(key)).accountId, markerKey);
    const readSavedDraft = account => page.evaluate(key => JSON.parse(localStorage.getItem(key)), draftPrefix + account);
    const firstOwner = await owner();
    const completed = await readSavedDraft(firstOwner);
    assert.equal(completed.feeling, 4);
    const restart = page.getByRole("button", { name: "New test session" });
    const name = page.getByRole("textbox", { name: "What should we call you?" });
    await restart.click();
    await expect(name).toHaveValue("");
    const secondOwner = await owner();
    assert.notEqual(secondOwner, firstOwner);
    assert.equal(await readSavedDraft(secondOwner), null);
    assert.deepEqual(await readSavedDraft(firstOwner), completed);

    holdForRestart = true;
    await page.evaluate(({ key, draft }) => {
      localStorage.setItem(key, JSON.stringify({ ...draft, imprintFinished: false }));
    }, { key: draftPrefix + secondOwner, draft: completed });
    const waitingDraft = await readSavedDraft(secondOwner);
    const requestsBeforeReload = payloads.length;
    await page.reload();
    await expect(page.getByRole("heading", { name: "Creating your Imprint…" })).toBeVisible();
    await expect.poll(() => payloads.length).toBeGreaterThan(requestsBeforeReload);
    await restart.click();
    await expect(name).toHaveValue("");
    const thirdOwner = await owner();
    assert.notEqual(thirdOwner, secondOwner);
    assert.equal(await readSavedDraft(thirdOwner), null);
    assert.deepEqual(await readSavedDraft(secondOwner), waitingDraft);
    releaseRestart();
    await page.reload();
    await expect(name).toHaveValue("");
    assert.equal(await readSavedDraft(thirdOwner), null);
  } finally {
    await context.close();
  }
});

test("production blocks the onboarding preview", { skip: !productionOrigin }, async () => {
  const page = await browser.newPage();
  try {
    const response = await page.goto(`${productionOrigin}/onboarding-preview`);
    assert.equal(response.status(), 404);
    await expect(page.getByRole("button", { name: "New test session" })).toHaveCount(0);
    await expect(page.getByRole("progressbar")).toHaveCount(0);
    assert.equal(await page.evaluate((key) => localStorage.getItem(key), markerKey), null);
  } finally {
    await page.close();
  }
});
