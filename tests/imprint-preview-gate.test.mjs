import assert from "node:assert/strict";
import { test } from "node:test";
import { combinedSyncPreviewHost, combinedSyncProductionHost, isHostedImprintBuildEnabled } from "../app/os/imprint-onboarding-build.js";
import { isChapterSyncPilot } from "../app/os/chapters/chapter-sync-pilot.ts";
import { isLogSyncPilot } from "../app/os/log-sync-pilot.ts";
import { isProtocolHistoryImportPilot, isSharedTaskSyncPilot } from "../app/os/shared-task-sync-pilot.ts";

const previewProject = "p".repeat(20);
const productionProject = "gcqmblrkpfvjnewzdycj";
const shared = {
  VERCEL: "1",
  NEXT_PUBLIC_CIRCLE_AUTH_MODE: "supabase",
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "synthetic-publishable-key",
};
const preview = {
  ...shared,
  VERCEL_ENV: "preview",
  VERCEL_GIT_COMMIT_REF: "paing-branch",
  NEXT_PUBLIC_CIRCLE_IMPRINT_ONBOARDING_PILOT: "1",
  CIRCLE_IMPRINT_PREVIEW_SUPABASE_REF: previewProject,
  NEXT_PUBLIC_SUPABASE_URL: `https://${previewProject}.supabase.co`,
};
const production = {
  ...shared,
  VERCEL_ENV: "production",
  VERCEL_GIT_COMMIT_REF: "main",
  NEXT_PUBLIC_SUPABASE_URL: `https://${productionProject}.supabase.co`,
};
const protectedHost = "the-circle-os-git-paing-branch-circle-os.vercel.app";

test("production sync is opt-in and requires main, production auth, Imprint and writing sync", () => {
  const enabled = { ...production, CIRCLE_IMPRINT_PRODUCTION_ONBOARDING: "1",
    CIRCLE_COMBINED_SYNC_PRODUCTION: "1", NEXT_PUBLIC_CIRCLE_WRITING_SYNC: "enabled" };
  assert.equal(combinedSyncProductionHost(production), "");
  assert.equal(combinedSyncProductionHost(preview), "");
  assert.equal(combinedSyncProductionHost(enabled), "the-circle-os-ashen.vercel.app");
  for (const change of [
    { CIRCLE_IMPRINT_PRODUCTION_ONBOARDING: undefined },
    { NEXT_PUBLIC_CIRCLE_WRITING_SYNC: undefined },
    { VERCEL: undefined },
    { VERCEL_ENV: "preview" },
    { VERCEL_GIT_COMMIT_REF: "paing-branch" },
    { NEXT_PUBLIC_CIRCLE_AUTH_MODE: "test" },
    { NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: " " },
    { NEXT_PUBLIC_SUPABASE_URL: preview.NEXT_PUBLIC_SUPABASE_URL },
  ]) assert.throws(() => combinedSyncProductionHost({ ...enabled, ...change }), /Production/);
});

test("combined sync requires an explicit opt-in, writing and the isolated Imprint Preview", () => {
  const candidate = {
    ...preview,
    CIRCLE_COMBINED_SYNC_PREVIEW: "1",
    NEXT_PUBLIC_CIRCLE_WRITING_SYNC: "enabled",
  };
  assert.equal(combinedSyncPreviewHost(candidate), protectedHost);
  for (const change of [
    { CIRCLE_COMBINED_SYNC_PREVIEW: undefined },
    { NEXT_PUBLIC_CIRCLE_WRITING_SYNC: undefined },
    { VERCEL: undefined },
    { VERCEL_ENV: "production" },
    { VERCEL_GIT_COMMIT_REF: "main" },
    { CIRCLE_IMPRINT_PRODUCTION_ONBOARDING: "1" },
    { NEXT_PUBLIC_CIRCLE_IMPRINT_ONBOARDING_PILOT: undefined },
    { NEXT_PUBLIC_SUPABASE_URL: `https://${productionProject}.supabase.co` },
    { CIRCLE_IMPRINT_PREVIEW_SUPABASE_REF: productionProject,
      NEXT_PUBLIC_SUPABASE_URL: `https://${productionProject}.supabase.co` },
  ]) {
    assert.equal(combinedSyncPreviewHost({ ...candidate, ...change }), "");
  }
});

