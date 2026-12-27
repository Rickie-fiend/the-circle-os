import { assertAccountScope, scopedTransaction, type AccountScope } from "./account-scope";
import type { CircleState } from "./circle-os-shell";
import { setupHabitId } from "./imprint-setup-store";
import type { WeekRecord } from "./week-app-model.js";

type Task = CircleState["tasks"]["items"][string];
type TaskSnapshot = {
  task: Task;
} & ({ step?: never; goal?: never } | {
  step: CircleState["goals"]["steps"][string];
  goal: CircleState["goals"]["items"][string];
});
type Habit = CircleState["habits"]["definitions"][string];
type HabitCheck = CircleState["habits"]["completions"][string];
type HabitSnapshot = { habit: Habit } | { habitCheck: HabitCheck };
type Adoption = { group: CircleState["templateAdoptions"][string]; items: (TaskSnapshot | { habit: Habit })[] };
type Protocol = CircleState["protocol"];
type Phase = Pick<Protocol, "termVersions" | "completions" | "seals"> & {
  id: string; previousPhaseId: string | null; run: Protocol["runs"][string];
};
type ProtocolHistory = Omit<Phase, "previousPhaseId"> & Pick<Protocol, "corrections">;
type PhaseOperation = { id: string; baseRevision: number; record: { protocolPhase: Phase } };
type WeekSnapshot = { weekReview: WeekRecord; protocolChanges?: PhaseOperation[] };
type WeekGoal = CircleState["goals"]["items"][string];
type WeekGoalCompletion = { weekGoalCompletion: WeekGoal };
type Snapshot = TaskSnapshot | HabitSnapshot | Adoption | WeekSnapshot | WeekGoalCompletion | { protocolPhase: Phase } | { protocolHistory: ProtocolHistory } | {
  completion: NonNullable<CircleState["tasks"]["completions"]>[string];
};
type Head = { record: Snapshot; revision: number };
type Operation = { id: string; baseRevision: number; record: Snapshot; viaWeekReview?: string };
type HistoryApproval = { id: string; revoked: boolean; removeCopy: boolean };
type Entry = { head?: Head; pending?: Operation[]; competing?: Snapshot[]; localWeek?: WeekRecord; weekPhaseKeys?: string[];
  historyApproval?: HistoryApproval; localHistory?: ProtocolHistory };
type Ledger = Record<string, Entry>;
type Reply = { status: "accepted"; operationId: string; revision: number }
  | { status: "conflict"; head: Head }
  | { status: "history-exists"; head: Head }
  | { status: "history-revoked"; phaseId: string }
  | { status: "duplicate"; head: Head }
  | { status: "week-protocol-conflict" };
type RequestSync = (input: string, init: RequestInit) => Promise<Response>;

const changed = "circle-shared-task-sync-changed";
const inFlight = new WeakSet<AccountScope>();

function transaction(scope: AccountScope, change?: (ledger: Ledger) => boolean) {
  if (scope.kind !== "account") throw new Error("Sign in to sync shared tasks.");
  return scopedTransaction<Ledger>(scope, "circle-shared-task-sync", "records", change ? "readwrite" : "readonly",
    db => { db.createObjectStore("records"); },
    (store, result, fail) => {
      const request = store.get("ledger");
      request.onsuccess = () => {
        try {
          const ledger: Ledger = Object.assign(Object.create(null), request.result);
          if (change?.(ledger)) store.put(ledger, "ledger");
          result(ledger);
        } catch (error) { fail(error instanceof Error ? error : new Error("Could not save shared task.")); }
      };
    });
}

export const readSharedTaskSync = (scope: AccountScope) => transaction(scope);

function announce(scope: AccountScope) {
  assertAccountScope(scope);
  window.dispatchEvent(new CustomEvent(changed, { detail: scope.accountId }));
}

export function watchSharedTaskSync(scope: AccountScope, refresh: () => void) {
  const listener = (event: Event) => { if ((event as CustomEvent).detail === scope.accountId) refresh(); };
  window.addEventListener(changed, listener);
  return () => window.removeEventListener(changed, listener);
}

const visible = (entry: Entry) => entry.pending?.at(-1)?.record ?? entry.head?.record;
const revision = (entry: Entry) => (entry.head?.revision ?? 0) + (entry.pending?.length ?? 0);
const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);
const habitKey = (id: string) => `routine-habit:${id}`;
const habitCheckKey = (id: string) => `routine-habit-day:${id}`;
const adoptionId = (record: Adoption) => `routine-${record.group.operationId}`;
function recordKey(record: Snapshot) {
  if ("weekGoalCompletion" in record) return `week-goal:${record.weekGoalCompletion.id}`;
  if ("protocolPhase" in record) return `protocol-phase:${record.protocolPhase.id}`;
  if ("protocolHistory" in record) return `protocol-phase:${record.protocolHistory.id}`;
  if ("weekReview" in record) return `week-review:${record.weekReview.weekKey}`;
  if ("group" in record) return `routine-template:${adoptionId(record)}`;
  if ("habit" in record) return habitKey(record.habit.id);
  if ("habitCheck" in record) return habitCheckKey(record.habitCheck.id);
  if ("completion" in record) return `routine-day:${record.completion.id}`;
  return record.task.id;
}

