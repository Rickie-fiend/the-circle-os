import assert from "node:assert/strict";
import { test } from "node:test";
import { A, B, asAccount, at } from "./helpers/writing-cloud.mjs";
import { PGlite } from "@electric-sql/pglite";
import { exchangeSharedTask, exchangeWeekGoal, protocolSyncFixture, routineSyncFixture, sharedTaskDatabase } from "./helpers/shared-task-sync.mjs";
import { addRoutineTemplate } from "../app/os/routine-template-adoption.js";
import { startProtocolTemplate } from "../app/os/protocol-template-adoption.js";
import { addProtocolItem, beginProtocolRun, createEmptyState, endProtocolRun, protocolTermsForDate,
  sealProtocolDay, setProtocolDays, setProtocolSlipLine, startProtocolDraft, toggleProtocolRecordItem, updateProtocolItem } from "../app/os/circle-os-model.js";

test("Protocol template sync retains exact provenance and rejects changes to fixed terms", async () => {
  const db = await sharedTaskDatabase();
  const { template, question, sourceId } = protocolSyncFixture();
  const day = "2026-11-23";
  const start = (version, text) => startProtocolTemplate(createEmptyState(), {
    template, sourceId, version, operationId: crypto.randomUUID(), days: 1,
    dateKey: day, answers: { [question.answerKey]: text },
  });
  const op = (state, id, baseRevision) => JSON.parse(JSON.stringify({ id: crypto.randomUUID(), baseRevision, record: {
    protocolPhase: { id, previousPhaseId: null, run: state.protocol.runs[id], termVersions: state.protocol.termVersions,
      completions: state.protocol.completions, seals: state.protocol.seals },
  } }));
  const exchange = (operation = null) => exchangeSharedTask(db, A, operation);
  try {
    const { state, id } = start(2, "A quieter morning");
    const begin = op(state, id, 0);
    const tampered = structuredClone(begin);
    tampered.record.protocolPhase.run.sourceTemplate.items[0].action = "Different terms";
    await assert.rejects(exchange(tampered), /Invalid Protocol template terms/);
    const malformedAnswers = structuredClone(begin);
    malformedAnswers.record.protocolPhase.run.sourceTemplate.answers = [null];
    await assert.rejects(exchange(malformedAnswers), /Invalid Protocol template answers/);
    const receipt = { status: "accepted", operationId: begin.id, revision: 1 };
    assert.deepEqual(await exchange(begin), receipt);
    assert.deepEqual(await exchange(begin), receipt);
    const competing = start(3, "A different choice");
    assert.equal((await exchange(op(competing.state, competing.id, 0))).status, "duplicate");
    let manual = startProtocolDraft(createEmptyState(), "competing-manual").state;
    manual = addProtocolItem(manual, "competing-manual", "non-negotiable", "manual-term").state;
    manual = updateProtocolItem(manual, "competing-manual", "manual-term", "Walk");
    assert.equal((await exchange(op(beginProtocolRun(manual, "competing-manual", day), "competing-manual", 0))).status, "duplicate");
    const changedSource = op(state, id, 1);
    changedSource.record.protocolPhase.run.sourceTemplate.version = 3;
    await assert.rejects(exchange(changedSource), /Protocol history is read only/);
    const changedTerm = op(state, id, 1);
    Object.values(changedTerm.record.protocolPhase.run.items)[0].text = "Changed agreement";
    await assert.rejects(exchange(changedTerm), /Protocol history is read only/);
    const item = Object.keys(state.protocol.runs[id].items)[0];
    const finished = sealProtocolDay(toggleProtocolRecordItem(state, id, item, day), day);
    assert.equal((await exchange(op(finished, id, 1))).revision, 2);
    const restored = (await exchange())[0].record.protocolPhase;
    assert.equal(restored.run.status, "completed");
    assert.deepEqual(restored.run.sourceTemplate, begin.record.protocolPhase.run.sourceTemplate);
    assert.equal(Object.values(restored.seals)[0].terms[0].text, template.items[0].action);
    assert.deepEqual(await exchangeSharedTask(db, B), []);
    await assert.rejects(exchangeSharedTask(db, B, begin, A), /Invalid Protocol owner/);
  } finally {
    await db.close();
  }
});

