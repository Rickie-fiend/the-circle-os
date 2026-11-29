import assert from "node:assert/strict";
import { test } from "node:test";
import { canBuildHostedImprintPilot } from "../app/os/imprint-onboarding-pilot.ts";

const project = "p".repeat(20);
const preview = {
  VERCEL: "1",
  VERCEL_ENV: "preview",
  VERCEL_GIT_COMMIT_REF: "paing-branch",
  NEXT_PUBLIC_CIRCLE_IMPRINT_ONBOARDING_PILOT: "1",
  NEXT_PUBLIC_CIRCLE_AUTH_MODE: "supabase",
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "synthetic-publishable-key",
  CIRCLE_IMPRINT_PREVIEW_SUPABASE_REF: project,
  NEXT_PUBLIC_SUPABASE_URL: `https://${project}.supabase.co`,
};

test("only the opted-in Vercel preview with a matching disposable Supabase project can build the pilot", () => {
  assert.equal(canBuildHostedImprintPilot(preview), true);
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
    { NEXT_PUBLIC_SUPABASE_URL: `https://${project}.supabase.co.invalid` },
    { CIRCLE_IMPRINT_PREVIEW_SUPABASE_REF: "gcqmblrkpfvjnewzdycj",
      NEXT_PUBLIC_SUPABASE_URL: "https://gcqmblrkpfvjnewzdycj.supabase.co" },
  ];
  for (const change of disabled) {
    assert.equal(canBuildHostedImprintPilot({ ...preview, ...change }), false, JSON.stringify(change));
  }
});
