"use client";

import { useCallback, useContext, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { hasFinishedImprintPilot, PreviewSession } from "../onboarding-preview/onboarding-preview";
import { getAccountScope, getServerAccountScope, subscribeAccountScope, type AccountScope } from "./account-scope";
import { isDevelopmentTestAccount } from "./auth/development-test-session";
import { OSFrame, useCircleState } from "./circle-os-shell";
import { isImprintOnboardingPilot, isVerifiedImprintPilot } from "./imprint-onboarding-pilot";
import { SupabaseConnection } from "./auth/supabase-context";
import { useAccountIdentity } from "./auth/account-context";
import { composeHabitText } from "./circle-os-model.js";
import { imprintSetupRpc, setupHabitId, SetupHabitSave, setupRequest, setupTransaction, syncImprintSetup,
  type SetupArtwork, type SetupDraft, type SetupHabit, type SetupLedger } from "./imprint-setup-store";
import { ImprintBackground } from "./home/imprint-background";
import { useWriting } from "./writing-provider";

const toolLinks = new Set(["#routine", "#protocol", "#note", "#thoughts", "#log"]);

export function ImprintOnboardingFrame({ children }: { children: ReactNode }) {
  const scope = useSyncExternalStore(subscribeAccountScope, getAccountScope, getServerAccountScope);
  if (scope.kind === "account" && isVerifiedImprintPilot()) return <VerifiedFrame key={scope.epoch} scope={scope}>{children}</VerifiedFrame>;
  if (!isImprintOnboardingPilot() || !isDevelopmentTestAccount(scope)) return <OSFrame>{children}</OSFrame>;
  return <PilotFrame key={scope.epoch} scope={scope}>{children}</PilotFrame>;
}

function VerifiedFrame({ scope, children }: { scope: AccountScope; children: ReactNode }) {
  const client = useContext(SupabaseConnection)?.client;
  const account = useAccountIdentity();
  const { ready, updateState, localImprint } = useCircleState();
  const updateCircle = useRef(updateState);
  useEffect(() => { updateCircle.current = updateState; }, [updateState]);
  const writing = useWriting();
  const pathname = usePathname();
  const router = useRouter();
  const [ledger, setLedger] = useState<SetupLedger>();
  const [error, setError] = useState(false);
  const [sessionVersion, setSessionVersion] = useState(0);
  const running = useRef(false);
  const again = useRef(false);
  const renderPending = useRef(false);
  const runningSetup = useCallback(async () => {
    if (!client || scope.signal.aborted) return;
    if (running.current) { again.current = true; return; }
    running.current = true;
    try {
      do {
        again.current = false;
        const before = await setupTransaction(scope);
        const synced = await syncImprintSetup(client, scope);
        setLedger(synced);
        if (synced.draft && ((!before.head?.completed && synced.finishedHere) ||
            (before.draft && !before.pending && !before.dirty &&
             JSON.stringify(before.draft) !== JSON.stringify(synced.draft)))) {
          setSessionVersion(previous => previous + 1);
        }
        setError(false);
      } while (again.current && !scope.signal.aborted);
    } catch {
      if (!scope.signal.aborted) setError(true);
    } finally {
      running.current = false;
    }
  }, [client, scope]);

  useEffect(() => {
    let active = true;
    void setupTransaction(scope).then(async saved => {
      if (active && saved.draft) setLedger(saved);
      await runningSetup();
      const current = await setupTransaction(scope);
      if (active) setLedger(current);
    }).catch(() => { if (active) setError(true); });
    const refresh = () => { if (document.visibilityState === "visible") void runningSetup(); };
    window.addEventListener("online", refresh);
    window.addEventListener("focus", refresh);
    return () => {
      active = false;
      window.removeEventListener("online", refresh);
      window.removeEventListener("focus", refresh);
    };
  }, [scope, runningSetup]);

  const requestArtwork = useCallback((recipe: string, kind: "home" | "still" | "reveal", signal?: AbortSignal) => {
    if (!client) return Promise.reject(Error("Sign in to prepare your Imprint."));
    return setupRequest(client, scope, "/onboarding-preview/imprint", {
      method: "POST", body: recipe, headers: { "X-Circle-Imprint": kind }, signal,
    }).then(response => response.json());
  }, [client, scope]);

  const recipe = ledger?.draft && "imprintRecipe" in ledger.draft && ledger.draft.imprintRecipe
    ? JSON.stringify(ledger.draft.imprintRecipe) : undefined;
  const needsArtwork = !!(recipe && ledger?.draft && "feelingSaved" in ledger.draft && ledger.draft.feelingSaved &&
    !ledger.artwork && !ledger.conflict && !ledger.head?.completed);
  const prepareHome = useCallback(async () => {
    if (!recipe || !needsArtwork || renderPending.current) return;
    renderPending.current = true;
    try {
      const rendered: SetupArtwork = await requestArtwork(recipe, "home");
      if (!rendered.groups || !rendered.coordinates || !rendered.bone) throw Error("Imprint is incomplete.");
      const next = await setupTransaction(scope, current => current.conflict || current.head?.completed ? current :
        { ...current, artwork: rendered, dirty: true });
      setLedger(next);
      void runningSetup();
    } catch {
      if (!scope.signal.aborted) setError(true);
    } finally { renderPending.current = false; }
  }, [recipe, needsArtwork, requestArtwork, scope, runningSetup]);
  useEffect(() => {
    const prepare = () => { void prepareHome(); };
    const timer = window.setTimeout(prepare, 0);
    window.addEventListener("online", prepare);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("online", prepare);
    };
  }, [prepareHome]);
  useEffect(() => {
    if (!error || !ledger?.pending || !navigator.onLine) return;
    const timer = window.setTimeout(() => { void runningSetup(); }, 3000);
    return () => window.clearTimeout(timer);
  }, [error, ledger, runningSetup]);

  const habit = ledger?.habit ?? (ledger?.head?.completed ? ledger.head.habit : ledger?.draft?.habit.confirmed);
  const projectedHabit = JSON.stringify(habit ?? null);
  useEffect(() => {
    const habit = JSON.parse(projectedHabit) as SetupHabit | null;
    if (!ready || !habit) return;
    const at = new Date().toISOString();
    const definition = { ...habit, status: habit.status ?? "active" as const, schedule: habit.schedule,
      id: setupHabitId, identity: habit.identity ?? "", text: composeHabitText(habit) };
    updateCircle.current(current => {
      const existing = current.habits.definitions[setupHabitId];
      if (existing && existing.action === definition.action && existing.cue === definition.cue &&
          existing.status === definition.status && existing.identity === definition.identity &&
          JSON.stringify(existing.schedule) === JSON.stringify(definition.schedule)) return current;
      return { ...current, habits: { ...current.habits, definitions: { ...current.habits.definitions,
        [setupHabitId]: { ...existing, ...definition, createdAt: habit.createdAt ?? existing?.createdAt ?? at, updatedAt: at },
      } } };
    });
  }, [projectedHabit, ready]);

  async function save(draft: SetupDraft) {
    const next = await setupTransaction(scope, current => {
      if (draft.imprintFinished && (!current.head?.completed || !current.artwork)) {
        throw Error("The account has not confirmed setup.");
      }
      return draft.imprintFinished
        ? { ...current, draft, finishedHere: true } : { ...current, draft, dirty: true };
    });
    setLedger(next);
    void runningSetup();
  }

  const saveHabit = useCallback((habit: SetupHabit) => {
    const { action, cue, identity, status, schedule, createdAt } = habit;
    void setupTransaction(scope, current => {
      const previous = current.habit ?? current.head?.habit;
      if (!previous || previous.status === "archived") return current;
      const next = { action: action.trim() || previous.action, cue, identity, status, schedule, createdAt };
      if (next.action === previous.action && next.cue === previous.cue && (identity ?? "") === (previous.identity ?? "") &&
          status === previous.status && JSON.stringify(schedule) === JSON.stringify(previous.schedule)) return current;
      return { ...current, habit: next };
    }).then(next => {
      setLedger(next);
      void runningSetup();
    }).catch(() => setError(true));
  }, [scope, runningSetup]);

  async function choose(useDevice: boolean) {
    if (!client || !ledger?.conflict) return;
    try {
      const head = ledger.conflict;
      const retainedArtwork = head.completed ? await imprintSetupRpc(client, scope, { kind: "artwork" }) as SetupArtwork : undefined;
      const next = await setupTransaction(scope, current => current.conflict?.revision !== head.revision ? current : ({
        ...current, head, conflict: undefined, pending: undefined,
        draft: useDevice && !head.completed ? current.draft : head.draft,
        habit: useDevice && head.completed && head.habit?.status !== "archived" ? current.habit : undefined,
        artwork: retainedArtwork, finishedHere: head.completed, dirty: useDevice && !head.completed,
      }));
      setLedger(next);
      setSessionVersion(previous => previous + 1);
      void runningSetup();
    } catch { setError(true); }
  }

  const artwork = ledger?.artwork;
  const complete = !!(ledger?.head?.completed && ledger.finishedHere && artwork);
  const durable = !!(ledger?.head?.completed && artwork);
  const home = pathname === "/os/home";
  const [handoff, setHandoff] = useState(false);
  if (handoff && home) setHandoff(false);
  useEffect(() => {
    if (!complete || pathname !== "/os") return;
    const { hash, search } = window.location;
    router.replace(toolLinks.has(hash) ? `/os/today${search}${hash}` : "/os/home");
  }, [complete, pathname, router]);

  const load = useCallback((recipe: string, kind: "still" | "reveal", signal: AbortSignal) =>
    kind === "still" && artwork ? Promise.resolve(artwork) : requestArtwork(recipe, kind, signal)
      .catch(error => { if (artwork && !signal.aborted) return artwork; throw error; }), [artwork, requestArtwork]);
  const completedHome = complete && home;
  const finishedArt = (completedHome || (complete && handoff)) && artwork && writing?.imprint
    ? <ImprintBackground view="home" local={localImprint} {...writing.imprint} artwork={artwork} inline /> : undefined;
  return <SetupHabitSave.Provider value={saveHabit}><OSFrame
    hideApp={!complete || (handoff && !home) || pathname === "/os"}
    usePilotArtwork={!complete || home}
    setupArtwork={complete ? artwork : undefined}
    onboardingSurface={<>
      {ledger?.conflict && <section aria-label="Choose which changes to keep">
        <p>{ledger.conflict.completed ? "Your account has a saved setup." : "You have different answers on two devices."}</p>
        {ledger.conflict.completed
          ? <><p>Account habit · {ledger.conflict.habit?.action} · {ledger.conflict.habit?.status}</p>
            <p>This device’s habit · {ledger.habit?.action} · {ledger.habit?.status}</p></>
          : <><DraftCopy title="Account answers" draft={ledger.conflict.draft} />
            <DraftCopy title="This device’s answers" draft={ledger.draft} /></>}
        <button type="button" onClick={() => void choose(false)}>Use account copy</button>
        {(!ledger.conflict.completed || !!ledger.habit && ledger.conflict.habit?.status !== "archived") &&
          <button type="button" onClick={() => void choose(true)}>Use this device’s copy</button>}
      </section>}
      {ledger ? <PreviewSession key={sessionVersion} scope={scope} pilot homeReady={home}
        visible={(!complete || home || handoff) && (!ledger.conflict || !!ledger.conflict.completed)} finishedArt={finishedArt}
        account={{ alias: account?.alias ?? "", initial: ledger.draft && { ...ledger.draft, imprintFinished: complete },
          durable, error, save, load, retry: () => { void prepareHome(); void runningSetup(); } }}
        onFinished={() => {
          setHandoff(true);
          router.replace("/os/home", { scroll: false });
        }} /> : <p role="status">{error ? "Couldn’t open your saved setup." : "Opening your setup…"}</p>}
      {error && (!ledger || complete) && <button type="button" onClick={() => void runningSetup()}>Try again</button>}
    </>}
  >{children}</OSFrame></SetupHabitSave.Provider>;
}