test("Protocol phases keep revisions, exact seals and one accepted start across devices", async () => {
  const db = await sharedTaskDatabase();
  const day = "2026-11-23";
  const start = (id, days) => {
    let state = startProtocolDraft(createEmptyState(), id).state;
    state = setProtocolDays(state, id, days);
    state = addProtocolItem(state, id, "non-negotiable", id + "-term").state;
    state = updateProtocolItem(state, id, id + "-term", "Read a page");
    return beginProtocolRun(state, id, day);
  };
  const op = (state, id, baseRevision, previousPhaseId = null) => ({ id: crypto.randomUUID(), baseRevision, record: {
    protocolPhase: { id, previousPhaseId, run: state.protocol.runs[id], termVersions: state.protocol.termVersions,
      completions: state.protocol.completions, seals: state.protocol.seals },
  } });
  const exchange = (operation = null) => exchangeSharedTask(db, A, operation);
  try {
    let first = start("first", 1);
    const initial = op(first, "first", 0);
    assert.deepEqual(await exchange(initial), { status: "accepted", operationId: initial.id, revision: 1 });
    const competing = op(start("second", 3), "second", 0);
    assert.equal((await exchange(competing)).status, "duplicate");
    first = toggleProtocolRecordItem(first, "first", "first-term", day);
    first = sealProtocolDay(first, day);
    const finish = op(first, "first", 1);
    const receipt = { status: "accepted", operationId: finish.id, revision: 2 };
    assert.deepEqual(await exchange(finish), receipt);
    assert.deepEqual(await exchange(finish), receipt);
    assert.equal((await exchange(competing)).status, "duplicate", "a delayed concurrent start cannot follow a finished phase");
    const restored = (await exchange())[0].record.protocolPhase;
    assert.equal(restored.run.status, "completed");
    assert.equal(Object.values(restored.seals)[0].terms[0].text, "Read a page");
    const altered = structuredClone(first);
    altered.protocol.seals[Object.keys(altered.protocol.seals)[0]].terms[0].text = "Changed history";
    await assert.rejects(exchange(op(altered, "first", 2)), /history is read only/);

    let second = start("second", 3);
    assert.equal((await exchange(op(second, "second", 0, "first"))).revision, 1);
    second = updateProtocolItem(second, "second", "second-term", "Read two pages", day);
    assert.equal((await exchange(op(second, "second", 1, "first"))).revision, 2);
    assert.equal(protocolTermsForDate(second, second.protocol.runs.second, day)[0].text, "Read a page");
    assert.equal(protocolTermsForDate(second, second.protocol.runs.second, "2026-11-24")[0].text, "Read two pages");
    second = endProtocolRun(second, "second");
    assert.equal((await exchange(op(second, "second", 2, "first"))).revision, 3);
    assert.equal((await exchange(op(second, "second", 2, "first"))).status, "conflict");
    assert.deepEqual(await exchangeSharedTask(db, B), []);
    await assert.rejects(exchangeSharedTask(db, B, initial, A), /Invalid Protocol owner/);
  } finally {
    await db.close();
  }
});

test("Week goal completion and Undo have their own account revision and exact receipts", async () => {
  const db = await sharedTaskDatabase();
  const goal = { id: "week-goal", scope: "week", dateKey: "2026-11-30", text: "Walk every day", status: "done", completedAt: at };
  const complete = { id: crypto.randomUUID(), baseRevision: 0, record: { weekGoalCompletion: goal } };
  const undo = { id: crypto.randomUUID(), baseRevision: 1, record: { weekGoalCompletion: { ...goal, status: "open", completedAt: null } } };
  try {
    await assert.rejects(exchangeWeekGoal(db, B, complete, A), /Invalid Week goal owner/);
    await assert.rejects(exchangeWeekGoal(db, null, complete, A, "anon"), /permission denied/);
    await assert.rejects(exchangeWeekGoal(db, A, { ...complete, record: { weekGoalCompletion: { ...goal, completedAt: null } } }), /Invalid Week goal completion/);
    const accepted = { status: "accepted", operationId: complete.id, revision: 1 };
    assert.deepEqual(await exchangeWeekGoal(db, A, complete), accepted);
    assert.deepEqual(await exchangeWeekGoal(db, A, complete), accepted);
    assert.deepEqual(await exchangeSharedTask(db, A), [], "legacy shared task inventory retains its original shape");
    assert.deepEqual(await exchangeWeekGoal(db, B), []);
    assert.deepEqual(await exchangeWeekGoal(db, A, undo), { status: "accepted", operationId: undo.id, revision: 2 });
    assert.equal((await exchangeWeekGoal(db, A, { ...complete, id: crypto.randomUUID() })).status, "conflict");
    assert.deepEqual(await exchangeWeekGoal(db, A), [{ record: undo.record, revision: 2 }]);
  } finally {
    await db.close();
  }
});