test("the shared client and route gates accept the exact Preview host and preserve local pilots", t => {
  const keys = [
    "CIRCLE_COMBINED_SYNC_PREVIEW_HOST", "CIRCLE_COMBINED_SYNC_PRODUCTION_HOST", "NEXT_PUBLIC_CIRCLE_CHAPTER_SYNC",
    "NEXT_PUBLIC_CIRCLE_LOG_SYNC", "NEXT_PUBLIC_CIRCLE_SHARED_TASK_SYNC",
    "NEXT_PUBLIC_CIRCLE_PROTOCOL_HISTORY_IMPORT", "NEXT_PUBLIC_SUPABASE_URL",
  ];
  const original = keys.map(key => [key, process.env[key]]);
  t.after(() => {
    for (const [key, value] of original) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  });
  for (const key of keys) delete process.env[key];
  const gates = [isChapterSyncPilot, isLogSyncPilot, isSharedTaskSyncPilot];
  for (const gate of gates) assert.equal(gate(protectedHost), false);
  const liveHost = "the-circle-os-ashen.vercel.app";
  for (const gate of gates) assert.equal(gate(liveHost), false);
  process.env.CIRCLE_COMBINED_SYNC_PRODUCTION_HOST = liveHost;
  for (const gate of gates) {
    assert.equal(gate(liveHost), true);
    assert.equal(gate(`${liveHost}.example.com`), false);
    assert.equal(gate("other-production.vercel.app"), false);
  }
  assert.equal(isProtocolHistoryImportPilot(liveHost), false);
  process.env.CIRCLE_COMBINED_SYNC_PREVIEW_HOST = protectedHost;
  process.env.NEXT_PUBLIC_CIRCLE_PROTOCOL_HISTORY_IMPORT = "1";
  process.env.NEXT_PUBLIC_CIRCLE_SHARED_TASK_SYNC = "pilot";
  assert.equal(isProtocolHistoryImportPilot(protectedHost), false);
  for (const gate of gates) {
    assert.equal(gate(protectedHost), true);
    assert.equal(gate(`${protectedHost}.example.com`), false);
    assert.equal(gate("other-preview.vercel.app"), false);
  }
  process.env.NEXT_PUBLIC_SUPABASE_URL = "http://127.0.0.1:54321";
  process.env.NEXT_PUBLIC_CIRCLE_CHAPTER_SYNC = "pilot";
  process.env.NEXT_PUBLIC_CIRCLE_LOG_SYNC = "pilot";
  for (const gate of gates) assert.equal(gate("127.0.0.1"), true);
  assert.equal(isProtocolHistoryImportPilot("127.0.0.1"), true);
});

test("Preview requires its opt-in, branch and matching isolated Supabase project", () => {
  assert.equal(isHostedImprintBuildEnabled(preview), true);
  const disabled = [
    { VERCEL: undefined },
    { VERCEL_ENV: "production" },
    { VERCEL_GIT_COMMIT_REF: "main" },
    { NEXT_PUBLIC_CIRCLE_IMPRINT_ONBOARDING_PILOT: undefined },
    { NEXT_PUBLIC_CIRCLE_AUTH_MODE: "test" },
    { NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "" },
    { CIRCLE_IMPRINT_PREVIEW_SUPABASE_REF: undefined },
    { CIRCLE_IMPRINT_PREVIEW_SUPABASE_REF: "q".repeat(20) },
    { NEXT_PUBLIC_SUPABASE_URL: "http://127.0.0.1:54321" },
    { NEXT_PUBLIC_SUPABASE_URL: `https://${previewProject}.supabase.co.invalid` },
    { CIRCLE_IMPRINT_PREVIEW_SUPABASE_REF: productionProject,
      NEXT_PUBLIC_SUPABASE_URL: production.NEXT_PUBLIC_SUPABASE_URL },
  ];
  for (const change of disabled) assert.equal(isHostedImprintBuildEnabled({ ...preview, ...change }), false);
});

test("Production stays off until explicitly enabled and rejects an invalid opted-in target", () => {
  assert.equal(isHostedImprintBuildEnabled(production), false);
  assert.equal(isHostedImprintBuildEnabled({ ...preview, ...production }), false);
  const enabled = { ...production, CIRCLE_IMPRINT_PRODUCTION_ONBOARDING: "1" };
  assert.equal(isHostedImprintBuildEnabled(enabled), true);
  for (const change of [
    { VERCEL: undefined },
    { VERCEL_ENV: "preview" },
    { VERCEL_GIT_COMMIT_REF: "paing-branch" },
    { NEXT_PUBLIC_CIRCLE_AUTH_MODE: "legacy" },
    { NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: " " },
    { NEXT_PUBLIC_SUPABASE_URL: preview.NEXT_PUBLIC_SUPABASE_URL },
  ]) {
    assert.throws(() => isHostedImprintBuildEnabled({ ...enabled, ...change }), /Production Imprint onboarding requires/);
  }
});
