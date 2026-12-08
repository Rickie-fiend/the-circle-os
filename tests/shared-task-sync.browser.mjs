import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { createServer } from "vite";
import { chromium } from "@playwright/test";
import { A, B, asAccount } from "./helpers/writing-cloud.mjs";
import { exchangeSharedTask, exchangeWeekGoal, sharedTaskDatabase } from "./helpers/shared-task-sync.mjs";

const db = await sharedTaskDatabase({ rollback: true });
let server;
let browser;
try {
  const fixture = `
    import { activateAccountScope, getAccountScope } from '/app/os/account-scope.js';
    import { activeProtocolRun, addHabitDefinition, addProtocolItem, addTask, archiveTask, beginProtocolRun, completeTask, createEmptyState, endProtocolRun, habitHistoryRecord, renameProtocolRun, reopenTask, sealProtocolDay, setProtocolDays, setProtocolSlipLine, startProtocolDraft, toggleHabitForDay, toggleProtocolRecordItem, updateHabitDefinition, updateProtocolItem, updateTask } from '/app/os/circle-os-model.js';
    import { addGoalStep, addWeekGoal, goalSteps, updateGoal } from '/app/os/goal-model.js';
    import { projectSharedTasks, queueProtocolHistoryImport, queueProtocolPhase, queueSharedHabit, queueSharedTask, queueWeekGoalCompletion, queueWeekReview, queueWeekReviewOutcome, readSharedTasksWithWeekCopies, readSharedTaskSync, syncSharedTasks } from '/app/os/shared-task-sync-store.ts';
    const account = new URL(location.href).searchParams.get('account');
    const scope = getAccountScope().accountId === account ? getAccountScope() : activateAccountScope(account);
    const id = 'shared';
    const date = '2026-12-01';
    const habitId = 'habit-fixture';
    const week = { weekKey: '2026-11-30', kept: false, fed: '', moved: '', blocked: '', keep: 'Make time', reviewedAt: '2026-12-06T10:00:00Z' };
    const current = async () => projectSharedTasks(createEmptyState(), await readSharedTaskSync(scope));
    const historyKey = 'protocol-history-test:' + account;
    const historyState = () => JSON.parse(localStorage.getItem(historyKey)) ?? createEmptyState();
    const request = (path, init) => fetch(path, { ...init, headers: { ...init.headers, Authorization: 'Bearer ' + account } });
    const commit = state => queueSharedTask(scope, state, id);
    window.fixture = {
      create: async text => {
        const goal = addWeekGoal(createEmptyState(), '2026-11-30', 'goal');
        const step = addGoalStep(updateGoal(goal.state, goal.id, 'Read this week'), goal.id, s => addTask(s, id), 'step', undefined, date);
        const task = step.state.tasks.items[id];
        task.sharedTaskRevision = 0;
        return !!(await commit(updateTask(step.state, id, text)));
      },
      complete: async () => commit(completeTask(await current(), id, date, { id: 'finish', at: '2026-12-01T06:00:00Z', timeZone: 'UTC' })),
      edit: async text => commit(updateTask(await current(), id, text)),
      checkGoal: async done => {
        const state = await current();
        const goal = state.goals.items.goal;
        return queueWeekGoalCompletion(scope, { ...goal, status: done ? 'done' : 'open', completedAt: done ? date + 'T06:00:00.000Z' : null });
      },
      inspectGoal: async () => {
        const state = await current();
        const ledger = await readSharedTaskSync(scope);
        return { goal: state.goals.items.goal ?? null, step: state.tasks.items[id] ?? null, pending: ledger['week-goal:goal']?.pending?.length ?? 0 };
      },
      undo: async () => commit(reopenTask(await current(), id, date)),
      clear: async () => commit(archiveTask(await current(), id)),
      createHabit: async () => {
        const state = addHabitDefinition(await current(), habitId).state;
        state.habits.definitions[habitId].sharedHabitRevision = 0;
        return !!(await queueSharedHabit(scope, updateHabitDefinition(state, habitId, 'Take a walk'), habitId));
      },
      checkHabit: async () => queueSharedHabit(scope, toggleHabitForDay(await current(), habitId, date), habitId, date),
      inspectHabit: async () => {
        const state = await current();
        const ledger = await readSharedTaskSync(scope);
        return { definition: state.habits.definitions[habitId] ?? null, history: habitHistoryRecord(state, date).habits,
          check: ledger['routine-habit-day:' + date + ':' + habitId] ?? null };
      },
      saveReview: moved => queueWeekReview(scope, { ...week, moved }),
      inspectReview: async () => {
        const state = await current();
        return { record: state.weeks[week.weekKey] ?? null, entry: (await readSharedTaskSync(scope))['week-review:' + week.weekKey] ?? null,
          protocol: state.protocol.runs, goals: Object.keys(state.goals.items) };
      },
      keepOlderReview: moved => readSharedTasksWithWeekCopies(scope, { [week.weekKey]: { ...week, moved } }),
      rollWeek: async ({ id, moved, weekKey = '2026-12-07', start = '2026-12-14' }) => {
        const before = await current();
        const closing = activeProtocolRun(before)?.id;
        let state = closing ? endProtocolRun(before, closing) : before;
        state = startProtocolDraft(state, id).state;
        state = setProtocolDays(state, id, 7);
        state = addProtocolItem(state, id, 'non-negotiable', id + '-term').state;
        state = updateProtocolItem(state, id, id + '-term', 'Keep ' + id);
        state = setProtocolSlipLine(beginProtocolRun(state, id, start), id, 'Try again tomorrow');
        const staged = await queueWeekReviewOutcome(scope, { ...week, weekKey, moved }, { protocol: state.protocol, closing, starting: id });
        return staged.queued;
      },
      editPhaseName: async ({ id, name }) => {
        const state = await current();
        return queueProtocolPhase(scope, renameProtocolRun(state, id, name).protocol, id, state.protocol.runs[id].sharedProtocolRevision);
      },
      inspectWeek: async weekKey => {
        const state = await current();
        return { record: state.weeks[weekKey] ?? null, entry: (await readSharedTaskSync(scope))['week-review:' + weekKey] ?? null };
      },
      startPhase: async id => {
        let state = startProtocolDraft(await current(), id).state;
        state = setProtocolDays(state, id, 1);
        state = addProtocolItem(state, id, 'non-negotiable', id + '-term').state;
        state = updateProtocolItem(state, id, id + '-term', 'Read a page');
        return queueProtocolPhase(scope, beginProtocolRun(state, id, date).protocol, id, 0);
      },
      sealPhase: async id => {
        const state = await current();
        const next = sealProtocolDay(toggleProtocolRecordItem(state, id, id + '-term', date), date);
        return queueProtocolPhase(scope, next.protocol, id, state.protocol.runs[id].sharedProtocolRevision);
      },
      inspectPhase: async id => {
        const state = await current();
        return { run: state.protocol.runs[id] ?? null, seals: state.protocol.seals,
          entry: (await readSharedTaskSync(scope))['protocol-phase:' + id] ?? null };
      },
      seedHistory: ({ id, name }) => {
        const state = historyState();
        state.protocol.runs[id] = { id, name, status: 'ended', startDateKey: null, items: {} };
        localStorage.setItem(historyKey, JSON.stringify(state));
      },
      queueHistory: ids => queueProtocolHistoryImport(scope, historyState().protocol, ids),
      syncHistory: async () => {
        await syncSharedTasks(scope, request, true);
        const state = historyState();
        const ledger = await readSharedTasksWithWeekCopies(scope, {}, state.protocol);
        const next = projectSharedTasks(state, ledger);
        localStorage.setItem(historyKey, JSON.stringify(next));
        return next.protocol.runs;
      },
      sync: () => syncSharedTasks(scope, request),
      inspect: async () => {
        const state = await current();
        return { task: state.tasks.items[id] ?? null, step: goalSteps(state, 'goal')[0] ?? null,
          history: habitHistoryRecord(state, date).tasks, ledger: (await readSharedTaskSync(scope))[id] ?? null };
      },
    };
  `;
  server = await createServer({ configFile: false, optimizeDeps: { noDiscovery: true, include: ["react"] }, server: { host: "127.0.0.1", port: 0, watch: null }, plugins: [{
    name: "shared-task-fixture",
    configureServer(vite) {
      vite.middlewares.use(async (req, res, next) => {
        const path = req.url?.split("?")[0];
        if (path === "/shared-task-fixture") {
          res.setHeader("Content-Type", "text/html");
          res.end('<script type="module" src="/shared-task-fixture.js"></script>');
          return;
        }
        if (path === "/shared-task-fixture.js") {
          res.setHeader("Content-Type", "text/javascript");
          res.end(fixture);
          return;
        }
        if (!["/auth/v1/user", "/rest/v1/rpc/circle_shared_task_sync", "/rest/v1/rpc/circle_week_goal_sync", "/rest/v1/rpc/circle_protocol_history_plan", "/os/shared-task-sync"].includes(path)) return next();
        const account = req.headers.authorization?.slice(7);
        try {
          if (path === "/os/shared-task-sync") {
            const chunks = [];
            for await (const chunk of req) chunks.push(chunk);
            const { POST } = await vite.ssrLoadModule("/app/os/shared-task-sync/route.ts");
            const reply = await POST(new Request(process.env.NEXT_PUBLIC_SUPABASE_URL + path, {
              method: "POST", headers: req.headers, body: Buffer.concat(chunks),
            }));
            res.statusCode = reply.status;
            res.end(await reply.text());
            return;
          }
          if (![A, B].includes(account)) { res.statusCode = 401; res.end(); return; }
          res.setHeader("Content-Type", "application/json");
          if (path === "/auth/v1/user") { res.end(JSON.stringify({ id: account, email_confirmed_at: "2026-12-01" })); return; }
          const chunks = [];
          for await (const chunk of req) chunks.push(chunk);
          const { owner, operation } = JSON.parse(Buffer.concat(chunks));
          if (path.endsWith("circle_week_goal_sync")) {
            res.end(JSON.stringify(await exchangeWeekGoal(db, account, operation, owner)));
            return;
          }
          if (path.endsWith("circle_protocol_history_plan")) {
            const plan = await asAccount(db, account, async tx =>
              (await tx.query("select public.circle_protocol_history_plan($1) as plan", [owner])).rows[0].plan);
            res.end(JSON.stringify(plan));
            return;
          }
          res.end(JSON.stringify(await exchangeSharedTask(db, account, operation, owner)));
        } catch (error) { res.statusCode = error.code === "42501" ? 403 : 500; res.end(); }
      });
    },
  }] });
  await server.listen();
  const origin = `http://127.0.0.1:${server.httpServer.address().port}`;
  process.env.NEXT_PUBLIC_SUPABASE_URL = origin;
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY = "local-test-key";
  process.env.NEXT_PUBLIC_CIRCLE_SHARED_TASK_SYNC = "pilot";
  process.env.NEXT_PUBLIC_CIRCLE_PROTOCOL_HISTORY_IMPORT = "1";
  browser = await chromium.launch({ channel: process.env.CIRCLE_TEST_BROWSER_CHANNEL });
  async function profile(account) {
    const context = await browser.newContext();
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    page.on("response", response => { if (response.status() >= 400) errors.push(`${response.status()} ${new URL(response.url()).pathname}`); });
    await page.goto(`${origin}/shared-task-fixture?account=${account}`);
    await page.waitForFunction(() => window.fixture).catch(error => {
      throw new Error(`The shared sync fixture did not load. ${errors.join("\n")}`, { cause: error });
    });
    return { page, run: (method, value) => page.evaluate(({ method, value }) => window.fixture[method](value), { method, value }) };
  }

  const one = await profile(A);
  const two = await profile(A);
  const control = await profile(B);
  assert.equal(await one.run("create", " "), false);
  await one.run("sync");
  assert.equal((await one.run("inspect")).task, null);
  assert.equal(await one.run("create", "Read five pages"), true);
  const hold = route => route.abort();
  await one.page.route("**/os/shared-task-sync", hold);
  await one.page.reload();
  await one.page.waitForFunction(() => window.fixture);
  assert.equal((await one.run("inspect")).task.text, "Read five pages");
  await two.run("sync");
  assert.equal((await two.run("inspect")).task, null);
  await one.page.unroute("**/os/shared-task-sync", hold);
  await one.run("sync");
  await two.run("sync");
  assert.equal((await two.run("inspect")).step.taskId, "shared");
  await one.run("checkGoal", true);
  await one.page.reload();
  await one.page.waitForFunction(() => window.fixture);
  assert.equal((await one.run("inspectGoal")).goal.status, "done");
  assert.equal((await two.run("inspectGoal")).goal.status, "open");
  await one.run("sync");
  await two.run("edit", "Still an open step");
  await two.run("sync");
  assert.equal((await two.run("inspectGoal")).goal.status, "done");
  assert.equal((await two.run("inspectGoal")).step.status, "open");
  await one.run("sync");
  await two.run("edit", "Read five pages");
  await two.run("checkGoal", false);
  await two.run("sync");
  await one.run("sync");
  assert.equal((await one.run("inspectGoal")).goal.status, "open");
  assert.equal((await one.run("inspectGoal")).goal.completedAt, null);
  assert.equal((await one.run("inspectGoal")).pending, 0);
  await two.run("complete");
  const drop = async route => {
    if (!route.request().postDataJSON().operation) return route.continue();
    await route.fetch();
    await route.abort();
  };
  await two.page.route("**/os/shared-task-sync", drop);
  await two.run("sync");
  assert.equal((await two.run("inspect")).ledger.pending.length, 1);
  await two.page.unroute("**/os/shared-task-sync", drop);
  await one.run("edit", "Competing draft");
  await one.run("sync");
  const conflict = await one.run("inspect");
  assert.equal(conflict.task.status, "completed");
  assert.deepEqual(conflict.history, [{ id: "shared", text: "Read five pages" }]);
  assert.equal(conflict.ledger.competing[0].task.text, "Competing draft");
  await two.run("sync");
  assert.equal((await two.run("inspect")).ledger.pending.length, 0);
  await two.run("undo");
  await two.run("sync");
  await one.run("sync");
  assert.equal((await one.run("inspect")).task.status, "open");
  await two.run("clear");
  await two.run("sync");
  await one.run("sync");
  assert.equal((await one.run("inspect")).task.status, "archived");
  assert.equal((await one.run("inspect")).step, null);
  await control.run("sync");
  assert.equal((await control.run("inspect")).task, null);
  const forbidden = await control.page.request.post(`${origin}/os/shared-task-sync`, {
    headers: { Authorization: `Bearer ${B}` }, data: { owner: A, operation: null },
  });
  assert.equal(forbidden.status(), 403);
  const rows = await db.query("select count(*)::int as receipts from circle_private.shared_task_receipts");
  assert.deepEqual(rows.rows, [{ receipts: 8 }], "four task lifecycle writes, two task edits, and two goal writes");

  assert.equal(await one.run("createHabit"), true);
  await one.run("sync");
  await two.run("sync");
  assert.equal((await two.run("inspectHabit")).definition.action, "Take a walk");
  await one.run("checkHabit");
  await two.run("checkHabit");
  await one.run("sync");
  await two.run("sync");
  const habitConflict = await two.run("inspectHabit");
  assert.equal(habitConflict.history[0].parts.action, "Take a walk");
  assert.equal(habitConflict.check.competing[0].habitCheck.completed, true);
  await one.run("checkHabit");
  await one.page.route("**/os/shared-task-sync", drop);
  await one.run("sync");
  await one.page.reload();
  await one.page.waitForFunction(() => window.fixture);
  assert.equal((await one.run("inspectHabit")).check.pending.length, 1);
  await one.page.unroute("**/os/shared-task-sync", drop);
  await one.run("sync");
  await two.run("sync");
  assert.equal((await one.run("inspectHabit")).check.head.revision, 2);
  assert.deepEqual((await two.run("inspectHabit")).history, []);
  await control.run("sync");
  assert.equal((await control.run("inspectHabit")).definition, null);
  assert.equal(await one.run("saveReview", "First review"), true);
  assert.equal(await two.run("saveReview", "Competing review"), true);
  await one.page.route("**/os/shared-task-sync", drop);
  await one.run("sync");
  await one.page.reload();
  await one.page.waitForFunction(() => window.fixture);
  assert.equal((await one.run("inspectReview")).record.moved, "First review");
  assert.equal((await one.run("inspectReview")).entry.pending.length, 1);
  await one.page.unroute("**/os/shared-task-sync", drop);
  await one.run("sync");
  await two.run("sync");
  const acceptedReview = await two.run("inspectReview");
  assert.equal(acceptedReview.record.moved, "First review");
  assert.equal(acceptedReview.entry.competing[0].weekReview.moved, "Competing review");
  assert.deepEqual(acceptedReview.protocol, {});
  assert.deepEqual(acceptedReview.goals, ["goal"]);
  await two.run("keepOlderReview", "An older device-only review");
  assert.equal((await two.run("inspectReview")).entry.competing[1].weekReview.moved, "An older device-only review");
  await control.run("sync");
  assert.equal((await control.run("inspectReview")).record, null);
  await one.run("startPhase", "phase-one");
  await two.run("startPhase", "phase-two");
  await one.run("sync");
  await one.run("sealPhase", "phase-one");
  await one.run("sync");
  await two.run("sync");
  const losingPhase = await two.run("inspectPhase", "phase-two");
  assert.equal(losingPhase.run, null);
  assert.equal(losingPhase.entry.competing[0].protocolPhase.id, "phase-two");
  const acceptedPhase = await two.run("inspectPhase", "phase-one");
  assert.equal(acceptedPhase.run.status, "completed");
  assert.equal(Object.values(acceptedPhase.seals)[0].sealed, true);
  await two.run("startPhase", "phase-three");
  await two.run("sync");
  await one.run("sync");
  assert.equal((await one.run("inspectPhase", "phase-three")).run.status, "active");
  await one.run("editPhaseName", { id: "phase-three", name: "Original wording" });
  assert.equal(await one.run("rollWeek", { id: "next-week", moved: "Accepted with Protocol" }), true);
  assert.equal(await two.run("rollWeek", { id: "competing-week", moved: "Other device's review" }), true);
  await one.run("editPhaseName", { id: "next-week", name: "My next week" });
  await two.run("editPhaseName", { id: "competing-week", name: "Keep locally" });
  await one.page.reload();
  await one.page.waitForFunction(() => window.fixture);
  assert.equal((await one.run("inspectPhase", "phase-three")).run.status, "ended");
  assert.equal((await one.run("inspectPhase", "next-week")).run.name, "My next week");
  const fresh = await profile(A);
  await fresh.run("sync");
  assert.equal((await fresh.run("inspectPhase", "phase-three")).run.status, "active");
  assert.equal((await fresh.run("inspectWeek", "2026-12-07")).record, null);
  let lost;
  let retry;
  const dropRoll = async route => {
    const operation = route.request().postDataJSON().operation;
    if (!operation?.record.protocolChanges) return route.continue();
    const response = await route.fetch();
    assert.equal(response.status(), 200);
    if (!lost) { lost = operation; return route.abort(); }
    retry = operation;
    return route.fulfill({ response });
  };
  await one.page.route("**/os/shared-task-sync", dropRoll);
  await one.run("sync");
  assert.ok(lost);
  assert.equal((await one.run("inspectPhase", "next-week")).entry.pending.length, 2);
  await one.run("sync");
  assert.deepEqual(retry, lost);
  await two.run("sync");
  const losingWeek = await two.run("inspectWeek", "2026-12-07");
  assert.equal(losingWeek.record.moved, "Accepted with Protocol");
  assert.equal(losingWeek.entry.competing[0].weekReview.moved, "Other device's review");
  assert.equal((await two.run("inspectPhase", "competing-week")).run, null);
  assert.equal((await two.run("inspectPhase", "competing-week")).entry.competing.at(-1).protocolPhase.run.name, "Keep locally");
  await fresh.run("sync");
  assert.equal((await fresh.run("inspectWeek", "2026-12-07")).record.moved, "Accepted with Protocol");
  assert.equal((await fresh.run("inspectPhase", "phase-three")).run.name, "Original wording");
  assert.equal((await fresh.run("inspectPhase", "phase-three")).run.status, "ended");
  assert.equal((await fresh.run("inspectPhase", "next-week")).run.name, "My next week");
  assert.equal((await fresh.run("inspectPhase", "next-week")).run.slipLine, "Try again tomorrow");
  await control.run("sync");
  assert.equal((await control.run("inspectWeek", "2026-12-07")).record, null);
  assert.equal((await control.run("inspectPhase", "next-week")).run, null);
  const batch = randomUUID();
  await db.query(`insert into circle_private.protocol_history_approval(owner_id, phase_id, batch_id)
    values ($1,'older-local',$2), ($1,'unrelated-local',$3)`, [A, batch, randomUUID()]);
  await one.run("seedHistory", { id: "older-local", name: "Original wording" });
  await one.run("seedHistory", { id: "unrelated-local", name: "Unrelated history" });
  await two.run("seedHistory", { id: "older-local", name: "Other device's wording" });
  await one.run("syncHistory");
  await two.run("syncHistory");
  await two.run("queueHistory", ["older-local"]);
  await one.run("queueHistory", ["older-local", "unrelated-local"]);
  const imported = await one.run("syncHistory");
  assert.equal(imported["older-local"].sharedProtocolHistory, true);
  assert.equal((await fresh.run("syncHistory"))["older-local"].name, "Original wording");
  await db.query("select circle_private.rollback_protocol_history($1,$2)", [A, batch]);
  const restored = await one.run("syncHistory");
  assert.equal(restored["older-local"].name, "Original wording");
  assert.equal(restored["older-local"].sharedProtocolHistory, undefined);
  assert.equal((await two.run("syncHistory"))["older-local"].name, "Other device's wording");
  const recovered = await fresh.run("syncHistory");
  assert.equal(recovered["older-local"], undefined);
  assert.equal(recovered["unrelated-local"].name, "Unrelated history");
  const clean = await profile(A);
  assert.equal((await clean.run("syncHistory"))["older-local"], undefined);
  assert.equal((await control.run("syncHistory"))["unrelated-local"], undefined);
  console.log("PASS shared sync route in Chromium: task, habit, Week, Protocol and atomic rollover recovery");
} finally {
  await browser?.close();
  await server?.close();
  await db.close();
}
