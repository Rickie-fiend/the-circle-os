const liveSupabaseProject = "gcqmblrkpfvjnewzdycj";

export function canBuildHostedImprintPilot(env: Record<string, string | undefined>) {
  const project = env.CIRCLE_IMPRINT_PREVIEW_SUPABASE_REF ?? "";
  return env.VERCEL === "1" &&
    env.VERCEL_ENV === "preview" &&
    env.VERCEL_GIT_COMMIT_REF === "paing-branch" &&
    env.NEXT_PUBLIC_CIRCLE_IMPRINT_ONBOARDING_PILOT === "1" &&
    env.NEXT_PUBLIC_CIRCLE_AUTH_MODE === "supabase" &&
    Boolean(env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim()) &&
    /^[a-z0-9]{20}$/.test(project) &&
    project !== liveSupabaseProject &&
    env.NEXT_PUBLIC_SUPABASE_URL === `https://${project}.supabase.co`;
}

export function isHostedImprintOnboardingPilot() {
  return process.env.CIRCLE_IMPRINT_HOSTED_ONBOARDING === "enabled";
}

export function isImprintOnboardingPilot() {
  return isVerifiedImprintPilot() ||
    (process.env.NODE_ENV === "development" &&
     process.env.NEXT_PUBLIC_CIRCLE_AUTH_MODE === "test" &&
     process.env.NEXT_PUBLIC_CIRCLE_IMPRINT_ONBOARDING_PILOT === "1");
}

export function isVerifiedImprintPilot() {
  if (isHostedImprintOnboardingPilot()) return true;
  if (process.env.NODE_ENV !== "development" ||
      process.env.NEXT_PUBLIC_CIRCLE_IMPRINT_ONBOARDING_PILOT !== "1" ||
      process.env.NEXT_PUBLIC_CIRCLE_AUTH_MODE !== "supabase") return false;
  try {
    const origin = new URL(process.env.NEXT_PUBLIC_SUPABASE_URL ?? "");
    return origin.protocol === "http:" && ["127.0.0.1", "localhost", "[::1]"].includes(origin.hostname);
  } catch {
    return false;
  }
}
