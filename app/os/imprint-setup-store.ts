"use client";

import type { SupabaseClient } from "@supabase/supabase-js";
import { createContext } from "react";
import { assertAccountScope, scopedTransaction, type AccountScope } from "./account-scope";
import type { StrandGroups } from "./home/imprint-strand-growth";
import type { CircleState } from "./circle-os-shell";
import { isHostedImprintOnboarding } from "./imprint-onboarding-pilot";

export const setupHabitId = "imprint-setup-habit-v1";
export type SetupArtwork = { bone: string; coordinates: string; groups: StrandGroups; width: number; height: number };
export type SetupHabit = { action: string; cue: string; status: "active" | "archived"; identity?: string;
  schedule?: CircleState["habits"]["definitions"][string]["schedule"]; createdAt?: string };
export const SetupHabitSave = createContext<((habit: SetupHabit, acknowledge?: (saved: boolean) => void) => void) | null>(null);
export type SetupDraft = {
  habit: { confirmed: Omit<SetupHabit, "status"> | null };
  imprintFinished: boolean;
  name?: string;
  birthday?: string;
  situations?: string[];
  experienceAnswers?: { category: string; description: string; status: string }[];
  direction?: { selected: string[]; focus: string; details: Record<string, string>; wake: string; bed: string };
  feeling?: number | null;
  feelingSaved?: boolean;
  feelingAttribution?: { day: string; timeZone: string; at: string } | null;
};
export const ImprintFeeling = createContext<{ status: "loading" | "ready" | "error"; draft?: SetupDraft; retry?: () => void }>({ status: "ready" });
export const ImprintSetupDirection = createContext<SetupDraft["direction"]>(undefined);
type Head = { revision: number; draft: SetupDraft; habit: SetupHabit | null; completed: boolean };
type Operation =
  | { id: string; baseRevision: number; kind: "draft"; draft: SetupDraft }
  | { id: string; baseRevision: number; kind: "complete"; draft: SetupDraft; artwork: SetupArtwork }
  | { id: string; baseRevision: number; kind: "habit"; habit: SetupHabit };
export type SetupLedger = {
  head?: Head;
  draft?: SetupDraft;
  dirty?: boolean;
  pending?: Operation;
  conflict?: Head;
  artwork?: SetupArtwork;
  finishedHere?: boolean;
  habit?: SetupHabit;
  previousDraft?: SetupDraft;
};

const storeName = "setup";
export function setupTransaction(scope: AccountScope, update?: (ledger: SetupLedger) => SetupLedger) {
  return scopedTransaction<SetupLedger>(scope, "circle-imprint-setup-v1", storeName,
    update ? "readwrite" : "readonly", db => { db.createObjectStore(storeName); },
    (store, result, fail) => {
      const request = store.get("ledger");
      request.onsuccess = () => {
        try {
          const current = (request.result ?? {}) as SetupLedger;
          const next = update ? update(current) : current;
          if (next !== current) store.put(next, "ledger");
          result(next);
        } catch (error) {
          fail(error instanceof Error ? error : Error("Couldn't save setup."));
        }
      };
    });
}

export async function setupRequest(client: SupabaseClient, scope: AccountScope, path: string, init: RequestInit) {
  assertAccountScope(scope);
  const { data: { session } } = await client.auth.getSession();
  assertAccountScope(scope);
  if (!session || session.user.id !== scope.accountId) throw Error("Sign in to save your setup.");
  const headers = new Headers(init.headers);
  headers.set("Authorization", "Bearer " + session.access_token);
  headers.set("Content-Type", "application/json");
  const response = await fetch(path, {
    ...init, headers, signal: init.signal ? AbortSignal.any([init.signal, scope.signal]) : scope.signal,
    cache: "no-store",
  });
  assertAccountScope(scope);
  if (!response.ok) throw Error("Couldn't reach your account.");
  return response;
}