test("Protocol history rollback is scoped, remains revoked on retry and preserves other history", async () => {
  const db = await sharedTaskDatabase({ rollback: true });
  const batch = crypto.randomUUID();
  const otherBatch = crypto.randomUUID();
  const op = id => ({ id: crypto.randomUUID(), baseRevision: 0, record: { protocolHistory: {
    id, run: { id, name: `Synthetic ${id}`, status: "ended", startDateKey: null },
    termVersions: {}, completions: {}, seals: {}, corrections: {},
  } } });
  const first = op("old-phase");
  const other = op("other-phase");
  const exchange = (operation = null) => exchangeSharedTask(db, A, operation);
  try {
    await assert.rejects(exchange(first), /not approved/);
    await db.query(`insert into circle_private.protocol_history_approval(owner_id, phase_id, batch_id)
      values ($1,'old-phase',$2), ($1,'other-phase',$3)`, [A, batch, otherBatch]);
    await assert.rejects(exchangeSharedTask(db, B, first), /not approved/);
    await assert.rejects(exchangeSharedTask(db, null, first, A, "anon"), /permission denied/);
    await assert.rejects(asAccount(db, B, tx => tx.query("select public.circle_protocol_history_plan($1)", [A])), /Invalid Protocol history owner/);
    await assert.rejects(asAccount(db, A, tx => tx.query("select circle_private.protocol_history_exchange_unchecked($1,$2)", [A, first])), /permission denied/);
    await assert.rejects(asAccount(db, A, tx => tx.query("select circle_private.rollback_protocol_history($1,$2)", [A, batch])), /permission denied/);
    assert.equal((await exchange(other)).status, "accepted");
    const before = await exchange();
    const snapshot = await db.dumpDataDir();
    const backup = await PGlite.create({ loadDataDir: snapshot });
    try {
      assert.deepEqual(await exchangeSharedTask(backup, A), before);
      assert.deepEqual(await exchangeSharedTask(backup, A, other), { status: "accepted", operationId: other.id, revision: 1 });
      assert.deepEqual(await exchangeSharedTask(backup, B), []);
    } finally {
      await backup.close();
    }
    const accepted = await exchange(first);
    assert.equal(accepted.status, "accepted");
    assert.deepEqual(await exchange(first), accepted);
    assert.deepEqual((await exchange()).find(head => head.record.protocolHistory.id === "old-phase").record, first.record);
    const rollback = () => db.query("select circle_private.rollback_protocol_history($1,$2) as removed", [A, batch]);
    await assert.rejects(db.transaction(async tx => {
      await tx.query("select circle_private.rollback_protocol_history($1,$2)", [A, batch]);
      throw Error("Interrupted rollback");
    }), /Interrupted rollback/);
    assert.deepEqual(await exchange(first), accepted);
    assert.equal((await rollback()).rows[0].removed, 1);
    assert.equal((await rollback()).rows[0].removed, 0);
    for (const operation of [first, op("old-phase")]) {
      assert.deepEqual(await exchange(operation), { status: "history-revoked", phaseId: "old-phase" });
    }
    assert.deepEqual(await exchange(), before);
    assert.deepEqual(await exchangeSharedTask(db, B), []);
  } finally {
    await db.close();
  }
});

