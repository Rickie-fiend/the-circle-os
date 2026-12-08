import assert from "node:assert/strict";
import { chromium, expect } from "@playwright/test";

// The caller provisions synthetic accounts and a published Chapter with two
// short-answer pages. Hosted runs additionally supply a verified test origin.
export async function verifyLocalChapterDeletion({
  appOrigin, supabaseOrigin, owner, other, chapterId, title, deleteOwner, recreateOwner, counts,
  confirmedTestOrigin, browserChannel, conflictChoice,
}) {
  assert.match(appOrigin, /^http:\/\/127\.0\.0\.1:\d+$/);
  if (confirmedTestOrigin) {
    assert.equal(supabaseOrigin, confirmedTestOrigin);
    assert.match(supabaseOrigin, /^https:\/\/[a-z0-9]{20}\.supabase\.co$/);
  } else {
    assert.match(supabaseOrigin, /^http:\/\/127\.0\.0\.1:\d+$/);
  }
  const endpoint = appOrigin + "/os/catalog/chapter-sync";
  const exchange = (token, account, operation = null) => fetch(endpoint, {
    method: "POST",
    headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
    body: JSON.stringify({ owner: account, operation }),
    signal: AbortSignal.timeout(12000),
  });
  async function heads(account) {
    const response = await exchange(account.token, account.id);
    assert.equal(response.status, 200, "synthetic account inventory");
    return response.json();
  }
  async function signIn(page, account) {
    await page.getByLabel("Email", { exact: true }).fill(account.email);
    await page.getByLabel("Password", { exact: true }).fill(account.password);
    await page.getByRole("button", { name: "Sign in", exact: true }).click();
  }
  const browser = await chromium.launch({ channel: browserChannel });
  try {
    const contextOptions = { viewport: { width: 390, height: 844 }, serviceWorkers: "block" };
    async function profile(account) {
      const context = await browser.newContext(contextOptions);
      await context.route("**/*", route => [appOrigin, supabaseOrigin].includes(new URL(route.request().url()).origin)
        ? route.continue() : route.abort());
      const page = await context.newPage();
      page.setDefaultTimeout(18000);
      await page.goto(appOrigin + "/os/explore");
      await signIn(page, account);
      await expect(page.getByRole("main", { name: "Explore" })).toBeVisible({ timeout: 20000 });
      return { context, page };
    }
    const first = await profile(owner);
    const second = await profile(owner);
    const open = page => page.getByRole("link", { name: "Open " + title, exact: true }).click();
    const openOriginal = page => page.goto(appOrigin + "/os/catalog/read?" +
      new URLSearchParams({ id: chapterId, version: "1" }));
    const submit = async (page, question, answer) => {
      await page.getByRole("textbox", { name: question, exact: true }).fill(answer);
      await page.getByRole("button", { name: "Continue", exact: true }).click();
    };
    const firstQuestion = "What did you notice?";
    const nextQuestion = "What would you try next?";
    if (confirmedTestOrigin) {
      await openOriginal(first.page);
    } else {
      await open(first.page);
    }
    await first.page.getByRole("button", { name: "Swipe to begin" }).click();
    await expect.poll(async () => (await heads(owner))[0]?.revision, { timeout: 20000 }).toBe(1);
    if (confirmedTestOrigin && !conflictChoice) await openOriginal(second.page);
    else await open(second.page);
    await expect(second.page.getByRole("textbox", { name: firstQuestion })).toBeVisible();
    await second.context.setOffline(true);
    await submit(second.page, firstQuestion, "Synthetic competing answer");
    await expect(second.page.getByRole("textbox", { name: nextQuestion })).toBeVisible();
    await submit(first.page, firstQuestion, "Synthetic synced answer");
    await expect.poll(async () => (await heads(owner))[0]?.revision, { timeout: 20000 }).toBe(2);
    await second.context.setOffline(false);
    const review = second.page.getByRole("link", { name: "Review answers", exact: true });
    await expect(review).toHaveAttribute("href", /version=1&review=1$/);
    await review.click();
    const syncedAnswers = second.page.getByRole("region", { name: "Synced answers" });
    const deviceAnswers = second.page.getByRole("region", { name: "On this device" });
    await expect(syncedAnswers.getByRole("heading", { name: firstQuestion })).toBeVisible();
    await expect(deviceAnswers.getByRole("heading", { name: firstQuestion })).toBeVisible();
    await expect(syncedAnswers).toContainText("Synthetic synced answer");
    await expect(deviceAnswers).toContainText("Synthetic competing answer");
    const chooseSynced = second.page.getByRole("button", { name: "Use synced answers", exact: true });
    const chooseDevice = second.page.getByRole("button", { name: "Use this device’s answers", exact: true });
    let lostOperation;
    let retried = false;
    if (conflictChoice === "device") {
      await second.page.route(endpoint, async route => {
        const operation = route.request().postDataJSON()?.operation;
        if (!operation) return route.fallback();
        if (lostOperation) {
          assert.deepEqual(operation, lostOperation);
          retried = true;
          return route.fallback();
        }
        lostOperation = operation;
        const response = await route.fetch();
        assert.equal(response.status(), 200);
        await route.abort();
      });
      await chooseDevice.click();
    } else {
      if (conflictChoice === "synced") {
        const [head] = await heads(owner);
        const answer = "Synthetic newer answer";
        const run = { ...head.run, answers: head.run.answers.map(entry => ({
          ...entry, value: answer, displaySnapshot: answer,
        })) };
        const operation = { id: crypto.randomUUID(), baseRevision: head.revision, run };
        assert.equal((await exchange(owner.token, owner.id, operation)).status, 200);
      }
      await chooseSynced.click();
      if (conflictChoice === "synced") {
        await expect(second.page.getByText("The synced answers changed. Review both copies again."))
          .toBeVisible({ timeout: 20000 });
        await expect(syncedAnswers).toContainText("Synthetic newer answer");
        await chooseSynced.click();
      }
    }
    await expect(second.page.getByText("Choice synced.", { exact: true })).toBeVisible({ timeout: 20000 });
    if (conflictChoice === "device") await second.page.unroute(endpoint);
    if (conflictChoice) await second.page.reload();
    await second.page.getByText("Saved copies", { exact: true }).click();
    await expect(second.page.getByText("Synthetic competing answer", { exact: true })).toBeVisible();
    if (conflictChoice) {
      const keepDevice = conflictChoice === "device";
      const syncedAnswer = keepDevice ? "Synthetic synced answer" : "Synthetic newer answer";
      await expect(syncedAnswers).toContainText(syncedAnswer);
      const [head] = await heads(owner);
      assert.equal(head.run.answers[0].value, keepDevice ? "Synthetic competing answer" : syncedAnswer);
      assert.equal(head.revision, 3);
      assert.deepEqual(await counts(owner.id), { runs: 1, receipts: 3 });
      if (keepDevice) assert.ok(retried, "the lost reply retried the exact operation");
      const fresh = await profile(owner);
      await open(fresh.page);
      await expect(fresh.page.getByRole("textbox", { name: nextQuestion })).toBeVisible();
      await expect(fresh.page.getByRole("link", { name: "Review answers", exact: true })).toHaveCount(0);
      if (keepDevice) {
        await second.page.getByRole("link", { name: "Continue Chapter" }).click();
        await expect(second.page.getByRole("textbox", { name: nextQuestion })).toBeVisible();
        await second.context.setOffline(true);
        await submit(second.page, nextQuestion, "Synthetic finish conflict");
        await submit(fresh.page, nextQuestion, "Synthetic finished answer");
        const reading = fresh.page.getByLabel("Published chapter reading");
        await expect(reading.getByText("Swipe when ready")).toBeVisible();
        const box = await reading.boundingBox();
        assert.ok(box);
        const y = box.y + Math.min(150, box.height / 2);
        await fresh.page.mouse.move(box.x + box.width * 0.8, y);
        await fresh.page.mouse.down();
        await fresh.page.mouse.move(box.x + box.width * 0.2, y, { steps: 14 });
        await fresh.page.mouse.up();
        await expect.poll(async () => (await heads(owner))[0]?.run.status, { timeout: 20000 }).toBe("completed");
        await second.context.setOffline(false);
        await second.page.getByRole("link", { name: "Review answers", exact: true }).click();
        await expect(syncedAnswers.first()).toContainText("Synthetic finished answer");
        await expect(deviceAnswers.first()).toContainText("Synthetic finish conflict");
        await expect(second.page.getByText("Chapter complete.", { exact: true })).toBeVisible();
        await expect(chooseSynced).toHaveCount(0);
        await expect(chooseDevice).toHaveCount(0);
      }
      console.log("PASS hosted conflict review: " + conflictChoice);
      return;
    }
    await second.page.getByRole("link", { name: "Continue Chapter" }).click();

    const [synced] = await heads(owner);
    const control = { id: crypto.randomUUID(), baseRevision: 0, run: synced.run };
    assert.equal((await exchange(other.token, other.id, control)).status, 200);
    const otherHistory = await heads(other);
    await expect(second.page.getByRole("textbox", { name: nextQuestion })).toBeVisible();
    await second.context.setOffline(true);
    await submit(second.page, nextQuestion, "Synthetic pending offline answer");
    await expect(second.page.getByText("Swipe when ready", { exact: true })).toBeVisible();
    const retained = await second.page.evaluate(async ({ account, runId }) => new Promise((resolve, reject) => {
      const connection = indexedDB.open("circle-chapter-sync:account:" + account, 1);
      connection.onerror = () => reject(new Error("Could not open the synthetic device store."));
      connection.onsuccess = () => {
        const db = connection.result;
        const entry = db.transaction("runs").objectStore("runs").get("ledger");
        entry.onsuccess = () => { db.close(); resolve(entry.result[runId]); };
        entry.onerror = () => { db.close(); reject(new Error("Could not read the synthetic run.")); };
      };
    }), { account: owner.id, runId: chapterId + "@1" });
    assert.equal(retained.reviewed[0].device.answers[0].value, "Synthetic competing answer");
    assert.equal(retained.pending.run.answers.at(-1).value, "Synthetic pending offline answer");
    assert.deepEqual(await counts(owner.id), { runs: 1, receipts: 2 });

    await deleteOwner(owner);
    assert.deepEqual(await counts(owner.id), { runs: 0, receipts: 0 });
    assert.equal((await exchange(owner.token, owner.id)).ok, false);
    assert.equal((await exchange(owner.token, owner.id, retained.pending)).ok, false);
    await second.context.setOffline(false);
    await expect(second.page.getByRole("button", { name: "Sign in", exact: true })).toBeVisible({ timeout: 20000 });
    for (const path of ["/os/explore", "/os/catalog/read?id=" + chapterId + "&version=1&review=1"]) {
      await second.page.goto(appOrigin + path);
      await expect(second.page.getByRole("button", { name: "Sign in", exact: true })).toBeVisible();
      await expect(second.page.getByText(/Synthetic (competing|synced|pending offline) answer/)).toHaveCount(0);
    }

    const recreated = await recreateOwner(owner.email);
    assert.notEqual(recreated.id, owner.id);
    await second.page.goto(appOrigin + "/os/explore");
    await signIn(second.page, recreated);
    await expect(second.page.getByRole("link", { name: "Open " + title, exact: true })).toBeVisible();
    await expect(second.page.getByRole("link", { name: /Review answers/ })).toHaveCount(0);
    assert.deepEqual(await heads(recreated), []);
    assert.equal((await exchange(recreated.token, owner.id, retained.pending)).status, 403);
    await open(second.page);
    await expect(second.page.getByRole("button", { name: "Swipe to begin" })).toBeVisible();
    assert.deepEqual(await counts(owner.id), { runs: 0, receipts: 0 });
    assert.deepEqual(await heads(other), otherHistory);
    console.log("PASS deleted account cascade, stale upload denial, offline device lock, same-email recreation, and control account preservation");
  } finally {
    await browser.close();
  }
}