export function imprintSetupRpc(client: SupabaseClient, scope: AccountScope, operation: Operation | { kind: "artwork" } | null) {
  const init: RequestInit = {
    method: "POST", body: JSON.stringify({ owner: scope.accountId, operation }),
  };
  let path = "/os/imprint-setup";
  if (isHostedImprintOnboarding()) {
    path = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/rpc/circle_imprint_setup`;
    init.headers = { apikey: process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "" };
    init.redirect = "error";
    const transfersArtwork = operation?.kind === "complete" || operation?.kind === "artwork";
    init.signal = AbortSignal.timeout(transfersArtwork ? 90_000 : 20_000);
  }
  return setupRequest(client, scope, path, init).then(async response => {
    const reply = await response.json();
    assertAccountScope(scope);
    return reply;
  });
}

export async function syncImprintSetup(client: SupabaseClient, scope: AccountScope) {
  while (true) {
    const next = await setupTransaction(scope, ledger => {
      if (ledger.pending || ledger.conflict) return ledger;
      const identity = { id: crypto.randomUUID(), baseRevision: ledger.head?.revision ?? 0 };
      if (ledger.habit) return { ...ledger, pending: { ...identity, kind: "habit", habit: ledger.habit } };
      if (!ledger.dirty || !ledger.draft) return ledger;
      return { ...ledger, dirty: false, pending: ledger.artwork
        ? { ...identity, kind: "complete", draft: ledger.draft, artwork: ledger.artwork }
        : { ...identity, kind: "draft", draft: ledger.draft } };
    });
    if (next.conflict) return next;
    const op = next.pending;
    if (!op) {
      const { head } = await imprintSetupRpc(client, scope, null) as { head: Head | null };
      if (!head || head.revision === next.head?.revision) return setupTransaction(scope);
      const artwork = head.completed && !next.artwork ? await imprintSetupRpc(client, scope, { kind: "artwork" }) as SetupArtwork : next.artwork;
      return setupTransaction(scope, ledger => {
        if (ledger.pending || ledger.dirty || ledger.habit || (ledger.head?.revision ?? 0) >= head.revision) return ledger;
        return { ...ledger, head, draft: head.draft, artwork, pending: undefined,
          finishedHere: head.completed ? ledger.head?.completed ? ledger.finishedHere : true : false };
      });
    }
    const reply = await imprintSetupRpc(client, scope, op);
    if (reply.status === "conflict") {
      const head = reply.head as Head | null;
      if (!head) throw Error("The account setup could not be recovered.");
      if (head.completed && op.kind !== "habit") {
        const artwork = await imprintSetupRpc(client, scope, { kind: "artwork" }) as SetupArtwork;
        return setupTransaction(scope, ledger => ledger.pending?.id !== op.id ? ledger : ({
          ...ledger, head, draft: head.draft, previousDraft: ledger.draft, artwork,
          pending: undefined, dirty: false, finishedHere: true,
        }));
      }
      return setupTransaction(scope, ledger => ledger.pending?.id !== op.id ? ledger :
        { ...ledger, pending: undefined, conflict: head });
    }
    if (reply.status !== "accepted" || reply.revision !== op.baseRevision + 1) throw Error("Setup receipt did not match.");
    await setupTransaction(scope, ledger => {
      if (ledger.pending?.id !== op.id) return ledger;
      const draft = op.kind === "habit" ? ledger.head!.draft : op.draft;
      const candidate = draft.habit.confirmed;
      const habit = op.kind === "habit" ? op.habit : candidate ? { ...candidate, status: "active" as const } : ledger.head?.habit ?? null;
      return { ...ledger, pending: undefined, head: {
        revision: reply.revision, draft, habit, completed: op.kind === "complete" || !!ledger.head?.completed,
      }, habit: op.kind === "habit" && JSON.stringify(ledger.habit) === JSON.stringify(op.habit) ? undefined : ledger.habit };
    });
  }
}
