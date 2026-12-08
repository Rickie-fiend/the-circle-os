import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { execFileSync } from "node:child_process";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { chromium, expect } from "@playwright/test";
import { createClient } from "@supabase/supabase-js";
import { chapterRunId, createChapterRun } from "../app/os/chapters/chapter-model.js";
import { addProtocolItem, beginProtocolRun, CIRCLE_OS_STORAGE_KEY, createEmptyState, startProtocolDraft, updateProtocolItem } from "../app/os/circle-os-model.js";
import { generateReliefFixture } from "./helpers/imprint-setup-fixture.mjs";
import { protocolSyncFixture, routineSyncFixture } from "./helpers/shared-task-sync.mjs";

const appOrigin = process.env.CIRCLE_SHARED_TASK_TEST_APP;
const supabaseOrigin = process.env.CIRCLE_SHARED_TASK_TEST_SUPABASE;
const confirmedTestOrigin = process.env.CIRCLE_SHARED_TASK_TEST_CONFIRMED_ORIGIN;
const hostedRoutine = process.env.CIRCLE_SHARED_TASK_TEST_HOSTED_ROUTINE === "1";
const publicKey = process.env.CIRCLE_SHARED_TASK_TEST_PUBLIC_KEY;
const adminKey = process.env.CIRCLE_SHARED_TASK_TEST_ADMIN_KEY;
const hostedAccounts = process.env.CIRCLE_SHARED_TASK_TEST_HOSTED_ACCOUNTS;
const withImprint = process.env.CIRCLE_SHARED_TASK_TEST_IMPRINT === "1";
const hostedHabits = Boolean(confirmedTestOrigin && hostedRoutine && withImprint);
const templateOnly = process.env.CIRCLE_SHARED_TASK_TEST_TEMPLATE === "1";
const hostedTemplateId = process.env.CIRCLE_SHARED_TASK_TEST_HOSTED_TEMPLATE_ID;
const reviewOnly = process.env.CIRCLE_SHARED_TASK_TEST_REVIEW === "1";
const hostedReview = Boolean(confirmedTestOrigin && reviewOnly);
const protocolOnly = process.env.CIRCLE_SHARED_TASK_TEST_PROTOCOL === "1";
const protocolTemplateOnly = process.env.CIRCLE_SHARED_TASK_TEST_PROTOCOL_TEMPLATE === "1";
const historyImportOnly = process.env.CIRCLE_SHARED_TASK_TEST_HISTORY_IMPORT === "1";
const hostedProtocolTemplateId = process.env.CIRCLE_SHARED_TASK_TEST_HOSTED_PROTOCOL_TEMPLATE_ID;
const hostedProtocol = Boolean(confirmedTestOrigin && (protocolOnly || protocolTemplateOnly));
const syncPath = "/os/shared-task-sync";
const goalWords = "Read more";
const firstWords = "Read five pages";
const offlineWords = "Read one chapter";
const wait = { timeout: 35_000 };
const button = (scope, name) => scope.getByRole("button", { name, exact: true });
const visit = (page, path) => page.goto(appOrigin + path, { waitUntil: "domcontentloaded", timeout: 60_000 });

async function openWeek(page) {
  await visit(page, "/os/today");
  await button(page, "Log").click();
  const week = page.locator(".os-week-overview");
  if (!await week.isVisible()) await button(page, "Open Week").click();
  await expect(week).toBeVisible(wait);
  return week;
}

async function verifyWeekReview(one, two, control, fresh, heads, otherHeads, ownerId, freshControl, controlId) {
  const firstWords = "We started early and made time";
  const secondWords = "I got outside on Tuesday";
  const firstTerm = "Keep the phone in another room. ".repeat(5).trim();
  const slipLine = "Try again after breakfast. ".repeat(10).trim();
  const workshopEntry = hostedReview ? "/os/today" : "/os";
  const store = CIRCLE_OS_STORAGE_KEY + ":account:" + ownerId;
  const readLocal = page => page.evaluate(key => JSON.parse(localStorage.getItem(key)).state, store);
  const block = route => route.abort();
  let blocked = true;
  let dropped = false;
  let droppedReview;
  let retried = false;
  const expectProtocol = !hostedReview || process.env.CIRCLE_SHARED_TASK_TEST_WEEK_PROTOCOL === "1";
  const reviews = async () => (await heads()).filter(({ record }) => record.weekReview);
  const phases = async () => (await heads()).filter(({ record }) => record.protocolPhase);
  await two.route("**" + syncPath, block);
  await one.route("**" + syncPath, async route => {
    if (blocked) return route.abort();
    const operation = route.request().postDataJSON().operation;
    if ((hostedReview || expectProtocol) && droppedReview && operation?.id === droppedReview.id) {
      assert.deepEqual(operation, droppedReview);
      const response = await route.fetch();
      assert.equal(response.status(), 200);
      assert.deepEqual(await response.json(), { status: "accepted", operationId: operation.id, revision: 1 });
      retried = true;
      return route.fulfill({ response });
    }
    if (dropped || !operation?.record?.weekReview) return route.continue();
    const response = await route.fetch();
    assert.equal(response.status(), 200);
    if (expectProtocol) assert.equal(operation.record.protocolChanges.length, 1);
    dropped = true;
    droppedReview = operation;
    await route.abort();
  });

  async function finishReview(page, { words, term, offset, id = ownerId, verifyDraft = false }) {
    await page.evaluate(key => localStorage.setItem(key, "week-review"), `circle-os-workshop-door:account:${id}`);
    // Shift calendar reads while keeping Date.now() on the Auth clock.
    await page.addInitScript(offset => {
      const RealDate = Date;
      window.Date = class extends RealDate {
        constructor(...args) { super(...(args.length ? args : [RealDate.now() + offset])); }
      };
    }, offset);
    await visit(page, workshopEntry);
    const session = page.locator(".os-week-review-session");
    const current = session.locator(".os-app-page.current");
    const next = () => session.dispatchEvent("keydown", { key: "ArrowRight" });
    const answer = async (id, value) => {
      const form = current.locator(`#chapter-week-review-${id}`);
      await form.getByRole("textbox").fill(value);
      await expect(current.locator(`button[form="chapter-week-review-${id}"]`)).toBeEnabled(wait);
      await form.evaluate(element => element.requestSubmit());
    };
    await button(current, "Begin week-review").or(button(current, "Swipe to begin")).click();
    await expect(current.getByRole("heading", { name: "This week was for it." })).toBeVisible(wait);
    await next();
    await button(current, "No").click();
    await answer("moved", words);
    if (verifyDraft) {
      await expect.poll(async () => Object.values((await readLocal(page)).chapters.runs)
        .some(run => run.weekReviewPilot && run.currentPageId === "blocked"), wait).toBe(true);
      await visit(page, workshopEntry);
      assert.deepEqual(await reviews(), []);
    }
    await answer("blocked", "I kept starting late");
    await button(current, "None of them").click();
    await answer("keep", "Keep the morning free");
    await expect(current.getByRole("heading", { name: "Now point the next one." })).toBeVisible(wait);
    await next();
    await answer("next-goal", "Plan a quiet morning");
    await answer("next-step", "Put the phone away");
    await answer("next-term", term);
    await answer("next-slip", expectProtocol ? slipLine : "Try again after breakfast");
    await expect(current.getByText("Swipe when ready", { exact: true })).toBeVisible(wait);
    if (verifyDraft) assert.deepEqual(await reviews(), []);
    await next();
    await expect(session).toHaveCount(0, wait);
    await expect.poll(async () => page.evaluate(({ key, words }) =>
      Object.values(JSON.parse(localStorage.getItem(key)).state.weeks).some(review => review.moved === words),
      { key: CIRCLE_OS_STORAGE_KEY + ":account:" + id, words }), wait).toBe(true);
  }
  await finishReview(one, { words: firstWords, term: expectProtocol ? firstTerm : "Keep the phone in another room", offset: -7 * 86_400_000, verifyDraft: true });
  await finishReview(two, { words: secondWords, term: "Only read after breakfast", offset: -7 * 86_400_000 });

  await visit(one, "/os/today");
  await expect.poll(async () => Object.values((await readLocal(one)).weeks).map(review => review.moved), wait).toEqual([firstWords]);
  const [originalReview] = Object.values((await readLocal(one)).weeks);
  if (expectProtocol) {
    const [localPhase] = Object.values((await readLocal(one)).protocol.runs);
    assert.equal(localPhase.status, "active");
    assert.equal(Object.values(localPhase.items)[0].text, firstTerm);
    assert.deepEqual(await phases(), []);
  }
  assert.deepEqual(await reviews(), []);
  blocked = false;
  await expect.poll(() => dropped, wait).toBe(true);
  await expect.poll(async () => (await reviews()).map(({ record }) => record.weekReview.moved), wait).toEqual([firstWords]);
  if (hostedReview || expectProtocol) await expect.poll(() => retried, wait).toBe(true);
  await two.unroute("**" + syncPath, block);
  await expect.poll(async () => Object.values((await readLocal(two)).weeks).map(review => review.moved), wait).toEqual([firstWords]);
  const [{ record: { weekReview } }] = await reviews();
  assert.equal(weekReview.weekKey, originalReview.weekKey);
  assert.equal(weekReview.reviewedAt, originalReview.reviewedAt);
  assert.equal(weekReview.fed, "");
  const competing = await two.evaluate(({ ownerId, weekKey }) => new Promise((resolve, reject) => {
    const request = indexedDB.open(`circle-shared-task-sync:account:${ownerId}`);
    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      const db = request.result;
      const read = db.transaction("records").objectStore("records").get("ledger");
      read.onsuccess = () => {
        db.close();
        resolve(read.result[`week-review:${weekKey}`].competing.map(copy => copy.weekReview.moved));
      };
      read.onerror = () => { db.close(); reject(read.error); };
    };
  }), { ownerId, weekKey: weekReview.weekKey });
  assert.deepEqual(competing, [secondWords]);

  const restored = await fresh();
  const expectedPhases = expectProtocol ? (await phases()).map(({ record }) => record.protocolPhase.run) : [];
  if (expectProtocol) {
    assert.equal(expectedPhases.length, 1);
    const [phase] = expectedPhases;
    assert.equal(phase.days, 7);
    assert.equal(phase.startDateKey, new Date(Date.parse(weekReview.weekKey) + 7 * 86_400_000).toISOString().slice(0, 10));
    assert.equal(Object.values(phase.items)[0].text, firstTerm);
    assert.equal(phase.slipLine, slipLine);
    await expect.poll(async () => Object.keys((await readLocal(restored)).protocol.runs), wait).toEqual([phase.id]);
  }
  const week = await openWeek(restored);
  await button(week, "History").click();
  await restored.locator(".os-week-saved-weeks > summary").click();
  await button(restored, "Week of " + weekReview.weekKey).click();
  const detail = restored.getByRole("region", { name: "Saved review" });
  await expect(detail.getByText(firstWords, { exact: true })).toBeVisible(wait);
  await expect(detail.locator("time")).toHaveAttribute("datetime", weekReview.reviewedAt);
  await expect(detail.getByText(secondWords, { exact: true })).toHaveCount(0);
  const restoredState = await readLocal(restored);
  assert.deepEqual(restoredState.goals.items, {});
  assert.deepEqual(restoredState.goals.steps, {});
  assert.deepEqual(Object.values(restoredState.protocol.runs), expectedPhases.map(run => ({ ...run, sharedProtocolRevision: 1 })));
  assert.equal((await phases()).length, expectedPhases.length);
  const controlWeek = await openWeek(control);
  await button(controlWeek, "History").click();
  await control.locator(".os-week-saved-weeks > summary").click();
  await expect(control.getByText("No past weeks recorded yet.")).toBeVisible(wait);
  assert.deepEqual(await otherHeads(), []);

  if (!expectProtocol) return;
  const [firstPhase] = expectedPhases;
  const lastDay = Date.parse(firstPhase.startDateKey + "T14:00:00Z") + 6 * 86_400_000;
  await finishReview(restored, { words: "End the unsealed phase", term: "Read one page at noon", offset: lastDay - Date.now() });
  await expect.poll(async () => (await phases()).length, wait).toBe(2);
  const afterRollover = (await phases()).map(({ record }) => record.protocolPhase);
  assert.equal(afterRollover.find(phase => phase.id === firstPhase.id).run.status, "ended");
  assert.deepEqual(afterRollover.find(phase => phase.id === firstPhase.id).seals, {});
  const newlyStarted = afterRollover.find(phase => phase.id !== firstPhase.id);
  assert.equal(newlyStarted.previousPhaseId, firstPhase.id);
  assert.equal(Object.values(newlyStarted.run.items)[0].text, "Read one page at noon");

  for (const [status, offset] of [["draft", -14], ["active", -21]]) {
    const id = `device-only-${status}`;
    let fixture = startProtocolDraft(createEmptyState(), id).state;
    fixture = addProtocolItem(fixture, id, "non-negotiable", `${id}-term`).state;
    fixture = updateProtocolItem(fixture, id, `${id}-term`, "Keep this device-only agreement");
    if (status === "active") fixture = beginProtocolRun(fixture, id, "2026-11-02");
    const local = await freshControl(fixture.protocol);
    const key = CIRCLE_OS_STORAGE_KEY + ":account:" + controlId;
    await expect.poll(async () => local.evaluate(({ key, id }) =>
      JSON.parse(localStorage.getItem(key)).state.protocol.runs[id]?.status, { key, id }), wait).toBe(status);
    const words = `Review with a device-only ${status}`;
    await finishReview(local, { id: controlId, words, term: "Skip this new start", offset: offset * 86_400_000 });
    await expect.poll(async () => (await otherHeads()).some(({ record }) => record.weekReview?.moved === words), wait).toBe(true);
    const saved = await local.evaluate(key => JSON.parse(localStorage.getItem(key)).state.protocol, key);
    assert.deepEqual(saved.runs, fixture.protocol.runs);
    assert.deepEqual(saved.termVersions, fixture.protocol.termVersions);
    assert.equal((await otherHeads()).some(({ record }) => record.protocolPhase), false);
  }
}

