const productionSupabaseProject = "gcqmblrkpfvjnewzdycj";
const protectedPreviewHost = "the-circle-os-git-paing-branch-circle-os.vercel.app";
const productionHost = "the-circle-os-ashen.vercel.app";

/** @param {Record<string, string | undefined>} env */
export function timetableProductionHost(env) {
  if (!env.CIRCLE_TIMETABLE_PRODUCTION) return "";
  if (env.CIRCLE_TIMETABLE_PRODUCTION !== "1" ||
      env.CIRCLE_COMBINED_SYNC_PRODUCTION !== "1") {
    throw new Error("Timetable production requires its explicit switch and production account sync.");
  }
  return combinedSyncProductionHost(env);
}

/** @param {Record<string, string | undefined>} env */
export function validateReflectSyncBuild(env) {
  if (!env.NEXT_PUBLIC_CIRCLE_REFLECT_SYNC) return false;
  if (env.NEXT_PUBLIC_CIRCLE_REFLECT_SYNC !== 'enabled') throw new Error('Reflect sync must be unset or enabled.');
  if (env.CIRCLE_IMPRINT_PRODUCTION_ONBOARDING !== '1' || !isHostedImprintBuildEnabled(env)) {
    throw new Error('Reflect sync requires the reviewed main production build and CircleOS Server account configuration.');
  }
  return true;
}

/** @param {Record<string, string | undefined>} env */
export function combinedSyncProductionHost(env) {
  if (env.CIRCLE_COMBINED_SYNC_PRODUCTION !== "1") return "";
  if (env.CIRCLE_IMPRINT_PRODUCTION_ONBOARDING !== "1" ||
      env.NEXT_PUBLIC_CIRCLE_WRITING_SYNC !== "enabled" || !isHostedImprintBuildEnabled(env)) {
    throw new Error("Production sync requires production Imprint onboarding and writing sync.");
  }
  return productionHost;
}

/** @param {Record<string, string | undefined>} env */
export function combinedSyncPreviewHost(env) {
  if (env.CIRCLE_COMBINED_SYNC_PREVIEW !== "1" || env.VERCEL_ENV !== "preview" ||
      env.CIRCLE_IMPRINT_PRODUCTION_ONBOARDING === "1" ||
      env.NEXT_PUBLIC_CIRCLE_WRITING_SYNC !== "enabled" || !isHostedImprintBuildEnabled(env)) return "";
  return protectedPreviewHost;
}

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