export function projectSharedTasks(state: CircleState, ledger: Ledger): CircleState {
  const groupByItem = new Map<string, string>();
  for (const entry of Object.values(ledger)) {
    const record = visible(entry);
    if (record && "group" in record) {
      const id = adoptionId(record);
      for (const item of record.group.records ?? []) groupByItem.set(item.id, id);
      if (!same(state.templateAdoptions[id], record.group)) {
        state = { ...state, templateAdoptions: { ...state.templateAdoptions, [id]: record.group } };
      }
    }
    for (const lost of entry.competing ?? []) {
      if ("protocolPhase" in lost && !entry.head && !entry.pending?.length) {
        state = projectProtocolPhase(state, lost.protocolPhase.id);
        continue;
      }
      if (!("group" in lost) || !state.templateAdoptions[adoptionId(lost)]) continue;
      const definitions = { ...state.habits.definitions };
      const habits = { ...state.habits.completions };
      const items = { ...state.tasks.items };
      const tasks = { ...state.tasks.completions };
      const templateAdoptions = { ...state.templateAdoptions };
      delete templateAdoptions[adoptionId(lost)];
      for (const item of lost.group.records ?? []) {
        if (item.kind === "habit") delete definitions[item.id];
        else delete items[item.id];
        for (const [key, check] of Object.entries(habits)) if (check.habitId === item.id) delete habits[key];
        for (const [key, check] of Object.entries(tasks)) if (check.taskId === item.id) delete tasks[key];
      }
      state = { ...state, templateAdoptions, habits: { ...state.habits, definitions, completions: habits },
        tasks: { ...state.tasks, items, completions: tasks } };
    }
  }
  for (const [id, entry] of Object.entries(ledger)) {
    const approval = entry.historyApproval;
    if (approval?.revoked && approval.removeCopy && state.protocol.runs[approval.id]?.sharedProtocolHistory) {
      state = projectProtocolPhase(state, approval.id, entry.localHistory);
    }
    const record = visible(entry);
    if (!record && entry.localWeek && entry.competing?.length &&
        sameWeekReview(state.weeks[entry.localWeek.weekKey], entry.localWeek)) {
      const weeks = { ...state.weeks };
      delete weeks[entry.localWeek.weekKey];
      state = { ...state, weeks };
    }
    if (!record || "group" in record) continue;
    if ("weekGoalCompletion" in record) {
      const saved = record.weekGoalCompletion;
      const local = state.goals.items[saved.id];
      if (local?.removedAt || (local?.status === saved.status && local.completedAt === saved.completedAt)) continue;
      const goal = local ? { ...local, status: saved.status, completedAt: saved.completedAt } : saved;
      state = { ...state, goals: { ...state.goals, items: { ...state.goals.items, [saved.id]: goal } } };
      continue;
    }
    if ("protocolPhase" in record) {
      state = projectProtocolPhase(state, record.protocolPhase.id, record.protocolPhase, revision(entry));
      continue;
    }
    if ("protocolHistory" in record) {
      if (!entry.head || (approval?.revoked && approval.removeCopy)) continue;
      const local = state.protocol.runs[record.protocolHistory.id];
      if ((local?.status === "active" || local?.status === "draft") && typeof local.sharedProtocolRevision !== "number") continue;
      state = projectProtocolPhase(state, record.protocolHistory.id, record.protocolHistory, revision(entry));
      continue;
    }
    if ("weekReview" in record) {
      const review = record.weekReview;
      if (!sameWeekReview(state.weeks[review.weekKey], review)) {
        state = { ...state, weeks: { ...state.weeks, [review.weekKey]: review } };
      }
      continue;
    }
    if ("habit" in record) {
      const local = state.habits.definitions[record.habit.id];
      const group = groupByItem.get(record.habit.id) ?? local?.templateAdoptionId;
      const habit = { ...record.habit, ...(group && { templateAdoptionId: group }), sharedHabitRevision: revision(entry) };
      if (local?.sharedHabitDraft || same(local, habit)) continue;
      state = { ...state, habits: { ...state.habits,
        definitions: { ...state.habits.definitions, [habit.id]: habit },
      } };
      continue;
    }
    if ("habitCheck" in record) {
      const check = { ...record.habitCheck, sharedHabitRevision: revision(entry) };
      if (same(state.habits.completions[check.id], check)) continue;
      state = { ...state, habits: { ...state.habits,
        completions: { ...state.habits.completions, [check.id]: check },
      } };
      continue;
    }
    if ("completion" in record) {
      const completion = { ...record.completion, sharedTaskRevision: revision(entry) };
      if (same(state.tasks.completions?.[completion.id], completion)) continue;
      state = { ...state, tasks: { ...state.tasks,
        completions: { ...state.tasks.completions, [completion.id]: completion },
      } };
      continue;
    }
    const local = state.tasks.items[id];
    if (local?.sharedTaskDraft) continue;
    const { task, step, goal } = record;
    const group = groupByItem.get(id) ?? local?.templateAdoptionId;
    const projected = { ...task, ...(group && { templateAdoptionId: group }), sharedTaskRevision: revision(entry) };
    if (same(local, projected) && (!step || (state.goals.steps[step.id] && state.goals.items[goal.id]))) continue;
    state = {
      ...state,
      tasks: { ...state.tasks, items: { ...state.tasks.items, [id]: projected } },
      goals: step && goal ? {
        ...state.goals,
        items: { ...state.goals.items, [goal.id]: state.goals.items[goal.id] ?? goal },
        steps: { ...state.goals.steps, [step.id]: step },
      } : state.goals,
    };
  }
  return state;
}

