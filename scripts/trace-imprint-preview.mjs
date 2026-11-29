import { readFile, writeFile } from "node:fs/promises";
import { dirname, relative } from "node:path";

const enabledPreview = process.env.VERCEL === "1" &&
  process.env.VERCEL_ENV === "preview" &&
  process.env.VERCEL_GIT_COMMIT_REF === "paing-branch" &&
  process.env.NEXT_PUBLIC_CIRCLE_IMPRINT_ONBOARDING_PILOT === "1";

if (enabledPreview) {
  const tracePath = ".next/server/app/onboarding-preview/imprint/route.js.nft.json";
  const packagePath = ".next/package.json";
  const manifest = JSON.parse(await readFile(packagePath, "utf8"));
  if (manifest.type !== "commonjs") throw new Error("Expected the Next.js CommonJS package boundary.");
  const trace = JSON.parse(await readFile(tracePath, "utf8"));
  // Turbopack's include globs skip generated files in the build directory.
  const packageEntry = relative(dirname(tracePath), packagePath).split("\\").join("/");
  if (!trace.files.includes(packageEntry)) {
    trace.files.push(packageEntry);
    await writeFile(tracePath, JSON.stringify(trace));
  }
}
