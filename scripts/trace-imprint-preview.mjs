import { readFile, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { dirname, relative, resolve } from "node:path";
import { isHostedImprintBuildEnabled } from "../app/os/imprint-onboarding-build.js";

if (isHostedImprintBuildEnabled(process.env)) {
  const tracePath = ".next/server/app/onboarding-preview/imprint/route.js.nft.json";
  const traceDirectory = dirname(tracePath);
  const trace = JSON.parse(await readFile(tracePath, "utf8"));
  const require = createRequire(import.meta.url);
  const sourceMapFiles = [
    require.resolve("next/dist/compiled/source-map"),
    require.resolve("next/dist/compiled/source-map/package.json"),
  ];
  // Vercel loads the route outside Next's package boundary. Keep the generated
  // CommonJS manifest in the trace and remove the source ESM manifest.
  trace.files = [...new Set([
    ...trace.files.filter(file => resolve(traceDirectory, file) !== resolve("package.json")),
    ...sourceMapFiles.map(file => relative(traceDirectory, file).split("\\").join("/")),
  ])];
  await writeFile(tracePath, JSON.stringify(trace));
}