function phaseRecords<T extends Record<string, unknown>>(records: Record<string, T> | undefined, id: string, matching = true) {
  return Object.fromEntries(Object.entries(records ?? {}).filter(([, record]) => (record.runId === id) === matching));
}

function projectProtocolPhase(state: CircleState, id: string, phase?: Phase | ProtocolHistory, version?: number): CircleState {
  const local = state.protocol;
  if (!phase && !local.runs[id]) return state;
  const runs = { ...local.runs };
  const history = phase && "corrections" in phase ? phase : undefined;
  if (phase) runs[id] = version === undefined ? phase.run
    : { ...phase.run, sharedProtocolRevision: version, ...(history && { sharedProtocolHistory: true }) };
  else delete runs[id];
  const protocol = {
    ...local, runs,
    termVersions: { ...phaseRecords(local.termVersions, id, false), ...phase?.termVersions },
    completions: { ...phaseRecords(local.completions, id, false), ...phase?.completions },
    seals: { ...phaseRecords(local.seals, id, false), ...phase?.seals },
    corrections: history || (!phase && local.runs[id]?.sharedProtocolHistory)
      ? { ...phaseRecords(local.corrections, id, false), ...history?.corrections } : local.corrections,
  };
  return same(local, protocol) ? state : { ...state, protocol };
}

function latestProtocolPhase(ledger: Ledger) {
  const phases = Object.values(ledger).flatMap(entry => {
    const record = visible(entry);
    return record && "protocolPhase" in record ? [record.protocolPhase] : [];
  });
  const predecessors = new Set(phases.map(phase => phase.previousPhaseId));
  return phases.find(phase => !predecessors.has(phase.id));
}

function protocolEvidence(protocol: Protocol, id: string) {
  const run = { ...protocol.runs[id] };
  delete run.sharedProtocolRevision;
  delete run.sharedProtocolHistory;
  return {
    id, run, termVersions: phaseRecords(protocol.termVersions, id),
    completions: phaseRecords(protocol.completions, id), seals: phaseRecords(protocol.seals, id),
  };
}

function phaseSnapshot(protocol: Protocol, id: string, previousPhaseId: string | null) {
  return { protocolPhase: { ...protocolEvidence(protocol, id), previousPhaseId } };
}

export function queueProtocolPhase(scope: AccountScope, protocol: Protocol, id: string, expected: number) {
  const key = `protocol-phase:${id}`;
  return transaction(scope, ledger => {
    const current = visible(ledger[key] ?? {});
    const previousPhaseId = current && "protocolPhase" in current ? current.protocolPhase.previousPhaseId :
      latestProtocolPhase(ledger)?.id ?? null;
    const record = phaseSnapshot(protocol, id, previousPhaseId);
    const bytes = new TextEncoder().encode(JSON.stringify(record)).length;
    if (bytes > 1_900_000) throw Error("This phase is too large for the local sync pilot.");
    return appendOperation(ledger, key, record, expected);
  });
}

export function projectSavedProtocol(state: CircleState, ledger: Ledger, id: string) {
  const key = `protocol-phase:${id}`;
  return ledger[key] ? projectSharedTasks(state, { [key]: ledger[key] }) : state;
}

export function protocolHistoryImportIds(protocol: Protocol) {
  return Object.keys(protocol.runs).filter(id => {
    const run = protocol.runs[id];
    return (run.status === "completed" || run.status === "ended") && typeof run.sharedProtocolRevision !== "number";
  });
}

function protocolHistorySnapshot(protocol: Protocol, id: string) {
  return { protocolHistory: { ...protocolEvidence(protocol, id), corrections: phaseRecords(protocol.corrections, id) } };
}

function canonical(value: unknown) {
  return JSON.stringify(value, (_key, item: unknown) => item && typeof item === "object" && !Array.isArray(item)
    ? Object.fromEntries(Object.entries(item).sort(([left], [right]) => left.localeCompare(right))) : item);
}

function sameSavedHistory(local: ProtocolHistory, saved: Snapshot) {
  if ("protocolHistory" in saved) return canonical(local) === canonical(saved.protocolHistory);
  if (!("protocolPhase" in saved)) return false;
  const { id, run, termVersions, completions, seals } = saved.protocolPhase;
  return canonical(local) === canonical({ id, run, termVersions, completions, seals, corrections: {} });
}