test("Protocol history imports saved evidence exactly, including unknown dates and unsealed old phases", async () => {
  const db = await sharedTaskDatabase();
  const id = "old-completed";
  const item = { id: "read", text: "Read five pages", kind: "non-negotiable", status: "active" };
  const check = { id: "2026-08-12:read", runId: id, dateKey: "2026-08-12", itemId: item.id,
    text: "Read two pages", kind: item.kind, completed: true };
  const terms = [{ id: item.id, text: check.text, kind: check.kind }];
  const partialVersion = { id: "old-version", runId: id };
  const seal = { id: `${id}:2026-08-12`, runId: id, dateKey: check.dateKey, sealed: true, terms };
  const correction = { id: "old-correction", runId: id, dateKey: check.dateKey, before: { completions: {} },
    after: { completions: { [check.id]: check } }, terms };
  const history = { id, run: { id, name: "Older completed phase", days: 7, status: "completed", startDateKey: null,
    endedAt: null, updatedAt: at, items: { [item.id]: item } }, termVersions: { [partialVersion.id]: partialVersion },
    completions: { [check.id]: check }, seals: { [seal.id]: seal }, corrections: { [correction.id]: correction } };
  const op = (value, baseRevision = 0) => ({ id: crypto.randomUUID(), baseRevision, record: { protocolHistory: value } });
  const exchange = (value = null) => exchangeSharedTask(db, A, value);
  try {
    const first = op(history);
    const firstHead = { record: first.record, revision: 1 };
    const receipt = { status: "accepted", operationId: first.id, revision: 1 };
    const wrongEvidence = structuredClone(history);
    wrongEvidence.completions[check.id].runId = "another-phase";
    await assert.rejects(exchange(op(wrongEvidence)), /Invalid Protocol history evidence/);
    const wrongDate = { ...history, seals: { [seal.id]: { ...seal, dateKey: "2026-02-30" } } };
    await assert.rejects(exchange(op(wrongDate)), /Invalid Protocol history evidence/);
    const wrongSnapshot = { ...history, seals: { [seal.id]: { ...seal, terms: [null] } } };
    await assert.rejects(exchange(op(wrongSnapshot)), /Invalid Protocol history snapshot term/);
    const wrongTerm = { ...history, termVersions: { [partialVersion.id]: { ...partialVersion,
      terms: [{ id: item.id, text: {}, kind: item.kind }] } } };
    await assert.rejects(exchange(op(wrongTerm)), /Invalid Protocol history snapshot term/);
    for (const override of [{ name: {} }, { days: "7" }, { days: 367 }, { days: 1.5 }]) {
      await assert.rejects(exchange(op({ ...history, run: { ...history.run, ...override } })), /Invalid Protocol history import/);
    }
    await assert.rejects(exchange(op({ ...history, run: { ...history.run, status: "active" } })), /Invalid Protocol history import/);
    await assert.rejects(exchange(op({ ...history, run: { ...history.run, status: "draft" } })), /Invalid Protocol history import/);
    await assert.rejects(exchangeSharedTask(db, B, first, A), /Invalid Protocol history owner/);
    await assert.rejects(exchangeSharedTask(db, null, first, A, "anon"), /permission denied/);
    assert.deepEqual(await exchange(first), receipt);
    assert.deepEqual(await exchange(first), receipt);
    assert.deepEqual(await exchange(), [firstHead]);
    assert.deepEqual(await exchange(op(history)), { status: "history-exists", head: firstHead });
    const changed = { ...history, run: { ...history.run, name: "Different words" } };
    assert.deepEqual(await exchange(op(changed)), { status: "conflict", head: firstHead });
    await assert.rejects(exchange({ ...first, record: { protocolHistory: changed } }), /operation ID reused/);

    const archivedAt = "2026-11-05T04:00:00.000Z";
    const archived = { ...history, run: { ...history.run, archivedAt, updatedAt: archivedAt } };
    await assert.rejects(exchange(op({ ...archived, run: { ...archived.run, name: "Rewrite the past" } }, 1)), /history is read only/);
    const archive = op(archived, 1);
    const archiveReceipt = { status: "accepted", operationId: archive.id, revision: 2 };
    assert.deepEqual(await exchange(archive), archiveReceipt);
    assert.deepEqual(await exchange(archive), archiveReceipt);
    assert.deepEqual(await exchange(first), receipt);
    const archivedHead = { record: archive.record, revision: 2 };
    assert.deepEqual(await exchange(op(history)), { status: "conflict", head: archivedHead });
    await assert.rejects(exchange(op(history, 2)), /history is read only/);
    assert.deepEqual(await exchange(), [archivedHead]);
    assert.deepEqual(await exchangeSharedTask(db, B), []);
    assert.equal((await exchangeSharedTask(db, B, op(history))).status, "accepted", "IDs are account-scoped");

    await db.query("delete from auth.users where id = $1", [A]);
    assert.deepEqual((await db.query("select count(*)::int as count from circle_private.protocol_history_heads where owner_id = $1", [A])).rows,
      [{ count: 0 }]);
    assert.deepEqual((await db.query("select count(*)::int as count from circle_private.shared_task_receipts where owner_id = $1", [A])).rows,
      [{ count: 0 }]);
    assert.equal((await exchangeSharedTask(db, B)).length, 1);
  } finally {
    await db.close();
  }
});

test("Imported Protocol history stays out of the live phase sequence and shares identity checks", async () => {
  const db = await sharedTaskDatabase();
  const day = "2026-08-12";
  const op = (record, baseRevision = 0) => ({ id: crypto.randomUUID(), baseRevision, record });
  const phase = (id, previousPhaseId = null) => {
    const draft = startProtocolDraft(createEmptyState(), id).state;
    const term = addProtocolItem(draft, id, "non-negotiable", `${id}-term`);
    const ready = updateProtocolItem(setProtocolDays(term.state, id, 1), id, term.id, "Read a page");
    const { protocol } = beginProtocolRun(ready, id, day);
    return { protocol, phase: { id, previousPhaseId, run: protocol.runs[id], termVersions: protocol.termVersions,
      completions: protocol.completions, seals: protocol.seals } };
  };
  const exchange = (value = null) => exchangeSharedTask(db, A, value);
  try {
    const historicalIdentity = "older-archived";
    const older = phase(historicalIdentity).phase;
    const archivedAt = "2026-11-05T04:00:00.000Z";
    const history = { id: older.id, run: { ...older.run, status: "ended", archivedAt, updatedAt: archivedAt },
      termVersions: older.termVersions, completions: older.completions, seals: older.seals, corrections: {} };
    assert.equal((await exchange(op({ protocolHistory: history }))).revision, 1);
    await assert.rejects(exchange(op({ protocolPhase: older })), /already belongs to imported history/);
    const live = phase("live");
    assert.equal((await exchange(op({ protocolPhase: live.phase }))).revision, 1);
    const initialState = { ...createEmptyState(), protocol: live.protocol };
    const complete = sealProtocolDay(toggleProtocolRecordItem(initialState, "live", "live-term", day), day).protocol;
    const saved = { ...live.phase, run: complete.runs.live, completions: complete.completions, seals: complete.seals };
    const savedOp = op({ protocolPhase: saved }, 1);
    assert.equal((await exchange(savedOp)).revision, 2);
    const { previousPhaseId: predecessor, ...payload } = saved;
    assert.equal(predecessor, null);
    const normalHead = { record: savedOp.record, revision: 2 };
    assert.deepEqual(await exchange(op({ protocolHistory: { ...payload, corrections: {} } })),
      { status: "history-exists", head: normalHead });
    assert.deepEqual(await exchange(op({ protocolHistory: { ...payload, run: { ...payload.run, name: "Other copy" }, corrections: {} } })),
      { status: "conflict", head: normalHead });
    assert.equal((await exchange(op({ protocolPhase: phase("next", "live").phase }))).revision, 1);
    const heads = await exchange();
    assert.equal(heads.filter(head => head.record.protocolHistory).length, 1);
    assert.deepEqual(heads.find(head => head.record.protocolHistory).record.protocolHistory, history);
  } finally {
    await db.close();
  }
});