async function openRoutine(page) {
  await visit(page, "/os/today");
  await button(page, "Routine").click();
  const routine = page.locator(".os-habit-session");
  await expect(routine).toBeVisible(wait);
  return routine;
}

async function interceptProtocolStart(page, isBlocked) {
  let dropped;
  let retried = false;
  await page.route("**" + syncPath, async route => {
    if (isBlocked()) return route.abort();
    const operation = route.request().postDataJSON().operation;
    if (hostedProtocol && dropped && operation?.id === dropped.id) {
      assert.deepEqual(operation, dropped);
      const response = await route.fetch();
      assert.equal(response.status(), 200);
      assert.deepEqual(await response.json(), { status: "accepted", operationId: operation.id, revision: 1 });
      retried = true;
      return route.fulfill({ response });
    }
    if (dropped || !operation?.record?.protocolPhase) return route.continue();
    assert.equal((await route.fetch()).status(), 200);
    dropped = operation;
    await route.abort();
  });
  return () => Boolean(dropped && (!hostedProtocol || retried));
}

async function verifyProtocolTemplate(one, two, control, heads, otherHeads, ownerId, fresh) {
  const { template, question, sourceId: localSource } = protocolSyncFixture();
  const sourceId = hostedProtocolTemplateId ?? localSource;
  const newer = structuredClone(template);
  newer.items[0].action = "Read three pages";
  const term = template.items[0].action;
  const first = "A quiet start to the morning";
  const second = "Read slowly at night";
  const open = async page => {
    await visit(page, "/os/today");
    await button(page, "Protocol").click();
    const box = page.locator(".os-habit-session");
    await expect(box).toBeVisible(wait);
    return box;
  };
  if (!hostedProtocolTemplateId) {
    for (const page of [one, two, control]) {
      for (const [version, item] of [[2, template], [3, newer]]) {
        await page.route(`**/os/catalog?id=${sourceId}&version=${version}`, route => route.fulfill({ json: { version, content: { template: item } } }));
      }
    }
  }
  const preview = async (page, version, words) => {
    await visit(page, `/os/catalog/read?id=${sourceId}&version=${version}`);
    await button(page, "Open Begin").click();
    await page.getByRole("textbox", { name: question.question, exact: true }).fill(words);
    await button(page, "Continue").click();
    await button(page.getByRole("group", { name: "How many days" }), "1 days").click();
    await button(page, "Preview").click();
  };
  const hold = route => route.abort();
  let blocked = true;
  await two.route("**" + syncPath, hold);
  const retryObserved = await interceptProtocolStart(one, () => blocked);
  for (const [page, version, words, wording] of [[one, 2, first, term], [two, 3, second, newer.items[0].action]]) {
    await preview(page, version, words);
    await expect(button(page, "Start")).toBeVisible(wait);
    await expect(page.getByRole("button", { name: "Keep: " + wording })).toBeDisabled();
    assert.deepEqual(await heads(), []);
    await button(page, "Start").click();
    await expect(button(page, "Keep: " + wording)).toBeEnabled(wait);
  }
  const owner = await open(one);
  await expect(button(owner, "Keep: " + term)).toBeVisible(wait);
  assert.deepEqual(await heads(), []);
  blocked = false;
  await expect.poll(retryObserved, wait).toBe(true);
  const phases = async () => (await heads()).filter(({ record }) => record.protocolPhase);
  await expect.poll(async () => (await phases()).length, wait).toBe(1);
  await two.unroute("**" + syncPath, hold);
  const restored = two.locator(".os-habit-session");
  await expect(button(restored, "Keep: " + term)).toBeVisible(wait);
  await expect(button(restored, "Keep: " + newer.items[0].action)).toHaveCount(0);
  const [{ record: { protocolPhase: accepted } }] = await phases();
  assert.equal(accepted.run.sourceTemplate.id, sourceId);
  assert.equal(accepted.run.sourceTemplate.version, 2);
  assert.equal(accepted.run.sourceTemplate.answers[0].value, first);
  assert.equal(accepted.run.days, 1);
  const copy = await two.evaluate(account => new Promise((resolve, reject) => {
    const open = indexedDB.open(`circle-shared-task-sync:account:${account}`);
    open.onerror = () => reject(open.error);
    open.onsuccess = () => {
      const db = open.result;
      const read = db.transaction("records").objectStore("records").get("ledger");
      read.onerror = () => { db.close(); reject(read.error); };
      read.onsuccess = () => {
        db.close();
        resolve(Object.values(read.result).flatMap(entry => entry.competing ?? [])
          .find(record => record.protocolPhase)?.protocolPhase.run.sourceTemplate.answers[0].value);
      };
    };
  }), ownerId);
  assert.equal(copy, second);

  const source = restored.locator(`summary[aria-label="Template source: ${template.title}"]`);
  await source.click();
  await expect(restored.getByText(first, { exact: true })).toBeVisible(wait);
  await expect(restored.getByText("Version 2", { exact: true })).toBeVisible(wait);
  await source.click();
  await button(restored, "Edit").click();
  await expect(restored.getByText("Terms from this template stay fixed.", { exact: false })).toBeVisible(wait);
  await expect(restored.locator(".os-protocol-block-edit")).toHaveCount(0);
  await button(restored, "Done").click();
  await button(restored, "Keep: " + term).click();
  await expect(button(owner, "Undo: " + term)).toBeVisible(wait);
  await button(owner, "Undo: " + term).click();
  await expect(button(restored, "Keep: " + term)).toBeVisible(wait);
  await button(restored, "Keep: " + term).click();
  await button(restored, "Completed today").click();
  await expect.poll(async () => (await phases())[0]?.record.protocolPhase.run.status, wait).toBe("completed");
  const [{ record: { protocolPhase: finished } }] = await phases();
  assert.equal(Object.values(finished.seals)[0].terms[0].text, term);
  assert.deepEqual(finished.run.sourceTemplate, accepted.run.sourceTemplate);
  await expect(button(owner, "Start a phase")).toBeVisible(wait);
  await owner.locator(".os-protocol-past-head").click();
  await expect(owner.getByText(template.title, { exact: true })).toBeVisible(wait);
  if (hostedProtocol) {
    const freshBox = await open(await fresh());
    await expect(button(freshBox, "Start a phase")).toBeVisible(wait);
    await freshBox.locator(".os-protocol-past-head").click();
    await expect(freshBox.getByText(template.title, { exact: true })).toBeVisible(wait);
  }

  const localDraft = await open(control);
  await button(localDraft, "Start a phase").click();
  await localDraft.getByRole("textbox", { name: "Protocol name" }).fill("An existing draft");
  await preview(control, 3, "Keep my existing draft");
  await button(control, "Open Protocol").click();
  await expect(control.getByRole("textbox", { name: "Protocol name" })).toHaveValue("An existing draft");
  assert.deepEqual(await otherHeads(), []);
}