function retainLocalProtocolHistory(ledger: Ledger, protocol: Protocol) {
  let changed = false;
  for (const id of protocolHistoryImportIds(protocol)) {
    const record = protocolHistorySnapshot(protocol, id);
    const entry = ledger[recordKey(record)];
    const saved = entry?.head?.record;
    if (!saved || entry.pending?.length || entry.historyApproval?.revoked) continue;
    if ("protocolHistory" in saved && !entry.localHistory) {
      entry.localHistory = record.protocolHistory;
      changed = true;
    }
    if (sameSavedHistory(record.protocolHistory, saved) ||
        entry.competing?.some(copy => sameSavedHistory(record.protocolHistory, copy))) continue;
    entry.competing = [...(entry.competing ?? []), record];
    changed = true;
  }
  return changed;
}

export function protocolHistoryImportStatus(ledger: Ledger) {
  let pending = 0;
  let conflicts = 0;
  let rolledBack = 0;
  const approved: string[] = [];
  for (const entry of Object.values(ledger)) {
    if (entry.historyApproval?.revoked && (entry.historyApproval.removeCopy || entry.localHistory)) rolledBack++;
    if (entry.historyApproval && !entry.historyApproval.revoked && !entry.head && !entry.pending?.length) approved.push(entry.historyApproval.id);
    if (entry.pending?.some(item => "protocolHistory" in item.record)) pending++;
    if (entry.competing?.some(item => "protocolHistory" in item)) conflicts++;
  }
  return { pending, conflicts, approved, rolledBack };
}

export function queueProtocolHistoryImport(scope: AccountScope, protocol: Protocol, ids: string[]) {
  const eligible = new Set(protocolHistoryImportIds(protocol));
  return transaction(scope, ledger => {
    let changed = retainLocalProtocolHistory(ledger, protocol);
    for (const id of new Set(ids)) {
      if (!eligible.has(id)) continue;
      const record = protocolHistorySnapshot(protocol, id);
      const key = recordKey(record);
      const entry = ledger[key];
      if (!entry?.historyApproval || entry.historyApproval.revoked || entry.head || entry.pending?.length) continue;
      const operation = { id: crypto.randomUUID(), baseRevision: 0, record };
      if (new TextEncoder().encode(JSON.stringify({ owner: scope.accountId, operation })).length > 1_900_000) {
        throw Error("This older phase is too large to save in the sync pilot.");
      }
      ledger[key] = { ...entry, localHistory: record.protocolHistory, pending: [operation] };
      changed = true;
    }
    return changed;
  });
}

export function queueProtocolHistoryArchive(scope: AccountScope, protocol: Protocol, id: string, expected: number) {
  const key = `protocol-phase:${id}`;
  return transaction(scope, ledger => {
    const saved = visible(ledger[key] ?? {});
    if (!saved || !("protocolHistory" in saved)) return false;
    const { archivedAt, updatedAt } = protocol.runs[id];
    return appendOperation(ledger, key, {
      protocolHistory: { ...saved.protocolHistory, run: { ...saved.protocolHistory.run, archivedAt, updatedAt } },
    }, expected);
  });
}

function sameWeekReview(left: WeekRecord | undefined, right: WeekRecord) {
  return left?.weekKey === right.weekKey && left.reviewedAt === right.reviewedAt && left.kept === right.kept &&
    left.fed === right.fed && left.moved === right.moved && left.blocked === right.blocked && left.keep === right.keep;
}

export async function queueWeekReview(scope: AccountScope, review: WeekRecord) {
  return (await queueWeekReviewOutcome(scope, review)).queued;
}

