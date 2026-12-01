import assert from "node:assert/strict";
import { test } from "node:test";
import { isHostedImprintBuildEnabled } from "../app/os/imprint-onboarding-build.js";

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