test("Week reviews are immutable, exact-retry safe and scoped to the account", async () => {
  const db = await sharedTaskDatabase();
  const review = { weekKey: "2026-11-02", kept: false, fed: "", moved: "A little on Tuesday",
    blocked: "", keep: "Make some time", reviewedAt: at };
  const operation = weekReview => ({ id: crypto.randomUUID(), baseRevision: 0, record: { weekReview } });
  const exchange = (op = null) => exchangeSharedTask(db, A, op);
  try {
    assert.deepEqual(await exchange(), []);
    await assert.rejects(exchange(operation({ ...review, weekKey: "2026-11-03" })), /Invalid Week review date/);
    await assert.rejects(exchange(operation({ ...review, nextWeekGoal: "Must not replay" })), /Invalid Week review/);
    const first = operation(review);
    const receipt = { status: "accepted", operationId: first.id, revision: 1 };
    assert.deepEqual(await exchange(first), receipt);
    assert.deepEqual(await exchange(first), receipt);
    await assert.rejects(exchange({ ...first, record: { weekReview: { ...review, kept: true } } }), /operation ID reused/);
    assert.deepEqual(await exchange(operation({ ...review, moved: "Competing local words" })),
      { status: "conflict", head: { record: first.record, revision: 1 } });
    assert.equal((await exchange(operation({ ...review, weekKey: "2026-10-26" }))).status, "accepted");
    assert.deepEqual((await exchange()).map(({ record }) => record.weekReview.weekKey), ["2026-10-26", "2026-11-02"]);
    assert.deepEqual(await exchangeSharedTask(db, B), []);
    await assert.rejects(exchangeSharedTask(db, B, first, A), /Invalid Week review owner/);
    await assert.rejects(exchangeSharedTask(db, null, null, A, "anon"), /permission denied/);
  } finally {
    await db.close();
  }
});

