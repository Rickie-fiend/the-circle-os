export function isHostedImprintOnboarding() {
  return process.env.CIRCLE_IMPRINT_HOSTED_ONBOARDING === "enabled";
}

export function isPreviewOnboardingName() {
  return isHostedImprintOnboarding() && process.env.CIRCLE_IMPRINT_PREVIEW_INVITES === "enabled";
}

export function isImprintOnboardingPilot() {
  return isVerifiedImprintPilot() ||
    (process.env.NODE_ENV === "development" &&
      process.env.NEXT_PUBLIC_CIRCLE_AUTH_MODE === "test" &&
      process.env.NEXT_PUBLIC_CIRCLE_IMPRINT_ONBOARDING_PILOT === "1");
}

export function isVerifiedImprintPilot() {
  if (isHostedImprintOnboarding()) return true;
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
