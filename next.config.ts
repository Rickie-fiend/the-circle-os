import type { NextConfig } from "next";
import imprintVariants from "./app/os/home/imprint-art-variants.json";
import { canBuildHostedImprintPilot } from "./app/os/imprint-onboarding-pilot";

const deployment = process.env.VERCEL_ENV;
const branch = process.env.VERCEL_GIT_COMMIT_REF;
const hostedImprintReview = (deployment === "production" && branch === "main") ||
  (deployment === "preview" && branch === "paing-branch");
const hostedOnboardingPilot = canBuildHostedImprintPilot(process.env);

const nextConfig: NextConfig = {
  env: {
    CIRCLE_IMPRINT_HOSTED_REVIEW: hostedImprintReview ? "enabled" : "disabled",
    CIRCLE_IMPRINT_HOSTED_ONBOARDING: hostedOnboardingPilot ? "enabled" : "disabled",
  },
  outputFileTracingIncludes: {
    ...(hostedOnboardingPilot ? {
      "/onboarding-preview/imprint": [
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
  outputFileTracingExcludes: hostedOnboardingPilot ? {
    // Keep the Vercel launcher in its generated CommonJS package scope.
    "/onboarding-preview/imprint": ["./package.json"],
  } : undefined,
  typescript: {
    tsconfigPath: "tsconfig.vercel.json",
  },
};

export default nextConfig;