function protocolHistoryFixture(competing = false) {
  const protocol = createEmptyState().protocol;
  const oldDay = "2025-09-01";
  const stamp = `${oldDay}T03:00:00.000Z`;
  const endStamp = "2025-09-02T05:00:00.000Z";
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Bangkok" }).format(new Date());
  const makeRun = (id, name, status, fields = {}) => ({
    id, name, status, days: 3, startDateKey: oldDay, startedAt: stamp, endedAt: endStamp,
    goalId: null, slipLine: "", createdAt: stamp, updatedAt: endStamp, items: {}, ...fields,
  });
  const term = { id: "old-term", text: "Later wording", kind: "non-negotiable", status: "active", createdAt: stamp, updatedAt: endStamp };
  const sealed = { id: term.id, text: "Original sealed words", kind: term.kind };
  const name = competing ? "Different copy from another phone" : "A saved older phase";
  protocol.runs["older-ended"] = makeRun("older-ended", name, "ended", { items: { [term.id]: term } });
  const checkId = `${oldDay}:${term.id}`;
  protocol.completions[checkId] = { id: checkId, itemId: term.id, runId: "older-ended", dateKey: oldDay,
    text: sealed.text, kind: term.kind, completed: true, completedAt: stamp, updatedAt: stamp };
  const sealId = `older-ended:${oldDay}`;
  protocol.seals[sealId] = { id: sealId, runId: "older-ended", dateKey: oldDay, day: 1, totalDays: 3,
    phaseName: name, terms: [sealed], sealed: true, sealedAt: stamp, updatedAt: stamp };
  if (competing) return protocol;
  protocol.runs["older-undated"] = makeRun("older-undated", "An undated older phase", "completed", {
    startDateKey: null, startedAt: null, endedAt: null,
    items: { "unknown-term": { ...term, id: "unknown-term", text: "Current words only" } },
  });
  protocol.runs["older-archived"] = makeRun("older-archived", "An archived older phase", "ended", { archivedAt: endStamp });
  const currentStamp = new Date().toISOString();
  protocol.runs["device-draft"] = makeRun("device-draft", "A device-only draft", "draft", {
    startDateKey: null, startedAt: null, endedAt: null,
  });
  protocol.runs["device-running"] = makeRun("device-running", "A device-only running phase", "active", {
    days: 21, startDateKey: today, startedAt: currentStamp, createdAt: currentStamp, updatedAt: currentStamp, endedAt: null,
    items: { "running-term": { ...term, id: "running-term", text: "Keep the running phase local" } },
  });
  return protocol;
}

async function verifyProtocolHistoryImport(one, two, control, { fresh, heads, otherHeads, exchange, wrongOwner, ownerId, rollback }) {
  const save = "Save older phases to this account";
  const storedPhases = async () => (await heads()).filter(({ record }) => record.protocolHistory);
  const found = async id => (await storedPhases()).find(({ record }) => record.protocolHistory.id === id);
  const openHistory = async page => {
    await visit(page, "/os/today");
    await button(page, "Protocol").click();
    const box = page.locator(".os-habit-session");
    const phases = button(box, "Phases");
    const past = box.locator(".os-protocol-past-head");
    await expect(phases.or(past).first()).toBeVisible(wait);
    if (await phases.isVisible()) await phases.click();
    await expect(past).toBeVisible(wait);
    await past.click();
    return box;
  };
  const confirmImport = async (history, count) => {
    await button(history, save).click();
    const confirmation = history.getByRole("region", { name: "Save older phases", exact: true });
    await expect(confirmation.getByText(new RegExp(`Save ${count} older phases? to Shared Task Test.*ID ending ${ownerId.slice(-8)}`))).toBeVisible(wait);
    return confirmation;
  };

  let blocked = true;
  let lostReply;
  let exactRetry = false;
  const blockAll = route => route.abort();
  await expect(button(await openHistory(one), save)).toBeVisible(wait);
  await expect(button(await openHistory(two), save)).toBeVisible(wait);
  await two.route("**" + syncPath, blockAll);
  await one.route("**" + syncPath, async route => {
    if (blocked) return route.abort();
    const operation = route.request().postDataJSON().operation;
    if (operation?.record?.protocolHistory?.id !== "older-ended") return route.continue();
    if (!lostReply) {
      const response = await route.fetch();
      assert.equal(response.status(), 200);
      assert.deepEqual(await response.json(), { status: "accepted", operationId: operation.id, revision: 1 });
      lostReply = operation;
      return route.abort();
    }
    if (operation.id !== lostReply.id) return route.continue();
    assert.deepEqual(operation, lostReply);
    const response = await route.fetch();
    assert.deepEqual(await response.json(), { status: "accepted", operationId: operation.id, revision: 1 });
    exactRetry = true;
    return route.fulfill({ response });
  });

  let first = await openHistory(one);
  await expect(first.getByRole("heading", { name: "A saved older phase", exact: true })).toBeVisible(wait);
  await expect(first.getByText("An archived older phase", { exact: true })).toHaveCount(0);
  const canceled = await confirmImport(first, 3);
  await button(canceled, "Cancel").click();
  await expect(button(first, "Confirm save")).toHaveCount(0);
  await expect(first.getByText(/waiting to sync/)).toHaveCount(0);
  assert.deepEqual(await heads(), []);
  await button(await confirmImport(first, 3), "Confirm save").click();
  await expect(first.getByText(/3 phases waiting to sync/)).toBeVisible(wait);

  const second = await openHistory(two);
  await button(await confirmImport(second, 1), "Confirm save").click();
  await expect(second.getByText(/1 phase waiting to sync/)).toBeVisible(wait);
  first = await openHistory(one);
  await expect(first.getByText(/3 phases waiting to sync/)).toBeVisible(wait);
  await expect(first.getByRole("heading", { name: "A saved older phase", exact: true })).toBeVisible(wait);
  assert.deepEqual(await heads(), []);

  blocked = false;
  await expect.poll(() => exactRetry, wait).toBe(true);
  await expect.poll(async () => (await storedPhases()).length, wait).toBe(3);
  const [{ record, revision }] = await storedPhases();
  assert.equal(revision, 1);
  const duplicate = await exchange({ id: randomUUID(), baseRevision: 0, record });
  assert.equal(duplicate.status, 200);
  assert.equal((await duplicate.json()).status, "history-exists");
  assert.equal((await wrongOwner({ id: randomUUID(), baseRevision: 0, record })).status, 403);
  assert.deepEqual((await storedPhases()).map(({ record }) => record.protocolHistory.id).sort(),
    ["older-archived", "older-ended", "older-undated"]);
  const saved = (await found("older-ended")).record.protocolHistory;
  assert.equal(saved.run.startDateKey, "2025-09-01");
  assert.deepEqual(saved.termVersions, {});
  assert.equal(Object.values(saved.seals)[0].terms[0].text, "Original sealed words");
  assert.equal(Object.values(saved.completions)[0].text, "Original sealed words");
  assert.equal((await found("older-undated")).record.protocolHistory.run.startDateKey, null);
  const local = await one.evaluate(key => JSON.parse(localStorage.getItem(key)).state.protocol.runs, CIRCLE_OS_STORAGE_KEY + ":account:" + ownerId);
  assert.equal(local["device-running"].status, "active");
  assert.equal(local["device-draft"].status, "draft");

  await two.unroute("**" + syncPath, blockAll);
  await expect(second.getByText(/1 competing phase copy kept on this device/)).toBeVisible(wait);
  await expect(second.getByRole("heading", { name: "A saved older phase", exact: true })).toBeVisible(wait);
  const competing = await two.evaluate(ownerId => new Promise((resolve, reject) => {
    const open = indexedDB.open(`circle-shared-task-sync:account:${ownerId}`);
    open.onerror = () => reject(open.error);
    open.onsuccess = () => {
      const db = open.result;
      const read = db.transaction("records").objectStore("records").get("ledger");
      read.onerror = () => { db.close(); reject(read.error); };
      read.onsuccess = () => {
        db.close();
        resolve(read.result["protocol-phase:older-ended"].competing.map(copy => copy.protocolHistory.run.name));
      };
    };
  }), ownerId);
  assert.deepEqual(competing, ["Different copy from another phone"]);

  const laterDevice = await fresh(protocolHistoryFixture(true));
  const laterHistory = await openHistory(laterDevice);
  await expect(laterHistory.getByText(/1 competing phase copy kept on this device/)).toBeVisible(wait);
  await expect(laterHistory.getByRole("heading", { name: "A saved older phase", exact: true })).toBeVisible(wait);
  await expect(button(laterHistory, save)).toHaveCount(0);
  await laterDevice.context().close();

  const restoredPage = await fresh();
  const restored = await openHistory(restoredPage);
  await expect(restored.getByRole("heading", { name: "A saved older phase", exact: true })).toBeVisible(wait);
  await expect(restored.getByText("Original sealed words", { exact: true })).toBeVisible(wait);
  await expect(restored.getByText("Earlier wording unavailable", { exact: true }).first()).toBeVisible(wait);
  const undated = restored.getByRole("article").filter({ hasText: "An undated older phase" });
  await expect(undated.getByText("Dates unavailable", { exact: true })).toBeVisible(wait);
  await expect(undated.getByRole("textbox")).toHaveCount(0);
  await expect(restored.getByText("An archived older phase", { exact: true })).toHaveCount(0);
  await expect(button(restored, save)).toHaveCount(0);
  const archive = button(second, "Remove phase record: A saved older phase");
  await archive.click();
  await archive.click();
  await expect.poll(async () => (await found("older-ended"))?.revision, wait).toBe(2);
  assert.ok((await found("older-ended")).record.protocolHistory.run.archivedAt);
  const stale = await exchange({ id: randomUUID(), baseRevision: 0, record: { protocolHistory: saved } });
  assert.equal(stale.status, 200);
  assert.equal((await stale.json()).status, "conflict");
  const afterArchivePage = await fresh();
  const afterArchive = await openHistory(afterArchivePage);
  await expect(afterArchive.getByRole("heading", { name: "An undated older phase", exact: true })).toBeVisible(wait);
  await expect(afterArchive.getByText("A saved older phase", { exact: true })).toHaveCount(0);
  await afterArchivePage.context().close();
  const isolated = await openHistory(control);
  await expect(isolated.getByText("Finished and stopped phases will stay here.")).toBeVisible(wait);
  await expect(button(isolated, save)).toHaveCount(0);
  assert.deepEqual(await otherHeads(), []);

  assert.equal(rollback(), "1");
  assert.equal(rollback(), "0");
  const replay = await exchange(lostReply);
  assert.equal(replay.status, 200);
  assert.deepEqual(await replay.json(), { status: "history-revoked", phaseId: lostReply.record.protocolHistory.id });
  assert.deepEqual((await storedPhases()).map(({ record }) => record.protocolHistory.id).sort(),
    ["older-archived", "older-undated"]);
  const firstAfterRollback = await openHistory(one);
  const secondAfterRollback = await openHistory(two);
  await expect(firstAfterRollback.getByRole("heading", { name: "A saved older phase", exact: true })).toBeVisible(wait);
  await expect(secondAfterRollback.getByRole("heading", { name: "Different copy from another phone", exact: true })).toBeVisible(wait);
  const freshAfterRollback = await openHistory(await fresh());
  for (const history of [restored, freshAfterRollback]) {
    await expect(history.getByText(/older phase import was undone/)).toBeVisible(wait);
    await expect(history.getByRole("heading", { name: "An undated older phase", exact: true })).toBeVisible(wait);
    await expect(history.getByRole("heading", { name: "A saved older phase", exact: true })).toHaveCount(0);
  }
}