export async function queueWeekReviewOutcome(scope: AccountScope, review: WeekRecord, outcome?: {
  protocol: Protocol; closing?: string; starting?: string;
}, existingReview?: WeekRecord) {
  const record: WeekSnapshot = { weekReview: review };
  const key = recordKey(record);
  let queued = false;
  const ledger = await transaction(scope, ledger => {
    if (ledger[key] || existingReview) return false;
    const operation = { id: crypto.randomUUID(), baseRevision: 0, record };
    const protocolChanges: PhaseOperation[] = [];
    const latest = outcome?.closing || outcome?.starting ? latestProtocolPhase(ledger) : undefined;
    if (outcome?.closing) {
      const key = `protocol-phase:${outcome.closing}`;
      const entry = ledger[key];
      const closed = outcome.protocol.runs[outcome.closing];
      if (!entry || !closed || !latest || latest.id !== outcome.closing || latest.run.status !== "active" ||
          revision(entry) !== closed.sharedProtocolRevision) {
        throw Error("The Protocol phase changed while saving the review. Try again.");
      }
      const { status, endedAt, updatedAt } = closed;
      protocolChanges.push({ id: crypto.randomUUID(), baseRevision: revision(entry),
        record: { protocolPhase: { ...latest, run: { ...latest.run, status, endedAt, updatedAt } } } });
    }
    if (outcome?.starting) {
      const starting = phaseSnapshot(outcome.protocol, outcome.starting, latest?.id ?? null);
      protocolChanges.push({ id: crypto.randomUUID(), baseRevision: 0, record: starting });
    }
    if (protocolChanges.length) record.protocolChanges = protocolChanges;
    if (new TextEncoder().encode(JSON.stringify({ owner: scope.accountId, operation })).length > 1_900_000) {
      throw Error("This Week review and Protocol change are too large for the local sync pilot.");
    }
    const weekPhaseKeys = protocolChanges.map(child => recordKey(child.record));
    ledger[key] = { pending: [operation], localWeek: review, weekPhaseKeys };
    for (const child of protocolChanges) {
      const phaseKey = recordKey(child.record);
      const entry = ledger[phaseKey] ?? {};
      ledger[phaseKey] = { ...entry, pending: [...(entry.pending ?? []), { ...child, viaWeekReview: operation.id }] };
    }
    queued = true;
    return true;
  });
  const entry = ledger[key];
  if (!entry) return { queued, applyPlan: false, project: (state: CircleState) => state };
  const staged = visible(entry);
  const applyPlan = Boolean(entry.localWeek && staged && "weekReview" in staged &&
    sameWeekReview(entry.localWeek, staged.weekReview) &&
    sameWeekReview(entry.localWeek, { ...review, reviewedAt: entry.localWeek.reviewedAt }));
  const records = Object.fromEntries([key, ...(entry.weekPhaseKeys ?? [])]
    .filter(id => ledger[id]).map(id => [id, ledger[id]]));
  return { queued, applyPlan, project: (state: CircleState) => projectSharedTasks(state, records) };
}

export function readSharedTasksWithWeekCopies(scope: AccountScope, localWeeks: CircleState["weeks"], localProtocol?: Protocol) {
  return transaction(scope, ledger => {
    let changed = localProtocol ? retainLocalProtocolHistory(ledger, localProtocol) : false;
    for (const review of Object.values(localWeeks)) {
      const record = { weekReview: review };
      const entry = ledger[recordKey(record)];
      const accepted = entry?.head?.record;
      if (!entry || !accepted || !("weekReview" in accepted) || sameWeekReview(review, accepted.weekReview)) continue;
      if (entry.competing?.some(copy => "weekReview" in copy && sameWeekReview(review, copy.weekReview))) continue;
      entry.competing = [...(entry.competing ?? []), record];
      changed = true;
    }
    return changed;
  });
}

export function queueSharedAdoption(scope: AccountScope, state: CircleState, id: string) {
  const group = state.templateAdoptions[id];
  if (!group?.records?.length) throw Error("This Routine group has no items.");
  const items = group.records.map(({ id, kind }) => {
    if (kind === "habit") {
      const habit = { ...state.habits.definitions[id] };
      delete habit.templateAdoptionId;
      return { habit };
    }
    const task = { ...state.tasks.items[id] };
    delete task.templateAdoptionId;
    return { task };
  });
  const record: Adoption = { group, items };
  const operation = { id: group.operationId, baseRevision: 0, record };
  if (new TextEncoder().encode(JSON.stringify({ owner: scope.accountId, operation })).length > 1_900_000) {
    throw Error("This template is too large to save in the sync pilot. Your preview is still open.");
  }
  const key = recordKey(record);
  return transaction(scope, ledger => {
    if (ledger[key]) return false;
    ledger[key] = { pending: [operation] };
    for (const item of items) ledger[recordKey(item)] = { head: { record: item, revision: 1 } };
    return true;
  });
}

export async function queueSharedTask(scope: AccountScope, state: CircleState, id: string, completionDay?: string) {
  const task = state.tasks.items[id];
  const step = Object.values(state.goals.steps).find(step => step.taskId === id);
  const goal = step && state.goals.items[step.goalId];
  if (!task || task.sharedTaskRevision === undefined || !task.text.trim() || (step && !goal?.text.trim())) return null;
  const taskRevision = task.sharedTaskRevision;
  if (taskRevision === 0 && task.status === "archived") return null;

  const completion = completionDay && state.tasks.completions?.[`${completionDay}:${id}`];
  if (completionDay && (!completion || step)) return null;
  const savedTask = { ...task };
  delete savedTask.sharedTaskRevision;
  delete savedTask.sharedTaskDraft;
  delete savedTask.templateAdoptionId;
  let record: Snapshot = step && goal ? { task: savedTask, step, goal } : { task: savedTask };
  if (completion) {
    const savedCompletion = { ...completion };
    delete savedCompletion.sharedTaskRevision;
    record = { completion: savedCompletion };
  }
  const key = recordKey(record);
  const expected = completion ? (completion.sharedTaskRevision ?? 0) : taskRevision;
  return queue(scope, key, record, expected, previous => {
    if ("completion" in record) return previous && "completion" in previous && same(previous.completion, record.completion);
    return "task" in record && previous && "task" in previous && same(previous.task, record.task) && same(previous.step, record.step);
  }, task.templateAdoptionId);
}