test("Week sync commits the review and Protocol rollover together with exact receipts", async t => {
  t.mock.timers.enable({ apis: ["Date"], now: new Date("2026-12-21T12:00:00Z") });
  const db = await sharedTaskDatabase();
  const exchange = (operation = null) => exchangeSharedTask(db, A, operation);
  const start = (id, day) => {
    let state = startProtocolDraft(createEmptyState(), id).state;
    state = setProtocolDays(state, id, 7);
    state = addProtocolItem(state, id, "non-negotiable", `${id}-term`).state;
    state = updateProtocolItem(state, id, `${id}-term`, `Keep ${id}`);
    return setProtocolSlipLine(beginProtocolRun(state, id, day), id, "Try again after breakfast");
  };
  const phase = (state, id, baseRevision = 0, previousPhaseId = null) => ({
    id: crypto.randomUUID(), baseRevision, record: { protocolPhase: {
      id, previousPhaseId, run: state.protocol.runs[id], termVersions: state.protocol.termVersions,
      completions: state.protocol.completions, seals: state.protocol.seals,
    } },
  });
  const roll = (weekKey, ...protocolChanges) => ({ id: crypto.randomUUID(), baseRevision: 0, record: {
    weekReview: { weekKey, reviewedAt: at, kept: true, fed: "", moved: "", blocked: "", keep: "Keep some time" },
    protocolChanges,
  } });
  try {
    const first = start("first", "2026-12-07");
    const initial = roll("2026-11-30", phase(first, "first"));
    const receipt = { status: "accepted", operationId: initial.id, revision: 1 };
    assert.deepEqual(await exchange(initial), receipt);
    assert.deepEqual(await exchange(initial), receipt);
    const changed = structuredClone(initial);
    changed.record.weekReview.keep = "Rewrite a finished review";
    await assert.rejects(exchange(changed), /operation ID reused/);
    const competing = roll("2026-11-30", phase(start("duplicate", "2026-12-07"), "duplicate"));
    assert.deepEqual(await exchange(competing), { status: "week-protocol-conflict" });

    const day = "2026-12-07";
    const kept = sealProtocolDay(toggleProtocolRecordItem(first, "first", "first-term", day), day);
    await exchange(phase(kept, "first", 1));
    const close = phase(endProtocolRun(kept, "first"), "first", 2);
    const second = start("second", "2026-12-14");
    const before = await exchange();
    const badStart = roll("2026-12-07", close, phase(second, "second", 0, "missing"));
    assert.deepEqual(await exchange(badStart), { status: "week-protocol-conflict" });
    assert.deepEqual(await exchange(), before, "late conflict rolls back the review and phase closure");
    const staleClose = roll("2026-12-07", phase(endProtocolRun(first, "first"), "first", 1));
    assert.deepEqual(await exchange(staleClose), { status: "week-protocol-conflict" });
    assert.deepEqual(await exchange(), before);
    const next = roll("2026-12-07", close, phase(second, "second", 0, "first"));
    const nextReceipt = { status: "accepted", operationId: next.id, revision: 1 };
    assert.deepEqual(await exchange(next), nextReceipt, "rolled-back child receipt is reusable");
    assert.deepEqual(await exchange(next), nextReceipt);
    const heads = await exchange();
    assert.deepEqual(heads.filter(head => head.record.weekReview).map(head => head.record.weekReview.weekKey),
      ["2026-11-30", "2026-12-07"]);
    const history = heads.find(head => head.record.protocolPhase?.id === "first").record.protocolPhase;
    assert.equal(history.run.status, "ended");
    assert.deepEqual(history.termVersions, kept.protocol.termVersions);
    assert.deepEqual(history.completions, kept.protocol.completions);
    assert.deepEqual(history.seals, kept.protocol.seals);
    assert.equal(heads.find(head => head.record.protocolPhase?.id === "second").record.protocolPhase.run.slipLine,
      "Try again after breakfast");
    const lastDay = "2026-12-20";
    const sealed = sealProtocolDay(toggleProtocolRecordItem(second, "second", "second-term", lastDay), lastDay);
    assert.equal((await exchange(phase(sealed, "second", 1, "first"))).revision, 2);
    const third = phase(start("third", "2026-12-21"), "third", 0, "second");
    assert.equal((await exchange(roll("2026-12-14", third))).status, "accepted");
    const completed = (await exchange()).find(head => head.record.protocolPhase?.id === "second");
    assert.equal(completed.revision, 2, "Week does not write another revision to a sealed phase");
    assert.equal(completed.record.protocolPhase.run.status, "completed");
    assert.deepEqual(completed.record.protocolPhase.seals, sealed.protocol.seals);
    assert.deepEqual(await exchangeSharedTask(db, B), []);
    await assert.rejects(exchangeSharedTask(db, B, next, A), /Invalid Week Protocol owner/);
    await assert.rejects(exchangeSharedTask(db, null, next, A, "anon"), /permission denied/);
  } finally {
    await db.close();
  }
});

test("Routine template adopts atomically, replays exactly and rejects an active duplicate", async () => {
  const db = await sharedTaskDatabase();
  const make = (answer, version = 1, dateKey = "2026-12-03") => {
    const { template, question, sourceId } = routineSyncFixture();
    const operationId = crypto.randomUUID();
    const { state, id } = addRoutineTemplate(createEmptyState(), { template, sourceId, version,
      operationId, answers: { [question.answerKey]: answer }, dateKey, shared: true });
    const group = state.templateAdoptions[id];
    const items = group.records.map(ref => {
      const definition = { ...(ref.kind === "habit" ? state.habits.definitions[ref.id] : state.tasks.items[ref.id]) };
      delete definition.templateAdoptionId;
      return { [ref.kind]: definition };
    });
    return JSON.parse(JSON.stringify({ id: operationId, baseRevision: 0, record: { group, items } }));
  };
  const exchange = operation => exchangeSharedTask(db, A, operation);
  try {
    const invalid = make("Invalid group");
    invalid.record.items[1].task.status = "completed";
    await assert.rejects(exchange(invalid), /Invalid Routine template definition/);
    assert.deepEqual(await exchange(null), []);
    const winner = make("First answer");
    assert.deepEqual(await exchange(winner), { status: "accepted", operationId: winner.id, revision: 1 });
    assert.deepEqual(await exchange(winner), { status: "accepted", operationId: winner.id, revision: 1 });
    const loser = make("Second answer", 2);
    assert.deepEqual(await exchange(loser), { status: "duplicate", head: { revision: 1, record: winner.record } });
    assert.deepEqual(await exchangeSharedTask(db, B), []);
    await assert.rejects(exchangeSharedTask(db, B, winner, A), /Invalid Routine template owner/);
    const [habit, task] = winner.record.items;
    assert.equal((await exchange({ id: crypto.randomUUID(), baseRevision: 1,
      record: { habit: { ...habit.habit, status: "archived" } } })).revision, 2);
    assert.equal((await exchange(loser)).status, "duplicate");
    assert.equal((await exchange({ id: crypto.randomUUID(), baseRevision: 1,
      record: { task: { ...task.task, status: "archived" } } })).revision, 2);
    assert.equal((await exchange(make("Fresh adoption", 2))).status, "accepted");
    const groups = (await exchange(null)).filter(({ record }) => record.group);
    assert.equal(groups.length, 2);
    assert.deepEqual(groups.find(({ record }) => record.group.operationId === winner.id).record, winner.record);
  } finally {
    await db.close();
  }
});

