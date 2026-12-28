import type { NextConfig } from "next";
import imprintVariants from "./app/os/home/imprint-art-variants.json";
import { combinedSyncPreviewHost, combinedSyncProductionHost, isHostedImprintBuildEnabled, timetableProductionHost, validateReflectSyncBuild } from "./app/os/imprint-onboarding-build.js";

const deployment = process.env.VERCEL_ENV;
const branch = process.env.VERCEL_GIT_COMMIT_REF;
const hostedImprintReview = (deployment === "production" && branch === "main") ||
  (deployment === "preview" && branch === "paing-branch");
const hostedImprintOnboarding = isHostedImprintBuildEnabled(process.env);
validateReflectSyncBuild(process.env);

const nextConfig: NextConfig = {
  env: {
    CIRCLE_IMPRINT_HOSTED_REVIEW: hostedImprintReview ? "enabled" : "disabled",
    CIRCLE_IMPRINT_HOSTED_ONBOARDING: hostedImprintOnboarding ? "enabled" : "disabled",
    CIRCLE_IMPRINT_PREVIEW_INVITES: hostedImprintOnboarding && deployment === "preview" ? "enabled" : "disabled",
    CIRCLE_COMBINED_SYNC_PREVIEW_HOST: combinedSyncPreviewHost(process.env),
    CIRCLE_COMBINED_SYNC_PRODUCTION_HOST: combinedSyncProductionHost(process.env),
    CIRCLE_TIMETABLE_PRODUCTION_HOST: timetableProductionHost(process.env),
  },
  outputFileTracingIncludes: {
    ...(hostedImprintOnboarding ? {
      "/onboarding-preview/imprint": [
        "./node_modules/next/dist/compiled/source-map/**/*",
        "./scripts/lib/{onboarding-imprint-*,imprint-*}.mjs",
        "./scripts/inspect-imprint-sori.mjs",
        "./app/os/home/imprint-*.js",
        "./docs/design/personal-imprint-generator-v1-inspection.json",
        "./node_modules/sharp/**/*",
        "./node_modules/@img/sharp-*/**/*",
        "./node_modules/@img/colour/**/*",
        "./node_modules/detect-libc/**/*",
        "./node_modules/semver/**/*",
      ],
    } : {}),
    "/os/home/imprint-art/*": [
      "./docs/design/personal-imprint-color-v1-sori-{bone.png,coordinates.bin}",
      ...imprintVariants.flatMap(({ bone, coordinates }) => [bone.file, coordinates.file])
        .map(file => `./docs/design/${file}`),
    ],
  },
  typescript: {
    tsconfigPath: "tsconfig.vercel.json",
  },
};

export default nextConfig;