async function verifyProtocol(one, two, control, heads, otherHeads, fresh) {
  const firstName = "One quiet day";
  const secondName = "Three quiet days";
  const term = "Read a page";
  const changed = "Read two pages";
  const open = async page => {
    await visit(page, "/os/today");
    await button(page, "Protocol").click();
    const box = page.locator(".os-habit-session");
    await expect(box).toBeVisible(wait);
    return box;
  };
  const draft = async (page, name, days) => {
    const box = await open(page);
    await button(box, "Start a phase").click();
    await box.getByRole("textbox", { name: "Protocol name" }).fill(name);
    await button(box, days + " days").click();
    await button(box, "Add a non-negotiable").click();
    await box.locator(".os-protocol-block-edit").fill(term);
    await box.locator(".os-protocol-block-edit").blur();
    return box;
  };
  const phase = async name => (await heads()).find(({ record }) => record.protocolPhase?.run.name === name);
  const block = route => route.abort();
  let blocked = true;
  await two.route("**" + syncPath, block);
  const retryObserved = await interceptProtocolStart(one, () => blocked);

  const first = await draft(one, firstName, 1);
  assert.deepEqual(await heads(), []);
  await button(first, "Begin 1 day").or(button(first, "Begin 1 days")).click();
  await expect(button(first, "Keep: " + term)).toBeVisible(wait);
  const competing = await draft(two, "Competing phase", 1);
  await button(competing, "Begin 1 day").or(button(competing, "Begin 1 days")).click();
  await expect(button(competing, "Keep: " + term)).toBeVisible(wait);
  const ownerPhase = await open(one);
  await expect(ownerPhase.getByText(firstName, { exact: true })).toBeVisible(wait);
  assert.deepEqual(await heads(), []);
  blocked = false;
  await expect.poll(retryObserved, wait).toBe(true);
  await expect.poll(async () => (await phase(firstName))?.revision, wait).toBe(1);
  await two.unroute("**" + syncPath, block);
  await expect(competing.getByText(firstName, { exact: true })).toBeVisible(wait);
  await expect(competing.getByText("Competing phase", { exact: true })).toHaveCount(0);
  await button(competing, "Keep: " + term).click();
  await expect(button(ownerPhase, "Undo: " + term)).toBeVisible(wait);
  await button(ownerPhase, "Undo: " + term).click();
  await expect(button(competing, "Keep: " + term)).toBeVisible(wait);
  await button(competing, "Keep: " + term).click();
  await button(competing, "Completed today").click();
  await expect.poll(async () => (await phase(firstName))?.record.protocolPhase.run.status, wait).toBe("completed");
  const { protocolPhase: finished } = (await phase(firstName)).record;
  assert.equal(Object.values(finished.seals)[0].terms[0].text, term);
  await expect(button(ownerPhase, "Start a phase")).toBeVisible(wait);

  const many = await draft(one, secondName, 3);
  await button(many, "Begin 3 days").click();
  await button(many, "Keep: " + term).click();
  await button(many, "Completed today").click();
  await expect.poll(async () => {
    const saved = await phase(secondName);
    return Object.values(saved?.record.protocolPhase.seals ?? {})[0]?.sealed;
  }, wait).toBe(true);
  await open(one);
  await button(many, "Edit").click();
  const edit = many.getByRole("textbox", { name: "Edit Non-negotiable: " + term });
  await edit.fill(changed);
  await edit.blur();
  await button(many, "Done").click();
  await expect(button(many, "Undo: " + term)).toBeVisible(wait);
  await expect.poll(async () => {
    const saved = (await phase(secondName))?.record.protocolPhase;
    return Object.values(saved?.termVersions ?? {}).map(version => version.terms[0].text).sort();
  }, wait).toEqual([term, changed].sort());
  const record = (await phase(secondName)).record.protocolPhase;
  assert.equal(Object.values(record.seals)[0].terms[0].text, term);
  await two.addInitScript(() => {
    const RealDate = Date;
    window.Date = class extends RealDate {
      constructor(...args) { super(...(args.length ? args : [RealDate.now() + 86_400_000])); }
    };
  });
  const nextDay = await open(two);
  await expect(button(nextDay, "Keep: " + changed)).toBeVisible(wait);
  await button(nextDay, "Edit").click();
  await button(nextDay, "End").click();
  await button(nextDay, "Tap again").click();
  await expect.poll(async () => (await phase(secondName))?.record.protocolPhase.run.status, wait).toBe("ended");
  const history = await open(hostedProtocol ? await fresh() : one);
  await history.locator(".os-protocol-past-head").click();
  await expect(history.getByText(firstName, { exact: true })).toBeVisible(wait);
  await expect(history.getByText(secondName, { exact: true })).toBeVisible(wait);
  await expect(button(await open(control), "Start a phase")).toBeVisible(wait);
  assert.deepEqual(await otherHeads(), []);
}