test("shared task receipts, original completion day, conflict, archive and owner isolation", async () => {
  const db = await sharedTaskDatabase();
  const exchange = (operation = null) => exchangeSharedTask(db, A, operation);
  const day = "2026-11-04";
  const task = { id: "task", text: "Read five pages", status: "open", createdAt: at, updatedAt: at, completedAt: null };
  const record = { task, step: { id: "step", taskId: "task", goalId: "goal", dateKey: day, createdAt: at },
    goal: { id: "goal", scope: "week", dateKey: "2026-11-02", text: "Read this week" } };
  const operation = (baseRevision, snapshot) => ({ id: crypto.randomUUID(), baseRevision, record: snapshot });
  try {
    assert.deepEqual(await exchange(), []);
    await assert.rejects(exchange(operation(0, { ...record, task: { ...task, text: " " } })), /Invalid shared task operation/);
    await assert.rejects(exchangeSharedTask(db, B, operation(0, record), A), /Invalid shared task owner/);
    await assert.rejects(exchangeSharedTask(db, null, null, A, "anon"), /permission denied/);
    const first = operation(0, record);
    assert.deepEqual(await exchange(first), { status: "accepted", operationId: first.id, revision: 1 });
    await assert.rejects(exchange({ ...first, baseRevision: 1 }), /operation ID reused/);
    const finished = { ...record, task: { ...task, status: "completed", completedAt: at, completionSnapshot: { dateKey: day, text: task.text } } };
    const finish = operation(1, finished);
    const receipt = { status: "accepted", operationId: finish.id, revision: 2 };
    assert.deepEqual(await exchange(finish), receipt);
    assert.deepEqual(await exchange(finish), receipt);
    assert.deepEqual(await exchange(operation(1, record)), { status: "conflict", head: { record: finished, revision: 2 } });
    assert.deepEqual(await exchangeSharedTask(db, B), []);
    assert.equal((await exchange(operation(2, record))).revision, 3);
    const archived = { ...record, task: { ...task, status: "archived" } };
    assert.equal((await exchange(operation(3, archived))).revision, 4);
    assert.deepEqual(await exchange(), [{ record: archived, revision: 4 }]);
    const counts = await db.query("select (select count(*)::int from circle_private.shared_task_heads) as heads, (select count(*)::int from circle_private.shared_task_receipts) as receipts");
    assert.deepEqual(counts.rows, [{ heads: 1, receipts: 4 }]);
  } finally {
    await db.close();
  }
});

