const productionSupabaseProject = "gcqmblrkpfvjnewzdycj";

/** @param {Record<string, string | undefined>} env */
export function isHostedImprintBuildEnabled(env) {
  const hasSupabaseAuth = env.NEXT_PUBLIC_CIRCLE_AUTH_MODE === "supabase" &&
    Boolean(env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim());

  if (env.CIRCLE_IMPRINT_PRODUCTION_ONBOARDING === "1") {
    if (env.VERCEL !== "1" || env.VERCEL_ENV !== "production" ||
        env.VERCEL_GIT_COMMIT_REF !== "main" || !hasSupabaseAuth ||
        env.NEXT_PUBLIC_SUPABASE_URL !== `https://${productionSupabaseProject}.supabase.co`) {
      throw new Error("Production Imprint onboarding requires a Vercel production build from main with the production Supabase account configuration.");
    }
    return true;
  }

  const previewProject = env.CIRCLE_IMPRINT_PREVIEW_SUPABASE_REF ?? "";
  return env.VERCEL === "1" && env.VERCEL_ENV === "preview" &&
    env.VERCEL_GIT_COMMIT_REF === "paing-branch" &&
    env.NEXT_PUBLIC_CIRCLE_IMPRINT_ONBOARDING_PILOT === "1" && hasSupabaseAuth &&
    /^[a-z0-9]{20}$/.test(previewProject) && previewProject !== productionSupabaseProject &&
    env.NEXT_PUBLIC_SUPABASE_URL === `https://${previewProject}.supabase.co`;
}
