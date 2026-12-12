"use client";

import { createContext, useCallback, useContext, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { accountStorageKey, assertAccountScope, isAccountScopeCurrent, type AccountScope } from "./account-scope";
import { CIRCLE_OS_STORAGE_KEY } from "./circle-os-model.js";
import { loadCircleState } from "./circle-os-store";
import { commitWritingOperation, loadWritingState, subscribeWritingChanges, writingOwner } from "./writing-store";
import {
  buildWritingCompatibilityView, writingConsumerMemory,
  type ExistingWritingAnswer, type WritingCompatibilityView, type WritingMemorySnapshot,
} from "./writing-compatibility-model.js";
import {
  writingDrafts, writingHistory, writingVersions, WritingError,
  type WritingCommand, type WritingReceipt, type WritingState,
} from "./writing-model.js";
import { WritingSyncProvider } from "./writing-sync-provider";
import { canReviewWritingImprint, projectWritingImprint } from "./home/imprint-writing-activity";
import type { Pulse } from "./home/imprint-activity-canvas";

export type WritingImprintPulse = Pulse & { sources: string[] };

type Props = {
  scope: AccountScope;
  enabled: boolean;
  answers: ExistingWritingAnswer[];
  memory: WritingMemorySnapshot;
  children: ReactNode;
};
type Inputs = Pick<Props, "answers" | "memory" | "enabled">;
type Snapshot = { inputs: Inputs; request: number; ledger: WritingState; view: WritingCompatibilityView; memory: WritingMemorySnapshot };
type WriteStatus = {
  operationId: string | null;
  status: "idle" | "saving" | "error" | WritingReceipt["outcome"];
  receipt: WritingReceipt | null;
  error: string | null;
};
export type WritingContextValue = {
  owner: string;
  status: "loading" | "refreshing" | "ready" | "error";
  error: string | null;
  view: WritingCompatibilityView | null;
  memory: WritingMemorySnapshot;
  history: ReturnType<typeof writingHistory>;
  trash: ReturnType<typeof writingHistory>;
  drafts: ReturnType<typeof writingDrafts>;
  versions: (entryId: string) => ReturnType<typeof writingVersions>;
  write: WriteStatus;
  /** Resolves with local acceptance only. Render current views, never this receipt. */
  commit: (command: WritingCommand) => Promise<WritingReceipt>;
  refresh: () => Promise<boolean>;
  imprint: {
    days: ReturnType<typeof projectWritingImprint>;
    pulseRevision: number;
    takePulses: (activeSources: Set<string>) => WritingImprintPulse[];
  } | null;
};

const WritingContext = createContext<WritingContextValue | null>(null);
const idleWrite: WriteStatus = { operationId: null, status: "idle", receipt: null, error: null };
const closedMemory: WritingMemorySnapshot = Object.freeze({});

function freeze<T>(value: T): T {
  if (value && typeof value === "object") {
    Object.values(value).forEach(freeze);
    Object.freeze(value);
  }
  return value;
}

/** Legacy transport remains on its existing path. No profile is claimed/imported. */
export function WritingProvider(props: Props) {
  return props.scope.kind === "account" ? <AccountWritingProvider {...props} /> : props.children;
}

function AccountWritingProvider({ scope, enabled, answers, memory, children }: Props) {
  const owner = `account:${scope.accountId}`;
  const inputs = useMemo(() => ({ enabled, answers, memory }), [enabled, answers, memory]);
  const activeInputs = useRef<Inputs | null>(null);
  const sequence = useRef(0);
  const latestWrite = useRef(0);
  const mounted = useRef(false);
  const externalDirty = useRef(false);
  const externalSnapshot = useRef<{ inputs: Inputs; answers: ExistingWritingAnswer[]; memory: WritingMemorySnapshot } | null>(null);
  const [snapshot, setSnapshot] = useState<Snapshot | null>(null);
  const [read, setRead] = useState<{ status: WritingContextValue["status"]; error: string | null }>({ status: "loading", error: null });
  const [write, setWrite] = useState<WriteStatus>(idleWrite);
  const [pulseRevision, setPulseRevision] = useState(0);
  const pulseSerial = useRef(0);
  const pendingPulses = useRef(new Map<string, { scope: AccountScope; pulse: Pulse }>());
  const reviewImprint = canReviewWritingImprint(scope);
  const imprintDays = useMemo(() => reviewImprint && snapshot?.ledger.owner === owner
    ? projectWritingImprint(snapshot.ledger) : [], [reviewImprint, snapshot, owner]);
  const takePulses = useCallback((activeSources: Set<string>) => {
    const events = new Map<string, WritingImprintPulse>();
    for (const [source, event] of pendingPulses.current) {
      if (event.scope !== scope || !isAccountScopeCurrent(scope)) {
        pendingPulses.current.delete(source);
      } else if (activeSources.has(source)) {
        pendingPulses.current.delete(source);
        const { group, serial } = event.pulse;
        const sources = events.get(group)?.sources ?? [];
        sources.push(source);
        events.set(group, { group, serial, sources });
      }
    }
    return [...events.values()];
  }, [scope]);

  const refresh = useCallback(async (fromStorage = false): Promise<boolean> => {
    if (!mounted.current || activeInputs.current !== inputs || !enabled || !isAccountScopeCurrent(scope)) return false;
    const request = ++sequence.current;
    const latestPulse = pulseSerial.current;
    const current = () => mounted.current && activeInputs.current === inputs
      && sequence.current === request && isAccountScopeCurrent(scope);
    setRead({ status: "refreshing", error: null });
    try {
      const ledger = await loadWritingState(scope);
      // A Circle-state storage event means its old-answer snapshot also changed.
      // This is a read for compatibility, never a replacement of editable state.
      const existing = fromStorage || externalDirty.current ? await loadCircleState(scope) : null;
      if (!current()) return false;
      const cached = externalSnapshot.current?.inputs === inputs ? externalSnapshot.current : null;
      const existingAnswers = existing?.profile.profileCase.survey.answers || cached?.answers || answers;
      const existingMemory = existing?.athenaMemory || cached?.memory || memory;
      const view = await buildWritingCompatibilityView({ owner, writingState: ledger,
        existingWriting: { owner, answers: existingAnswers } });
      if (!current()) return false;
      const consumerMemory = writingConsumerMemory({ owner, memory: existingMemory }, view);
      if (pendingPulses.current.size) {
        const activeSources = new Set(projectWritingImprint(ledger).flatMap(day => day.sources));
        for (const [source, event] of pendingPulses.current) {
          if (event.pulse.serial <= latestPulse && !activeSources.has(source)) pendingPulses.current.delete(source);
        }
      }
      if (existing) externalSnapshot.current = { inputs, answers: existingAnswers, memory: existingMemory };
      externalDirty.current = false;
      setSnapshot({ inputs, request, ledger: freeze(ledger), view, memory: freeze(consumerMemory) });
      setRead({ status: "ready", error: null });
      return true;
    } catch {
      if (current()) setRead({ status: "error", error: "Could not open your saved writing. Try again." });
      return false;
    }
  }, [scope, inputs, enabled, answers, memory, owner]);
  const refreshCurrent = useRef(refresh);

  useLayoutEffect(() => {
    mounted.current = true;
    activeInputs.current = inputs;
    refreshCurrent.current = refresh;
    externalDirty.current = false;
    externalSnapshot.current = null;
    // Invalidate before a delayed read/hash can publish the previous inputs.
    ++sequence.current;
    const close = () => { mounted.current = false; ++sequence.current; };
    if (!enabled || !isAccountScopeCurrent(scope)) return close;
    const unsubscribe = subscribeWritingChanges(scope, () => { void refresh(); });
    const circleKey = accountStorageKey(scope, CIRCLE_OS_STORAGE_KEY);
    const storage = (event: StorageEvent) => {
      if (event.key === circleKey || event.key === null) {
        externalDirty.current = true;
        void refresh(true);
      }
    };
    window.addEventListener("storage", storage);
    queueMicrotask(() => { void refresh(); });
    return () => {
      close();
      unsubscribe();
      window.removeEventListener("storage", storage);
    };
  }, [scope, enabled, inputs, refresh]);

  const commit = useCallback(async (command: WritingCommand) => {
    assertAccountScope(scope);
    if (!mounted.current || !activeInputs.current?.enabled) throw new WritingError("view-not-ready", "Your writing is still opening.");
    if (command.owner !== writingOwner(scope)) throw new WritingError("owner-mismatch", "This writing belongs to another account.");
    const attempt = ++latestWrite.current;
    setWrite({ operationId: command.operationId, status: "saving", receipt: null, error: null });
    try {
      const result = await commitWritingOperation(scope, command);
      assertAccountScope(scope);
      if (!mounted.current) throw new WritingError("view-closed", "This writing session has closed.");
      if (result.imprintPulse && document.visibilityState === "visible") {
        const group = result.imprintPulse;
        pendingPulses.current.set(result.receipt.entryId, {
          scope,
          pulse: { group, serial: ++pulseSerial.current },
        });
      } else if (result.receipt.outcome === "trashed" || result.receipt.outcome === "deleted" || result.receipt.outcome === "saved") {
        const entry = result.state.entries[result.receipt.entryId];
        const content = entry?.versions.at(-1)?.content;
        if (entry?.status !== "active" || !(content?.title.trim() || content?.body.trim())) {
          pendingPulses.current.delete(result.receipt.entryId);
        }
      }
      // Do not render result.state: another tab may have changed it already.
      await refreshCurrent.current();
      assertAccountScope(scope);
      if (!mounted.current) throw new WritingError("view-closed", "This writing session has closed.");
      if (result.imprintPulse) setPulseRevision(value => value + 1);
      const receipt = freeze(structuredClone(result.receipt));
      if (attempt === latestWrite.current) setWrite({ operationId: receipt.operationId, status: receipt.outcome, receipt, error: null });
      return receipt;
    } catch (cause) {
      if (mounted.current && isAccountScopeCurrent(scope) && attempt === latestWrite.current) {
        setWrite({ operationId: command.operationId, status: "error", receipt: null, error: "Could not save on this device. Your open text is still yours to retry." });
      }
      throw cause;
    }
  }, [scope]);

  const scopeCurrent = isAccountScopeCurrent(scope);
  const current = enabled && read.status === "ready" && snapshot?.inputs === inputs && scopeCurrent ? snapshot : null;
  // A refresh is not an empty account. Retain only this scope's exact inputs
  // for display; current still gates readiness and version-dependent actions.
  const readable = current || (enabled && read.status === "refreshing" && snapshot?.inputs === inputs && scopeCurrent ? snapshot : null);
  const safeMemory = useMemo(() => freeze(writingConsumerMemory({ owner, memory }, null)), [owner, memory]);
  const value: WritingContextValue = {
    owner,
    status: current ? "ready" : read.status === "error" ? "error" : read.status === "loading" ? "loading" : "refreshing",
    error: read.error,
    view: readable?.view || null,
    memory: scopeCurrent ? readable?.memory || safeMemory : closedMemory,
    history: readable ? freeze(writingHistory(readable.ledger)) : [],
    trash: readable ? freeze(writingHistory(readable.ledger, { status: "trashed" })) : [],
    drafts: readable ? freeze(writingDrafts(readable.ledger)) : [],
    versions(entryId) {
      assertAccountScope(scope);
      if (!current || !mounted.current || activeInputs.current !== inputs || current.request !== sequence.current) {
        throw new WritingError("view-not-ready", "Your saved writing is refreshing.");
      }
      return freeze(writingVersions(current.ledger, entryId));
    },
    write,
    commit,
    refresh: () => refresh(),
    imprint: reviewImprint && scopeCurrent && snapshot?.ledger.owner === owner
      ? { days: imprintDays, pulseRevision, takePulses } : null,
  };
  return <WritingContext.Provider value={value}><WritingSyncProvider key={owner} scope={scope} enabled={enabled}>{children}</WritingSyncProvider></WritingContext.Provider>;
}

export function useWriting() {
  return useContext(WritingContext);
}
