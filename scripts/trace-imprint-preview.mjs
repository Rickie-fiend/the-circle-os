import { readFile, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { dirname, relative, resolve } from "node:path";

const enabledPreview = process.env.VERCEL === "1" &&
  process.env.VERCEL_ENV === "preview" &&
  process.env.VERCEL_GIT_COMMIT_REF === "paing-branch" &&
  process.env.NEXT_PUBLIC_CIRCLE_IMPRINT_ONBOARDING_PILOT === "1";

if (enabledPreview) {
  const tracePath = ".next/server/app/onboarding-preview/imprint/route.js.nft.json";
  const traceDirectory = dirname(tracePath);
  const trace = JSON.parse(await readFile(tracePath, "utf8"));
  const require = createRequire(import.meta.url);
  const sourceMapFiles = [
    require.resolve("next/dist/compiled/source-map"),
    require.resolve("next/dist/compiled/source-map/package.json"),
  ];
  // Vercel's CommonJS launcher loads the route outside Next's local package
  // boundary. Drop only the source project's ESM manifest from this trace.
  trace.files = [...new Set([
    ...trace.files.filter(file => resolve(traceDirectory, file) !== resolve("package.json")),
    ...sourceMapFiles.map(file => relative(traceDirectory, file).split("\\").join("/")),
  ])];
  await writeFile(tracePath, JSON.stringify(trace));
}