export function queueSharedHabit(scope: AccountScope, state: CircleState, id: string, day?: string) {
  const habit = state.habits.definitions[id];
  if (!habit || (habit.sharedHabitRevision === undefined && id !== setupHabitId)) return null;
  if (day) {
    const check = state.habits.completions[`${day}:${id}`];
    if (!check || (check.completed && !check.snapshot)) return null;
    const { sharedHabitRevision = 0, ...habitCheck } = check;
    const record = { habitCheck };
    return queue(scope, recordKey(record), record, sharedHabitRevision, undefined, habit.templateAdoptionId);
  }
  if (id === setupHabitId || habit.status === "draft" || (habit.status === "active" && !habit.action.trim()) ||
      (habit.sharedHabitRevision === 0 && habit.status === "archived")) return null;
  const saved = { ...habit };
  delete saved.sharedHabitRevision;
  delete saved.sharedHabitDraft;
  delete saved.templateAdoptionId;
  const record = { habit: saved };
  return queue(scope, recordKey(record), record, habit.sharedHabitRevision ?? 0, undefined, habit.templateAdoptionId);
}

export function queueWeekGoalCompletion(scope: AccountScope, goal: WeekGoal) {
  const record = { weekGoalCompletion: goal };
  const key = recordKey(record);
  return transaction(scope, ledger => {
    const entry = ledger[key] ?? {};
    return appendOperation(ledger, key, record, revision(entry), previous => Boolean(previous &&
      "weekGoalCompletion" in previous && previous.weekGoalCompletion.status === goal.status &&
      previous.weekGoalCompletion.completedAt === goal.completedAt));
  });
}

export function queueOccurrenceCheck(scope: AccountScope, state: CircleState, kind: 'habit' | 'task', id: string, day: string) {
  if (kind === 'habit') return queueSharedHabit(scope,state,id,day);
  const completion=state.tasks.completions?.[`${day}:${id}`];
  if(!completion || !state.tasks.items[id]) throw Error('The scheduled task is unavailable.');
  const {sharedTaskRevision=0,...saved}=completion;
  const record={completion:saved};
  return queue(scope,recordKey(record),record,sharedTaskRevision,undefined,state.tasks.items[id].templateAdoptionId);
}

function queue(scope: AccountScope, key: string, record: Snapshot, expected: number,
  unchanged: (previous: Snapshot | undefined) => boolean | undefined = previous => same(previous, record), groupId?: string) {
  return transaction(scope, ledger => {
    if (groupId && !visible(ledger[`routine-template:${groupId}`] ?? {})) return false;
    return appendOperation(ledger, key, record, expected, unchanged);
  });
}

function appendOperation(ledger: Ledger, key: string, record: Snapshot, expected: number,
  unchanged: (previous: Snapshot | undefined) => boolean | undefined = previous => same(previous, record)) {
  const entry = ledger[key] ?? {};
  if (unchanged(visible(entry))) return false;
  if ((entry.competing && !("protocolPhase" in record) && !("protocolHistory" in record) && !("weekGoalCompletion" in record)) || expected !== revision(entry)) {
    ledger[key] = { ...entry, competing: [...(entry.competing ?? []), record] };
  } else {
    ledger[key] = { ...entry, pending: [...(entry.pending ?? []), { id: crypto.randomUUID(), baseRevision: expected, record }] };
  }
  return true;
}

export function projectSavedHabit(state: CircleState, ledger: Ledger, id: string, day?: string, before?: Habit) {
  const key = day ? habitCheckKey(`${day}:${id}`) : habitKey(id);
  const entry = ledger[key];
  if (!entry || day) return entry ? projectSharedTasks(state, { [key]: entry }) : state;
  const local = state.habits.definitions[id];
  if (!local) return state;
  if (local.sharedHabitDraft && local !== before) {
    // A newer keystroke stays local, but its eventual save follows this queued revision.
    const last = entry.pending?.at(-1);
    if (!last || !("habit" in last.record) || last.baseRevision !== before?.sharedHabitRevision || entry.competing) return state;
    return { ...state, habits: { ...state.habits, definitions: { ...state.habits.definitions,
      [id]: { ...local, text: last.record.habit.text, status: last.record.habit.status, sharedHabitRevision: revision(entry) },
    } } };
  }
  return projectSharedTasks({ ...state, habits: { ...state.habits, definitions: { ...state.habits.definitions,
    [id]: { ...local, sharedHabitDraft: false },
  } } }, { [key]: entry });
}

function weekProtocolChanges(operation: Operation) {
  return "weekReview" in operation.record ? operation.record.protocolChanges : undefined;
}