async function verifyTemplate(one, two, control, heads, otherHeads, ownerId) {
  const { template, question, sourceId: localSource } = routineSyncFixture();
  const sourceId = hostedTemplateId ?? localSource;
  const path = `/os/catalog/read?id=${sourceId}&version=2`;
  const habit = template.items[0].action;
  const task = template.items[1].action;
  const first = "I want a calmer morning";
  const second = "I want to slow down at night";
  const block = route => route.abort();
  let blocked = true;
  let dropped = false;
  let droppedAdoption;
  let retried = false;
  if (!hostedTemplateId) {
    for (const page of [one, two]) {
      await page.route(`**/os/catalog?id=${sourceId}&version=2`, route => route.fulfill({ json: { version: 2, content: { template } } }));
    }
  }
  await two.route("**" + syncPath, block);
  await one.route("**" + syncPath, async route => {
    if (blocked) return route.abort();
    const operation = route.request().postDataJSON().operation;
    if (hostedTemplateId && droppedAdoption && operation?.id === droppedAdoption.id) {
      assert.deepEqual(operation, droppedAdoption);
      const response = await route.fetch();
      assert.equal(response.status(), 200);
      assert.deepEqual(await response.json(), { status: "accepted", operationId: operation.id, revision: 1 });
      retried = true;
      return route.fulfill({ response });
    }
    if (dropped || !operation?.record?.group) return route.continue();
    const response = await route.fetch();
    assert.equal(response.status(), 200);
    dropped = true;
    droppedAdoption = operation;
    await route.abort();
  });
  async function preview(page, answer) {
    await visit(page, path);
    await button(page, "Open Begin").click();
    await page.getByRole("textbox", { name: question.question, exact: true }).fill(answer);
    await button(page, "Continue").click();
    await expect(button(page, "Add to Routine")).toBeVisible(wait);
  }
  for (const [page, answer] of [[one, first], [two, second]]) {
    await preview(page, answer);
    assert.deepEqual(await heads(), []);
    await button(page, "Add to Routine").click();
    await expect(button(page, "Mark done: " + habit)).toBeVisible(wait);
  }
  await expect(button(await openRoutine(one), "Complete task: " + task)).toBeVisible(wait);
  blocked = false;
  const groups = async () => (await heads()).filter(({ record }) => record.group);
  await expect.poll(async () => (await groups()).length, wait).toBe(1);
  await expect.poll(() => dropped, wait).toBe(true);
  if (hostedTemplateId) await expect.poll(() => retried, wait).toBe(true);
  const group = (await groups())[0].record.group;
  assert.equal(group.version, 2);
  assert.equal(group.answers[0].value, first);
  assert.equal(group.schedule.days, 21);
  await two.unroute("**" + syncPath, block);
  const routine = await openRoutine(two);
  const habitId = group.records.find(item => item.kind === "habit").id;
  const source = routine.locator(".os-repeated-habit")
    .filter({ has: two.locator(`[data-inline-editor-id="${habitId}"]`) })
    .locator(`summary[aria-label="Template source: ${template.title}"]`);
  await source.click();
  await expect(routine.getByText(first, { exact: true })).toBeVisible(wait);
  await expect(routine.getByText(second, { exact: true })).toHaveCount(0);
  await expect(button(routine, "Mark done: " + habit)).toHaveCount(1);
  await expect.poll(() => two.evaluate(async owner => {
    const name = `circle-shared-task-sync:account:${owner}`;
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(name);
      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        const db = request.result;
        const read = db.transaction("records").objectStore("records").get("ledger");
        read.onsuccess = () => { db.close(); resolve(Object.values(read.result).flatMap(entry => entry.competing ?? [])
          .find(record => record.group)?.group.answers[0].value); };
        read.onerror = () => { db.close(); reject(read.error); };
      };
    });
  }, ownerId), wait).toBe(second);
  await button(routine, "Mark done: " + habit).click();
  await button(routine, "Complete task: " + task).click();
  const checks = async () => (await heads()).flatMap(({ record }) => [record.habitCheck ?? record.completion].filter(Boolean));
  await expect.poll(async () => (await checks()).map(check => check.completed), wait).toEqual([true, true]);
  const record = await openRoutine(one);
  await button(record, "Record").click();
  await button(record, "Undo: " + habit).click();
  await button(record, "Undo task: " + task).click();
  await expect.poll(async () => (await checks()).map(check => check.completed), wait).toEqual([false, false]);
  await button(await openRoutine(one), "Clear habit: " + habit).click();
  await expect.poll(async () => (await heads()).find(({ record }) => record.habit)?.record.habit.status, wait).toBe("archived");
  await expect(button(await openRoutine(two), "Complete task: " + task)).toHaveCount(1, wait);
  await expect(button(two, "Mark done: " + habit)).toHaveCount(0, wait);
  await expect(button(await openRoutine(control), "Complete task: " + task)).toHaveCount(0);
  assert.deepEqual(await otherHeads(), []);
  assert.equal((await groups()).length, 1);
  if (hostedTemplateId) {
    assert.equal(group.id, sourceId);
    const priorChecks = await checks();
    assert.equal(priorChecks.length, 2);
    await button(await openRoutine(two), "Clear task: " + task).click();
    const taskId = group.records.find(item => item.kind === "task").id;
    await expect.poll(async () => (await heads()).find(({ record }) => record.task?.id === taskId)?.record.task.status, wait).toBe("archived");
    const freshAnswer = "I want another quiet start";
    await preview(two, freshAnswer);
    assert.equal((await groups()).length, 1);
    await button(two, "Add to Routine").click();
    await expect.poll(async () => (await groups()).length, wait).toBe(2);
    const savedGroups = (await groups()).map(({ record }) => record.group);
    const freshGroup = savedGroups.find(value => value.operationId !== group.operationId);
    assert.equal(freshGroup.answers[0].value, freshAnswer);
    assert.equal(freshGroup.version, 2);
    assert.deepEqual(savedGroups.find(value => value.operationId === group.operationId), group);
    assert.deepEqual(await checks(), priorChecks);
    await expect(button(await openRoutine(one), "Complete task: " + task)).toHaveCount(1, wait);
    await expect(button(one, "Mark done: " + habit)).toHaveCount(1, wait);
    assert.deepEqual(await otherHeads(), []);
    console.log("PASS hosted Routine template adoption and fresh re-adoption");
  }
}

async function openSteps(week) {
  const goal = week.getByRole("region", { name: goalWords, exact: true });
  await expect(goal).toBeVisible(wait);
  const show = button(goal, "Show steps for " + goalWords);
  if (await show.isVisible()) await show.click();
  return goal;
}

async function addStep(goal, words) {
  await button(goal, "+ Add step").click();
  const editor = goal.getByRole("textbox", { name: "One step toward this goal" }).last();
  await editor.fill(words);
  await editor.blur();
}

async function competingTaskText(page, ownerId, taskId) {
  return page.evaluate(({ ownerId, taskId }) => new Promise((resolve, reject) => {
    const connection = indexedDB.open("circle-shared-task-sync:account:" + ownerId);
    connection.onerror = () => reject(connection.error);
    connection.onsuccess = () => {
      const db = connection.result;
      const request = db.transaction("records").objectStore("records").get("ledger");
      request.onsuccess = () => {
        db.close();
        resolve(request.result?.[taskId]?.competing?.map(copy => copy.task.text) ?? []);
      };
      request.onerror = () => { db.close(); reject(request.error); };
    };
  }), { ownerId, taskId });
}