test("Routine habits retain dated wording, explicit Undo and the existing Imprint identity", async () => {
  const db = await sharedTaskDatabase();
  const exchange = operation => exchangeSharedTask(db, A, operation);
  const op = (baseRevision, record) => ({ id: crypto.randomUUID(), baseRevision, record });
  const firstDay = "2026-11-04";
  const secondDay = "2026-11-05";
  const habit = { id: "habit-synthetic", action: "Read a page", text: "Read a page", cue: "After dinner",
    identity: "I am a reader", status: "active", createdAt: at, updatedAt: at };
  const check = (habitId, dateKey, snapshot = habit) => ({ id: `${dateKey}:${habitId}`, habitId, dateKey,
    snapshot: { action: snapshot.action, text: snapshot.text, cue: snapshot.cue, identity: snapshot.identity },
    completed: true, completedAt: at, updatedAt: at });
  try {
    const setupId = "imprint-setup-habit-v1";
    const setupCheck = op(0, { habitCheck: check(setupId, firstDay) });
    await assert.rejects(exchange(setupCheck), /Missing Routine habit definition/);
    await assert.rejects(exchange(op(0, { habit: { ...habit, id: setupId } })), /Invalid Routine habit definition/);
    await db.query("insert into circle_private.imprint_setup (owner_id, revision, draft, habit, completed) values ($1,1,'{}',$2,true)", [A, habit]);
    assert.equal((await exchange(setupCheck)).revision, 1);
    await assert.rejects(exchangeSharedTask(db, B, setupCheck), /Missing Routine habit definition/);

    const once = { ...habit, schedule: { mode: "once", start: firstDay } };
    const ongoing = { ...habit, schedule: { mode: "ongoing", start: firstDay } };
    const daily = { ...habit, schedule: { mode: "daily", start: firstDay, end: secondDay, days: 2 } };
    for (const [revision, definition] of [once, ongoing, daily].entries()) {
      assert.equal((await exchange(op(revision, { habit: definition }))).revision, revision + 1);
    }
    const first = check(habit.id, firstDay);
    const second = check(habit.id, secondDay);
    assert.equal((await exchange(op(0, { habitCheck: first }))).revision, 1);
    assert.equal((await exchange(op(0, { habitCheck: second }))).revision, 1);
    const renamed = { ...daily, action: "Read two pages", text: "Read two pages" };
    assert.equal((await exchange(op(3, { habit: renamed }))).revision, 4);
    const undone = { ...second, completed: false, completedAt: null };
    const undo = op(1, { habitCheck: undone });
    const receipt = { status: "accepted", operationId: undo.id, revision: 2 };
    assert.deepEqual(await exchange(undo), receipt);
    assert.deepEqual(await exchange(undo), receipt);
    assert.deepEqual(await exchange(op(1, { habitCheck: second })),
      { status: "conflict", head: { revision: 2, record: { habitCheck: undone } } });
    assert.equal((await exchange(op(4, { habit: { ...renamed, status: "archived" } }))).revision, 5);
    assert.equal((await exchange(op(4, { habit: renamed }))).status, "conflict");
    const heads = await exchange(null);
    assert.deepEqual(heads.filter(({ record }) => record.habitCheck?.habitId === habit.id)
      .map(({ record }) => record.habitCheck), [first, undone]);
    assert.deepEqual(await exchangeSharedTask(db, B), []);
    await assert.rejects(exchangeSharedTask(db, B, undo, A), /Invalid Routine habit owner/);
    await assert.rejects(exchangeSharedTask(db, null, setupCheck, A, "anon"), /permission denied/);
  } finally {
    await db.close();
  }
});

test("standalone Routine task and dated checks have independent revisions", async () => {
  const db = await sharedTaskDatabase();
  const exchange = (baseRevision, record) => exchangeSharedTask(db, A, {
    id: crypto.randomUUID(), baseRevision, record,
  });
  const task = { id: "routine-task", status: "open", text: "Read a page", completedAt: null };
  const dayOne = "2026-11-04";
  const dayTwo = "2026-11-05";
  const completion = dateKey => ({
    id: `${dateKey}:${task.id}`, dateKey, taskId: task.id, text: task.text,
    completed: true, updatedAt: at, completedAt: at,
  });
  try {
    assert.equal((await exchange(0, { task })).revision, 1);
    const onceDone = { ...task, status: "completed", completedAt: at,
      completionSnapshot: { dateKey: dayOne, text: task.text } };
    assert.equal((await exchange(1, { task: onceDone })).revision, 2);
    assert.equal((await exchange(2, { task })).revision, 3);
    const daily = { ...task, schedule: { mode: "daily", start: dayOne, end: dayTwo, days: 2 } };
    assert.equal((await exchange(3, { task: daily })).revision, 4);
    await assert.rejects(exchange(0, { completion: { ...completion(dayOne), id: "wrong" } }), /Invalid Routine completion/);
    const first = completion(dayOne);
    const second = completion(dayTwo);
    assert.equal((await exchange(0, { completion: first })).revision, 1);
    assert.equal((await exchange(0, { completion: second })).revision, 1);
    const edited = { ...task, text: "Read two pages", schedule: { mode: "once", start: dayTwo, days: null, end: null } };
    assert.equal((await exchange(4, { task: edited })).revision, 5);
    const undone = { ...second, completed: false, completedAt: null };
    const undo = { id: crypto.randomUUID(), baseRevision: 1, record: { completion: undone } };
    const accepted = { status: "accepted", operationId: undo.id, revision: 2 };
    assert.deepEqual(await exchangeSharedTask(db, A, undo), accepted);
    assert.deepEqual(await exchangeSharedTask(db, A, undo), accepted);
    assert.deepEqual(await exchange(1, { completion: second }),
      { status: "conflict", head: { record: { completion: undone }, revision: 2 } });
    const archived = { ...edited, status: "archived" };
    assert.equal((await exchange(5, { task: archived })).revision, 6);
    assert.equal((await exchange(5, { task: edited })).status, "conflict");
    const heads = await exchangeSharedTask(db, A);
    assert.deepEqual(heads.find(head => head.record.task), { revision: 6, record: { task: archived } });
    assert.deepEqual(heads.filter(head => head.record.completion).map(head => head.record.completion), [first, undone]);
    assert.deepEqual(await exchangeSharedTask(db, B), []);
    await assert.rejects(exchangeSharedTask(db, B, undo), /Missing Routine task/);
  } finally {
    await db.close();
  }
});