function* pendingForSync(ledger: Ledger) {
  const queues = new Map<string, Operation[]>();
  for (const [key, entry] of Object.entries(ledger)) {
    if (entry.pending?.length) queues.set(key, [...entry.pending]);
  }
  let advanced: boolean;
  do {
    advanced = false;
    for (const [key, queue] of queues) {
      while (queue.length) {
        const operation = queue[0];
        if (operation.viaWeekReview) break;
        const phases = weekProtocolChanges(operation)?.map(child => queues.get(recordKey(child.record))) ?? [];
        if (phases.some(phase => phase?.some(child => child.viaWeekReview === operation.id) &&
            phase[0].viaWeekReview !== operation.id)) break;
        queue.shift();
        for (const phase of phases) if (phase?.[0]?.viaWeekReview === operation.id) phase.shift();
        advanced = true;
        yield { key, operation };
      }
    }
  } while (advanced);
}

function acceptWeekProtocol(ledger: Ledger, key: string, operation: Operation, changes: PhaseOperation[]) {
  const entry = ledger[key];
  if (entry?.pending?.[0]?.id !== operation.id || !("weekReview" in operation.record)) return false;
  ledger[key] = { ...entry, head: { record: { weekReview: operation.record.weekReview }, revision: 1 }, pending: [] };
  for (const child of changes) {
    const phaseKey = recordKey(child.record);
    const phase = ledger[phaseKey];
    if (phase?.pending?.[0]?.id !== child.id) continue;
    ledger[phaseKey] = { ...phase, head: { record: child.record, revision: child.baseRevision + 1 }, pending: phase.pending.slice(1) };
  }
  return true;
}

function rejectWeekProtocol(ledger: Ledger, key: string, operation: Operation, changes: PhaseOperation[], heads: Head[]) {
  const entry = ledger[key];
  if (entry?.pending?.[0]?.id !== operation.id) return false;
  ledger[key] = { ...entry, pending: [], competing: [...(entry.competing ?? []), operation.record] };
  for (const child of changes) {
    const phaseKey = recordKey(child.record);
    const phase = ledger[phaseKey];
    const pending = phase?.pending ?? [];
    const marker = pending.findIndex(item => item.id === child.id);
    if (marker < 0) continue;
    // Later edits were authored against the optimistic phase. Keep their
    // evidence locally when that phase revision failed to become authoritative.
    ledger[phaseKey] = { ...phase, pending: pending.slice(0, marker),
      competing: [...(phase.competing ?? []), ...pending.slice(marker).map(item => item.record)] };
  }
  for (const head of heads) {
    const id = recordKey(head.record);
    const current = ledger[id];
    if (current?.pending?.length || (current?.head?.revision ?? 0) >= head.revision) continue;
    ledger[id] = { ...current, head };
  }
  return true;
}