test(historyImportOnly ? "local Supabase: older Protocol history import across sessions" : hostedProtocol ? `hosted Supabase: Protocol ${protocolTemplateOnly ? "Explore template" : "direct"} starts across sessions` : hostedReview ? "hosted Supabase: completed Week review sync across sessions" : hostedTemplateId ? "hosted Supabase: Routine template adoption and re-adoption" : hostedHabits ? "hosted Supabase: Routine and Imprint habits with task regressions" : hostedRoutine ? "hosted Supabase: Week regression and standalone Routine task sync" : confirmedTestOrigin ? "hosted Supabase: one Week step syncs across Routine and Week" : protocolTemplateOnly ? "local Supabase: Protocol template starts sync across sessions" : protocolOnly ? "local Supabase: Protocol phases sync across sessions" : reviewOnly ? "local Supabase: completed Week review sync across sessions" : templateOnly ? "local Supabase: Routine template sync across sessions" : "local Supabase: Week steps, Routine tasks and habits sync across sessions", {
  skip: !appOrigin && "Set CIRCLE_SHARED_TASK_TEST_APP and the Supabase test variables",
  timeout: 600_000,
}, async () => {
  const loopback = /^http:\/\/(?:127\.0\.0\.1|localhost):\d+$/;
  assert.match(appOrigin, loopback);
  if (historyImportOnly) assert.ok(!confirmedTestOrigin, "History import is verified only on disposable localhost Supabase");
  if (hostedRoutine) assert.ok(confirmedTestOrigin, "Confirm the isolated hosted test origin");
  if (hostedTemplateId) {
    assert.ok(confirmedTestOrigin && templateOnly && !hostedRoutine, "Use the isolated hosted template rehearsal");
    assert.match(hostedTemplateId, /^synthetic-routine-[a-z0-9-]+$/);
  }
  if (confirmedTestOrigin) {
    assert.match(confirmedTestOrigin, /^https:\/\/[a-z0-9]{20}\.supabase\.co$/);
    assert.equal(supabaseOrigin, confirmedTestOrigin);
    assert.ok(!templateOnly || hostedTemplateId);
    if (hostedProtocol) {
      assert.ok(protocolOnly !== protocolTemplateOnly && !reviewOnly && !templateOnly && !hostedRoutine);
      if (protocolTemplateOnly) assert.match(hostedProtocolTemplateId ?? "", /^synthetic-protocol-[a-z0-9-]+$/);
    }
    assert.ok(!hostedReview || (!templateOnly && !hostedRoutine), "Use the dedicated hosted Week review rehearsal");
    assert.ok(!withImprint || hostedHabits || hostedTemplateId || hostedReview || hostedProtocol,
      "Use a supported hosted rehearsal for the Imprint fixture");
  } else {
    assert.match(supabaseOrigin ?? "", loopback);
  }
  assert.ok(publicKey && (adminKey || (confirmedTestOrigin && hostedAccounts)),
    "Provide a publishable key and disposable account fixtures or a test admin key");
  const accounts = confirmedTestOrigin && hostedAccounts ? JSON.parse(hostedAccounts) : null;
  if (accounts) {
    assert.equal(accounts.length, 2);
    assert.notEqual(accounts[0].id, accounts[1].id);
    for (const { email, id, password } of accounts) {
      assert.match(email, /^shared-task-[a-z0-9-]+@example\.test$/);
      assert.match(id, /^[0-9a-f-]{36}$/);
      assert.ok(password);
    }
  }
  const options = { auth: { autoRefreshToken: false, persistSession: false } };
  const admin = accounts ? null : createClient(supabaseOrigin, adminKey, options);
  const accountIds = [];
  let browser;
  let phase = "sign-in and account isolation";
  const setupWords = "Read one page before bed";
  const imprint = withImprint ? await generateReliefFixture() : null;

  async function account(fixture) {
    const email = fixture?.email ?? `shared-task-${randomUUID()}@example.test`;
    const password = fixture?.password ?? randomUUID();
    let id = fixture?.id;
    if (!fixture) {
      const created = await admin.auth.admin.createUser({ email, password, email_confirm: true });
      assert.ok(!created.error, created.error?.message);
      id = created.data.user.id;
      accountIds.push(id);
    }
    const client = createClient(supabaseOrigin, publicKey, options);
    const login = await client.auth.signInWithPassword({ email, password });
    assert.ok(!login.error, login.error?.message);
    assert.equal(login.data.user.id, id);
    if (imprint) {
      const { draft, art } = imprint;
      const setup = await client.rpc("circle_imprint_setup", { owner: id, operation: {
        id: randomUUID(), baseRevision: 0, kind: "complete",
        draft: { ...draft, feelingSaved: true, feelingAttribution: {
          day: "2026-12-03", timeZone: "UTC", at: "2026-12-03T12:00:00Z",
        }, habit: { ...draft.habit, confirmed: { action: setupWords, cue: "Before bed" } } },
        artwork: { ...art, coordinates: art.coordinates.toString("base64") },
      } });
      assert.ok(!setup.error, setup.error?.message);
      assert.equal(setup.data.status, "accepted");
    }
    return { id, email, password, token: login.data.session.access_token };
  }

  function exchange(account, owner = account.id, operation = null) {
    return fetch(appOrigin + syncPath, {
      method: "POST",
      headers: { Authorization: "Bearer " + account.token, "Content-Type": "application/json" },
      body: JSON.stringify({ owner, operation }),
      signal: AbortSignal.timeout(45_000),
    });
  }

  async function heads(account) {
    const response = await exchange(account);
    assert.equal(response.status, 200);
    return response.json();
  }

  try {
    const owner = await account(accounts?.[0]);
    const other = await account(accounts?.[1]);
    let historyOperator;
    if (historyImportOnly) {
      const container = process.env.CIRCLE_SHARED_TASK_TEST_HISTORY_DB_CONTAINER;
      assert.match(container ?? "", /^supabase_db_[A-Za-z0-9_-]+$/, "Name the disposable local Supabase database container");
      assert.match(owner.id, /^[0-9a-f-]{36}$/);
      const batch = randomUUID();
      const sql = statement => execFileSync("docker", ["exec", "-i", container, "psql", "-U", "postgres", "-d", "postgres", "-v", "ON_ERROR_STOP=1", "-At"],
        { input: statement, encoding: "utf8" }).trim();
      sql(`insert into circle_private.protocol_history_approval (owner_id, phase_id, batch_id) values
        ('${owner.id}', 'older-ended', '${batch}'),
        ('${owner.id}', 'older-undated', '${randomUUID()}'),
        ('${owner.id}', 'older-archived', '${randomUUID()}');`);
      historyOperator = () => sql(`select circle_private.rollback_protocol_history('${owner.id}','${batch}');`);
    }
    assert.deepEqual(await heads(owner), []);
    const forbidden = await exchange(other, owner.id);
    assert.equal(forbidden.status, 403);
    const seed = createEmptyState();
    const { chapters } = JSON.parse(await readFile(new URL("../app/os/chapters/published/index.json", import.meta.url), "utf8"));
    for (const chapter of chapters) {
      const run = createChapterRun(chapter);
      seed.chapters.runs[chapterRunId(chapter)] = { ...run, status: "completed", completedAt: new Date().toISOString() };
    }
    browser = await chromium.launch({ channel: process.env.CIRCLE_TEST_BROWSER_CHANNEL });

    async function signIn(account, timezoneId = "Asia/Bangkok", protocol = seed.protocol) {
      const context = await browser.newContext({
        viewport: { width: 390, height: 844 }, timezoneId,
        reducedMotion: "reduce", serviceWorkers: "block",
      });
      await context.route("**/*", route => [appOrigin, supabaseOrigin].includes(new URL(route.request().url()).origin)
        ? route.continue() : route.abort());
      await context.addInitScript(({ origin, key, state }) => {
        if (location.origin === origin && !localStorage.getItem(key)) {
          localStorage.setItem(key, JSON.stringify({ state, savedAt: new Date().toISOString() }));
        }
      }, { origin: appOrigin, key: CIRCLE_OS_STORAGE_KEY + ":account:" + account.id, state: { ...seed, protocol } });
      const page = await context.newPage();
      page.setDefaultTimeout(wait.timeout);
      await visit(page, "/os");
      await page.getByLabel("Email", { exact: true }).fill(account.email, { timeout: 45_000 });
      await page.getByLabel("Password", { exact: true }).fill(account.password);
      await button(page, "Sign in").click();
      const alias = page.getByRole("textbox", { name: "Alias", exact: true });
      const today = page.getByRole("link", { name: "Today", exact: true });
      await expect(alias.or(today).first()).toBeVisible(wait);
      if (await alias.isVisible()) {
        await alias.fill("Shared Task Test");
        await button(page, "Continue").click();
        await expect(today).toBeVisible(wait);
      }
      return page;
    }

    const one = await signIn(owner, "Asia/Bangkok", historyImportOnly ? protocolHistoryFixture() : seed.protocol);
    const two = await signIn(owner, "Asia/Bangkok", historyImportOnly ? protocolHistoryFixture(true) : seed.protocol);
    const control = await signIn(other);
    if (historyImportOnly) {
      phase = "Protocol history preview, explicit import, retry, conflict, recovery and archive";
      await verifyProtocolHistoryImport(one, two, control, {
        fresh: protocol => signIn(owner, "Asia/Bangkok", protocol), heads: () => heads(owner), otherHeads: () => heads(other),
        exchange: operation => exchange(owner, owner.id, operation), wrongOwner: operation => exchange(other, owner.id, operation),
        ownerId: owner.id, rollback: historyOperator,
      });
      return;
    }
    if (protocolTemplateOnly) {
      phase = "Protocol template Start, competing copy, fixed terms and seals";
      await verifyProtocolTemplate(one, two, control, () => heads(owner), () => heads(other), owner.id, () => signIn(owner));
      return;
    }
    if (protocolOnly) {
      phase = "Protocol draft, sealing, prospective wording and history";
      await verifyProtocol(one, two, control, () => heads(owner), () => heads(other), () => signIn(owner));
      return;
    }
    if (reviewOnly) {
      phase = "Week review finish, retry, conflict and History";
      await verifyWeekReview(one, two, control, () => signIn(owner), () => heads(owner), () => heads(other), owner.id,
        protocol => signIn(other, "Asia/Bangkok", protocol), other.id);
      return;
    }
    if (templateOnly) {
      phase = "Routine template adoption, retry and cross-session records";
      await verifyTemplate(one, two, control, () => heads(owner), () => heads(other), owner.id);
      return;
    }
    phase = "Week step creation, completion and offline retry";
    const week = await openWeek(one);
    await button(week, "+ Add goal").click();
    const goalEditor = week.getByRole("textbox", { name: "Goal for this week" });
    await goalEditor.fill(goalWords);
    await goalEditor.blur();
    const goal = await openSteps(week);
    await button(goal, "+ Add step").click();
    await goal.getByRole("textbox", { name: "One step toward this goal" }).blur();
    await expect(goal.getByRole("textbox", { name: "One step toward this goal" })).toHaveCount(0);
    assert.deepEqual(await heads(owner), []);

    await addStep(goal, firstWords);
    await expect.poll(async () => (await heads(owner)).length, wait).toBe(1);
    const [{ record: original }] = await heads(owner);
    assert.equal(original.task.id, original.step.taskId);
    if (confirmedTestOrigin) {
      const attempt = await exchange(other, owner.id, { id: randomUUID(), baseRevision: 1, record: original });
      assert.equal(attempt.status, 403);
    }
    const remoteGoal = await openSteps(await openWeek(two));
    await expect(button(remoteGoal, "Complete step: " + firstWords)).toHaveCount(1, wait);
    const routine = await openRoutine(two);
    await button(routine, "Complete task: " + firstWords).click();
    await expect.poll(async () => (await heads(owner))[0]?.record.task.status, wait).toBe("completed");
    const [{ record: finished }] = await heads(owner);
    assert.equal(finished.task.id, original.task.id);
    assert.equal(finished.task.completionSnapshot.text, firstWords);
    const day = finished.task.completionSnapshot.dateKey;

    if (confirmedTestOrigin) {
      const [head] = await heads(owner);
      // Completed rows are read-only in the app. Exercise a later received
      // revision through the same authenticated route and verify both histories.
      const record = { ...head.record, task: { ...head.record.task, text: "Read ten pages" } };
      const response = await exchange(owner, owner.id, { id: randomUUID(), baseRevision: head.revision, record });
      assert.equal(response.status, 200);
      assert.equal((await response.json()).status, "accepted");
    }

    for (const page of [one, two]) {
      const routinePage = await openRoutine(page);
      await button(routinePage, "Record").click();
      await expect(button(routinePage.getByRole("region", { name: "Habit record" }), "Undo task: " + firstWords)).toBeVisible(wait);
      await button(await openWeek(page), "History").click();
      const dayRow = page.locator(`.os-week-history-day[aria-label="Records for ${day}"]`);
      await dayRow.locator("summary").first().click();
      await dayRow.locator(".os-week-history-goal summary").filter({ hasText: goalWords }).click();
      await expect(dayRow.getByText(firstWords, { exact: true })).toBeVisible(wait);
    }

    const undoRoutine = await openRoutine(two);
    await button(undoRoutine, "Record").click();
    await button(undoRoutine, "Undo task: " + firstWords).click();
    await expect.poll(async () => (await heads(owner))[0]?.record.task.status, wait).toBe("open");
    assert.equal((await heads(owner))[0].record.task.id, original.task.id);
    for (const page of [one, two]) {
      await expect(button(await openSteps(await openWeek(page)), "Complete step: " +
        (confirmedTestOrigin ? "Read ten pages" : firstWords))).toHaveCount(1, wait);
    }

    const blockSync = route => route.abort();
    await one.route("**" + syncPath, blockSync);
    await addStep(await openSteps(await openWeek(one)), offlineWords);
    await expect(button(one, "Complete step: " + offlineWords)).toBeVisible(wait);
    await expect(button(await openSteps(await openWeek(one)), "Complete step: " + offlineWords)).toBeVisible(wait);
    assert.equal((await heads(owner)).length, 1);
    await expect(button(two, "Complete step: " + offlineWords)).toHaveCount(0);
    let dropped;
    let retried = false;
    if (confirmedTestOrigin) {
      await one.reload();
      await expect(button(await openSteps(await openWeek(one)), "Complete step: " + offlineWords)).toBeVisible(wait);
      await one.route("**" + syncPath, async route => {
        const operation = route.request().postDataJSON()?.operation;
        if (!operation) return route.fallback();
        if (dropped) {
          assert.deepEqual(operation, dropped);
          retried = true;
          return route.fallback();
        }
        dropped = operation;
        assert.equal((await route.fetch()).status(), 200);
        await route.abort();
      });
    }
    await one.unroute("**" + syncPath, blockSync);
    await expect.poll(async () => (await heads(owner)).length, wait).toBe(2);
    await expect(button(await openSteps(await openWeek(two)), "Complete step: " + offlineWords)).toHaveCount(1, wait);
    const controlWeek = await openWeek(control);
    await expect(controlWeek.getByRole("region", { name: goalWords, exact: true })).toHaveCount(0);
    assert.deepEqual(await heads(other), []);
    if (confirmedTestOrigin) {
      await expect.poll(() => retried, wait).toBe(true);
      assert.equal((await heads(owner)).filter(({ record }) => record.task.text === offlineWords).length, 1);
      await one.unrouteAll({ behavior: "wait" });
      const staleEdit = "Read a different chapter";
      const winningEdit = "Read chapter two";
      await one.route("**" + syncPath, blockSync);
      const editStep = (page, text) => page.locator(".os-week-step")
        .filter({ has: button(page, "Complete step: " + text) })
        .getByRole("textbox", { name: "One step toward this goal" });
      await openSteps(await openWeek(one));
      await editStep(one, offlineWords).fill(staleEdit);
      await editStep(one, staleEdit).blur();
      await expect(button(one, "Complete step: " + staleEdit)).toBeVisible(wait);
      await editStep(two, offlineWords).fill(winningEdit);
      await editStep(two, winningEdit).blur();
      const accepted = async () => (await heads(owner)).find(({ record }) => record.task.text === winningEdit);
      await expect.poll(async () => (await accepted())?.revision, wait).toBe(2);
      const taskId = (await accepted()).record.task.id;
      await one.unroute("**" + syncPath, blockSync);
      await expect(button(one, "Complete step: " + winningEdit)).toBeVisible(wait);
      assert.deepEqual(await competingTaskText(one, owner.id, taskId), [staleEdit]);
      assert.deepEqual(await competingTaskText(two, owner.id, taskId), []);
      console.log("PASS hosted Week-to-Routine regression");
      if (!hostedRoutine) return;
    }

    if (imprint) {
      phase = "Imprint habit check and Undo";
      const setup = button(await openRoutine(one), "Mark done: " + setupWords);
      await expect(setup).toHaveCount(1, wait);
      await setup.click();
      const setupChecks = async () => (await heads(owner)).filter(({ record }) =>
        record.habitCheck?.habitId === "imprint-setup-habit-v1");
      await expect.poll(async () => (await setupChecks()).map(({ record }) => record.habitCheck.completed), wait).toEqual([true]);
      const restored = await openRoutine(two);
      await button(restored, "Record").click();
      await button(restored, "Undo: " + setupWords).click();
      await expect.poll(async () => (await setupChecks()).map(({ record }) => record.habitCheck.completed), wait).toEqual([false]);
      await expect(button(await openRoutine(one), "Mark done: " + setupWords)).toHaveCount(1, wait);
      if (hostedHabits) {
        assert.equal((await heads(owner)).some(({ record }) => record.habit?.id === "imprint-setup-habit-v1"), false);
        assert.equal((await setupChecks())[0].record.habitCheck.snapshot.action, setupWords);
        console.log("PASS hosted Imprint habit check and Undo");
      }
    }

    const routineWords = "Water the plants";
    phase = "standalone Routine task schedules and dated history";
    const renamedWords = "Water the porch plants";
    await Promise.all([one.context().close(), two.context().close(), control.context().close()]);
    const olderOne = await signIn(owner, "Pacific/Pago_Pago");
    const olderTwo = await signIn(owner, "Pacific/Pago_Pago");
    await olderOne.route("**" + syncPath, blockSync);
    const firstRoutine = await openRoutine(olderOne);
    await button(firstRoutine, "Add task").click();
    const draft = firstRoutine.getByRole("textbox", { name: "Edit task: New Task", exact: true });
    if (hostedRoutine) {
      await draft.blur();
      await expect(draft).toHaveCount(0);
      await button(firstRoutine, "Add task").click();
    }
    await draft.fill(routineWords);
    await firstRoutine.getByRole("textbox", { name: "Edit task: " + routineWords }).blur();
    await expect(button(await openRoutine(olderOne), "Complete task: " + routineWords)).toBeVisible(wait);
    const restoredRoutine = await openRoutine(olderTwo);
    const check = button(restoredRoutine, "Complete task: " + routineWords);
    await expect(check).toHaveCount(0);
    assert.equal((await heads(owner)).filter(({ record }) => record.task).length, 2);
    let routineRetry;
    let routineRetried = false;
    if (hostedRoutine) {
      await olderOne.route("**" + syncPath, async route => {
        const operation = route.request().postDataJSON()?.operation;
        if (!operation?.record?.task || operation.baseRevision !== 0) return route.fallback();
        if (routineRetry) {
          assert.deepEqual(operation, routineRetry);
          const reply = await route.fetch();
          assert.equal(reply.status(), 200);
          assert.deepEqual(await reply.json(), { status: "accepted", operationId: operation.id, revision: 1 });
          routineRetried = true;
          return route.fulfill({ response: reply });
        }
        routineRetry = operation;
        assert.equal((await route.fetch()).status(), 200);
        await route.abort();
      });
    }
    await olderOne.unroute("**" + syncPath, blockSync);
    await expect(check).toHaveCount(1, wait);
    if (hostedRoutine) {
      await expect.poll(() => routineRetried, wait).toBe(true);
      await olderOne.unrouteAll({ behavior: "wait" });
    }
    await check.click();
    const routineHead = async () => (await heads(owner)).find(({ record }) =>
      record.task && [routineWords, renamedWords].includes(record.task.text));
    await expect.poll(async () => (await routineHead())?.record.task.completionSnapshot?.text, wait).toBe(routineWords);
    const { record: standalone } = await routineHead();
    assert.equal(standalone.step, undefined);
    assert.equal(standalone.goal, undefined);
    await button(await openRoutine(olderOne), "Record").click();
    await button(firstRoutine, "Undo task: " + routineWords).click();
    await expect.poll(async () => (await routineHead())?.record.task.status, wait).toBe("open");

    const repeating = await openRoutine(olderOne);
    const taskRow = repeating.locator(".os-task-row").filter({ has: button(olderOne, "Complete task: " + routineWords) });
    await taskRow.getByText("Schedule", { exact: true }).click();
    await taskRow.getByLabel("Repeat").selectOption("ongoing");
    await expect.poll(async () => (await routineHead())?.record.task.schedule?.mode, wait).toBe("ongoing");
    const occurrences = async () => (await heads(owner)).flatMap(({ record }) =>
      record.completion?.taskId === standalone.task.id ? [record.completion] : []);
    await button(taskRow, "Complete task: " + routineWords).click();
    await expect.poll(async () => (await occurrences()).map(day => day.completed), wait).toEqual([true]);
    if (hostedRoutine) assert.equal((await routineHead()).record.task.id, standalone.task.id);

    await Promise.all([olderOne.context().close(), olderTwo.context().close()]);
    const laterOne = await signIn(owner, "Pacific/Kiritimati");
    const laterTwo = await signIn(owner, "Pacific/Kiritimati");
    const nextRoutine = await openRoutine(laterOne);
    const editor = nextRoutine.getByRole("textbox", { name: "Edit task: " + routineWords, exact: true });
    await editor.fill(renamedWords);
    await nextRoutine.getByRole("textbox", { name: "Edit task: " + renamedWords }).blur();
    const renamedRow = nextRoutine.locator(".os-task-row").filter({ has: button(laterOne, "Complete task: " + renamedWords) });
    await renamedRow.getByText("Schedule", { exact: true }).click();
    await renamedRow.getByLabel("Repeat").selectOption("daily");
    await expect.poll(async () => (await routineHead())?.record.task.schedule?.mode, wait).toBe("daily");
    await button(renamedRow, "Complete task: " + renamedWords).click();
    await expect.poll(async () => (await occurrences()).map(day => day.text), wait).toEqual([routineWords, renamedWords]);

    const secondRoutine = await openRoutine(laterTwo);
    await button(secondRoutine, "Record").click();
    await expect(secondRoutine.getByRole("region", { name: "Habit history" }).getByText(routineWords, { exact: true })).toBeVisible(wait);
    await button(secondRoutine, "Undo task: " + renamedWords).click();
    await expect.poll(async () => (await occurrences()).map(day => day.completed), wait).toEqual([true, false]);
    if (hostedRoutine) {
      const [earlier, later] = await occurrences();
      assert.notEqual(earlier.dateKey, later.dateKey);
      assert.equal(earlier.text, routineWords);
      const routineEdit = (page, text) => page.getByRole("textbox", { name: "Edit task: " + text, exact: true });
      const stale = "Water only the fern";
      const accepted = "Water the porch pots";
      await openRoutine(laterOne);
      await openRoutine(laterTwo);
      await laterOne.route("**" + syncPath, blockSync);
      await routineEdit(laterOne, renamedWords).fill(stale);
      await routineEdit(laterOne, stale).blur();
      await expect(routineEdit(laterOne, stale)).toBeVisible(wait);
      await routineEdit(laterTwo, renamedWords).fill(accepted);
      await routineEdit(laterTwo, accepted).blur();
      const acceptedHead = async () => (await heads(owner)).find(({ record }) => record.task?.id === standalone.task.id);
      await expect.poll(async () => (await acceptedHead())?.record.task.text, wait).toBe(accepted);
      await laterOne.unroute("**" + syncPath, blockSync);
      await expect(routineEdit(laterOne, accepted)).toBeVisible(wait);
      assert.deepEqual(await competingTaskText(laterOne, owner.id, standalone.task.id), [stale]);
      assert.deepEqual(await competingTaskText(laterTwo, owner.id, standalone.task.id), []);
      const head = await acceptedHead();
      assert.equal((await exchange(other, owner.id, { id: randomUUID(), baseRevision: head.revision, record: head.record })).status, 403);
      await button(await openRoutine(laterTwo), "Clear task: " + accepted).click();
      await expect.poll(async () => (await acceptedHead())?.record.task.status, wait).toBe("archived");
      assert.deepEqual(await occurrences(), [earlier, later]);
      assert.deepEqual(await heads(other), []);
      console.log("PASS hosted standalone Routine task sync");
      if (!hostedHabits) return;
    }

    const habitWords = "Walk around the block";
    phase = "Routine habit offline creation and lost response";
    const renamedHabit = "Walk around the park";
    const earlierHabitPage = await signIn(owner, "Pacific/Pago_Pago");
    const habitRoutine = await openRoutine(earlierHabitPage);
    const habitHead = async () => (await heads(owner)).find(({ record }) => record.habit);
    const editHabit = (surface, action) => surface.getByRole("textbox", { name: "Edit habit: " + action, exact: true });
    let blocked = true;
    let droppedReply = false;
    let droppedHabitSave;
    let retriedHabitSave = false;
    await earlierHabitPage.route("**" + syncPath, async route => {
      if (blocked) return route.abort();
      const operation = route.request().postDataJSON().operation;
      if (hostedHabits && droppedHabitSave && operation?.id === droppedHabitSave.id) {
        assert.deepEqual(operation, droppedHabitSave);
        const response = await route.fetch();
        assert.equal(response.status(), 200);
        assert.deepEqual(await response.json(), { status: "accepted", operationId: operation.id, revision: 1 });
        retriedHabitSave = true;
        return route.fulfill({ response });
      }
      if (droppedReply || !operation?.record.habit) return route.continue();
      const response = await route.fetch();
      assert.equal(response.status(), 200);
      droppedReply = true;
      droppedHabitSave = operation;
      await route.abort();
    });
    await button(habitRoutine, "New habit").click();
    await editHabit(habitRoutine, "New Habit").fill(habitWords);
    await habitRoutine.getByRole("textbox", { name: "When you do it: " + habitWords }).fill("After lunch");
    const identity = habitRoutine.getByRole("textbox", { name: "Who this makes you: " + habitWords });
    await identity.fill("I am active");
    await identity.blur();
    const afterReload = await openRoutine(earlierHabitPage);
    await expect(button(afterReload, "Mark done: " + habitWords)).toBeVisible(wait);
    assert.equal(await habitHead(), undefined);
    blocked = false;
    await expect.poll(async () => {
      const definition = (await habitHead())?.record.habit;
      return [definition?.action, definition?.cue, definition?.identity];
    }, wait).toEqual([habitWords, "After lunch", "I am active"]);
    assert.equal(droppedReply, true);
    if (hostedHabits) {
      await expect.poll(() => retriedHabitSave, wait).toBe(true);
      assert.equal((await heads(owner)).filter(({ record }) => record.habit?.action === habitWords).length, 1);
    }
    const { record: { habit: firstHabit }, revision: firstRevision } = await habitHead();
    assert.equal(firstHabit.cue, "After lunch");
    assert.equal(firstHabit.identity, "I am active");
    const habitChecks = async () => (await heads(owner)).flatMap(({ record }) =>
      record.habitCheck?.habitId === firstHabit.id ? [record.habitCheck] : []);
    const earlyRow = afterReload.locator(".os-repeated-habit").filter({ has: editHabit(earlierHabitPage, habitWords) });
    await earlyRow.getByText("Schedule", { exact: true }).click();
    await earlyRow.getByLabel("Repeat").selectOption("once");
    await expect.poll(async () => (await habitHead())?.record.habit.schedule?.mode, wait).toBe("once");
    assert.equal((await habitHead()).revision, firstRevision + 1);
    await earlyRow.getByLabel("Repeat").selectOption("ongoing");
    await expect.poll(async () => (await habitHead())?.record.habit.schedule?.mode, wait).toBe("ongoing");
    await button(earlyRow, "Mark done: " + habitWords).click();
    await expect.poll(async () => (await habitChecks()).map(check => check.completed), wait).toEqual([true]);

    const laterHabitRoutine = await openRoutine(laterOne);
    phase = "Routine habit rename, second day, Undo and archive";
    await editHabit(laterHabitRoutine, habitWords).fill(renamedHabit);
    await editHabit(laterHabitRoutine, renamedHabit).blur();
    const laterRow = laterHabitRoutine.locator(".os-repeated-habit").filter({ has: editHabit(laterOne, renamedHabit) });
    await laterRow.getByText("Schedule", { exact: true }).click();
    await laterRow.getByLabel("Repeat").selectOption("daily");
    await expect.poll(async () => (await habitHead())?.record.habit.schedule?.mode, wait).toBe("daily");
    await button(laterRow, "Mark done: " + renamedHabit).click();
    await expect.poll(async () => (await habitChecks()).map(check => check.snapshot.action), wait).toEqual([habitWords, renamedHabit]);
    const restoredHabits = await openRoutine(laterTwo);
    await button(restoredHabits, "Record").click();
    await expect(restoredHabits.getByRole("region", { name: "Habit history" }).getByText(habitWords, { exact: true })).toBeVisible(wait);
    await button(restoredHabits, "Undo: " + renamedHabit).click();
    await expect.poll(async () => (await habitChecks()).map(check => check.completed), wait).toEqual([true, false]);
    await button(await openRoutine(laterTwo), "Clear habit: " + renamedHabit).click();
    await expect.poll(async () => (await habitHead())?.record.habit.status, wait).toBe("archived");
    assert.deepEqual((await habitChecks()).map(check => check.completed), [true, false]);
    const otherRoutine = await openRoutine(await signIn(other));
    await expect(button(otherRoutine, "Mark done: " + renamedHabit)).toHaveCount(0);
    assert.deepEqual(await heads(other), []);
    if (hostedHabits) {
      const [earlier, later] = await habitChecks();
      assert.notEqual(earlier.dateKey, later.dateKey);
      assert.equal(earlier.snapshot.action, habitWords);
      const { record, revision } = await habitHead();
      assert.equal((await exchange(other, owner.id, { id: randomUUID(), baseRevision: revision, record })).status, 403);
      console.log("PASS hosted new Routine habit sync");
      return;
    }
    const clearRoutine = await openRoutine(laterTwo);
    await button(clearRoutine, "Clear task: " + renamedWords).click();
    await expect.poll(async () => (await routineHead())?.record.task.status, wait).toBe("archived");
    await expect.poll(async () => (await occurrences()).map(day => day.completed), wait).toEqual([true, false]);
  } catch (error) {
    throw new Error(`Failed during ${phase}: ${error.message}`, { cause: error });
  } finally {
    try {
      await browser?.close();
    } finally {
      const results = await Promise.all(accountIds.map(id => admin.auth.admin.deleteUser(id)));
      assert.ok(results.every(result => !result.error), "Could not remove a disposable account");
    }
  }
});