function DraftCopy({ title, draft }: { title: string; draft?: SetupDraft }) {
  if (!draft) return null;
  const replies = [
    draft.name, draft.birthday, ...draft.situations ?? [],
    ...draft.experienceAnswers?.flatMap(answer => [answer.category, answer.description, answer.status]) ?? [],
    ...draft.direction?.selected ?? [], ...Object.values(draft.direction?.details ?? {}),
    draft.direction?.focus, draft.direction?.wake, draft.direction?.bed,
    draft.habit.confirmed?.action, draft.habit.confirmed?.cue,
    draft.feeling == null ? undefined : `Feeling · ${draft.feeling}`,
  ].filter(Boolean);
  return <details><summary>{title}</summary><ul>{replies.map((reply, index) => <li key={index}>{reply}</li>)}</ul></details>;
}

function PilotFrame({ scope, children }: { scope: AccountScope; children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [complete, setComplete] = useState(() => hasFinishedImprintPilot(scope));
  const [handoff, setHandoff] = useState(false);
  const home = pathname === "/os/home";
  const waitingForHome = handoff && !home;
  const hideApp = !complete || waitingForHome || pathname === "/os";
  if (handoff && home) setHandoff(false);

  useEffect(() => {
    if (!complete) router.prefetch("/os/home");
  }, [complete, router]);

  useEffect(() => {
    if (!complete || handoff || pathname !== "/os") return;
    const { hash, search } = window.location;
    router.replace(toolLinks.has(hash) ? `/os/today${search}${hash}` : "/os/home");
  }, [complete, handoff, pathname, router]);

  function finish() {
    setHandoff(true);
    setComplete(true);
    router.replace("/os/home", { scroll: false });
  }

  return <OSFrame
    onboardingSurface={<PreviewSession scope={scope} pilot homeReady={home} onFinished={finish} visible={!complete || home || waitingForHome} />}
    hideApp={hideApp} usePilotArtwork={home || hideApp}
  >{children}</OSFrame>;
}