export async function syncSharedTasks(scope: AccountScope, request: RequestSync, includeHistoryPlan = false) {
  if (inFlight.has(scope)) return;
  inFlight.add(scope);
  const rpc = async <T>(operation: Operation | null): Promise<T> => {
    const response = await request("/os/shared-task-sync", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ owner: scope.accountId, operation }),
    });
    if (!response.ok) throw new Error("Could not sync shared task.");
    const result = await response.json();
    assertAccountScope(scope);
    return result;
  };
  try {
    if (includeHistoryPlan) {
      const response = await request("/os/shared-task-sync", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ owner: scope.accountId, protocolHistoryPlan: true }),
      });
      if (!response.ok) throw new Error("Could not open the Protocol import plan.");
      const approvals: HistoryApproval[] = await response.json();
      assertAccountScope(scope);
      const changed = await transaction(scope, ledger => {
        let updated = false;
        for (const approval of approvals) {
          const key = `protocol-phase:${approval.id}`;
          const entry = ledger[key] ?? {};
          if (same(entry.historyApproval, approval)) continue;
          entry.historyApproval = approval;
          if (approval.revoked) {
            entry.pending = entry.pending?.filter(item => !("protocolHistory" in item.record));
            if (approval.removeCopy && entry.head && "protocolHistory" in entry.head.record) delete entry.head;
          }
          ledger[key] = entry;
          updated = true;
        }
        return updated;
      });
      if (changed) announce(scope);
    }
    const local = await transaction(scope);
    const discarded = new Set<string>();
    const deferred = new Set<string>();
    for (const { key: id, operation } of pendingForSync(local)) {
      if (discarded.has(id)) continue;
      const weekChanges = weekProtocolChanges(operation);
      const phaseKeys = weekChanges?.map(child => recordKey(child.record)) ?? [];
      if (phaseKeys.some(key => deferred.has(key))) {
        deferred.add(id);
        for (const key of phaseKeys) deferred.add(key);
        continue;
      }
      if (deferred.has(id)) continue;
      let reply: Reply;
      try { reply = await rpc<Reply>(operation); }
      catch {
        assertAccountScope(scope);
        deferred.add(id);
        for (const key of phaseKeys) deferred.add(key);
        continue;
      }
      const accepted = reply.status === "accepted" && reply.operationId === operation.id && reply.revision === operation.baseRevision + 1;
      if (reply.status === "history-revoked") continue;
      if (weekChanges) {
        if (accepted) {
          await transaction(scope, ledger => acceptWeekProtocol(ledger, id, operation, weekChanges));
        } else if (reply.status === "week-protocol-conflict") {
          const heads = await rpc<Head[]>(null);
          await transaction(scope, ledger => rejectWeekProtocol(ledger, id, operation, weekChanges, heads));
          for (const key of phaseKeys) discarded.add(key);
        } else {
          deferred.add(id);
          for (const key of phaseKeys) deferred.add(key);
          continue;
        }
        announce(scope);
        continue;
      }
      if (reply.status === "history-exists" && "protocolHistory" in operation.record && recordKey(reply.head.record) === id) {
        const head = reply.head;
        const keepPending = "protocolHistory" in head.record && head.revision === operation.baseRevision + 1;
        await transaction(scope, ledger => {
          const entry = ledger[id];
          if (entry?.pending?.[0]?.id !== operation.id) return false;
          const later = entry.pending.slice(1);
          ledger[id] = { ...entry, head, pending: keepPending ? later : [],
            competing: keepPending ? entry.competing : [...(entry.competing ?? []), ...later.map(item => item.record)] };
          return true;
        });
        announce(scope);
        if (!keepPending) discarded.add(id);
        continue;
      }
      if (reply.status === "duplicate" && "protocolPhase" in operation.record && "protocolPhase" in reply.head?.record) {
        const winner = reply.head;
        await transaction(scope, ledger => {
          const current = ledger[id];
          if (current?.pending?.[0]?.id !== operation.id) return false;
          ledger[id] = { competing: [...(current.competing ?? []), ...current.pending.map(item => item.record)] };
          const key = recordKey(winner.record);
          if (!ledger[key]?.pending?.length && (ledger[key]?.head?.revision ?? 0) < winner.revision) {
            ledger[key] = { ...ledger[key], head: winner };
          }
          return true;
        });
        announce(scope);
        discarded.add(id);
        continue;
      }
      if (reply.status === "duplicate" && "group" in operation.record && "group" in reply.head?.record &&
          operation.record.group.id === reply.head.record.group.id) {
        const losing = operation.record;
        const winningRecord = reply.head.record;
        const inventory = await rpc<Head[]>(null);
        const winningKeys = new Set([recordKey(winningRecord), ...(winningRecord.group.records ?? [])
          .map(item => item.kind === "habit" ? habitKey(item.id) : item.id)]);
        const ids = new Set(losing.group.records?.map(item => item.id));
        await transaction(scope, ledger => {
          if (ledger[id]?.pending?.[0]?.id !== operation.id) return false;
          const copies: Snapshot[] = [losing];
          for (const [key, item] of Object.entries(ledger)) {
            const value = visible(item);
            const itemId = value && ("task" in value ? value.task.id : "habit" in value ? value.habit.id :
              "habitCheck" in value ? value.habitCheck.habitId : "completion" in value ? value.completion.taskId : undefined);
            if (!value || !itemId || !ids.has(itemId)) continue;
            copies.push(value, ...(item.pending ?? []).map(pending => pending.record), ...(item.competing ?? []));
            delete ledger[key];
            discarded.add(key);
          }
          ledger[id] = { competing: copies };
          for (const head of inventory) {
            const key = recordKey(head.record);
            if (winningKeys.has(key) && !ledger[key]?.pending?.length && (ledger[key]?.head?.revision ?? 0) < head.revision) {
              ledger[key] = { ...ledger[key], head };
            }
          }
          return true;
        });
        announce(scope);
        discarded.add(id);
        continue;
      }
      if (!accepted && (reply.status !== "conflict" || !reply.head || recordKey(reply.head.record) !== id)) {
        deferred.add(id);
        continue;
      }
      await transaction(scope, ledger => {
        const current = ledger[id];
        const pending = current?.pending;
        if (pending?.[0]?.id !== operation.id) return false;
        if (reply.status === "conflict") {
          ledger[id] = { ...current, head: reply.head, pending: [], competing: [...(current.competing ?? []), ...pending.map(item => item.record)] };
        } else if (reply.status === "accepted") {
          ledger[id] = { ...current, head: { record: operation.record, revision: reply.revision }, pending: pending.slice(1) };
        }
        return true;
      });
      announce(scope);
      if (!accepted) discarded.add(id);
    }
    const heads = await rpc<Head[]>(null);
    try {
      const response = await request("/os/shared-task-sync", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ owner: scope.accountId, weekGoalInventory: true }),
      });
      if (response.ok) heads.push(...await response.json() as Head[]);
    } catch { /* Older deployments can still sync the existing records. */ }
    assertAccountScope(scope);
    let imported = false;
    await transaction(scope, ledger => {
      for (const head of heads) {
        const id = recordKey(head.record);
        const entry = ledger[id];
        if (entry?.historyApproval?.revoked && entry.historyApproval.removeCopy && "protocolHistory" in head.record) continue;
        if (entry?.pending?.length || (entry?.head?.revision ?? 0) >= head.revision) continue;
        ledger[id] = { ...entry, head };
        imported = true;
      }
      return imported;
    });
    if (imported) announce(scope);
  } finally {
    inFlight.delete(scope);
  }
}
