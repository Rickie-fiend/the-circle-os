import assert from "node:assert/strict";
import { readFile, mkdtemp, rm, writeFile } from "node:fs/promises";
import { resolve, join, sep } from "node:path";
import { createServer } from "node:http";
import { test } from "node:test";
import { build } from "vite";
import react from "@vitejs/plugin-react";
import { chromium, expect } from "@playwright/test";
import { generateReliefFixture } from "./helpers/imprint-setup-fixture.mjs";
import { A, B, asAccount, database } from "./helpers/writing-cloud.mjs";

const source = `
import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { activateAccountScope } from "/app/os/account-scope.js";
import { CircleStateProvider } from "/app/os/circle-os-shell.tsx";
import { ImprintOnboardingFrame } from "/app/os/imprint-onboarding-frame.tsx";
import { FeedbackProvider } from "/app/os/feedback-bar.tsx";
import { SupabaseConnection } from "/app/os/auth/supabase-context.tsx";
import { AccountContext } from "/app/os/auth/account-context.tsx";
import { AppRouterContext } from "next/dist/shared/lib/app-router-context.shared-runtime.js";
import { PathnameContext } from "next/dist/shared/lib/hooks-client-context.shared-runtime.js";
import "/app/globals.css";
import "/app/os/os-app.css";
import "/app/os/content-glass.css";
import "/app/onboarding-preview/onboarding-preview.css";
const accountId = new URLSearchParams(location.search).get("account") ?? sessionStorage.getItem("fixture-account");
if (accountId) sessionStorage.setItem("fixture-account", accountId);
activateAccountScope(accountId);
const client = { auth: { async getSession() { return { data: { session: { access_token: accountId, user: { id: accountId } } } }; } } };
const identity = { accountId, alias: "Maya", message: "", busy: false };
function App() {
  const [href, setPath] = useState(location.pathname === "/" ? "/os" : location.pathname);
  const path = href.split(/[?#]/)[0];
  const router = { replace: setPath, push: setPath, prefetch: async () => {} };
  return <AccountContext.Provider value={identity}><SupabaseConnection.Provider value={{client}}>
    <AppRouterContext.Provider value={router}><PathnameContext.Provider value={path}>
      <FeedbackProvider><CircleStateProvider><ImprintOnboardingFrame><main data-testid="destination">{href}</main></ImprintOnboardingFrame></CircleStateProvider></FeedbackProvider>
    </PathnameContext.Provider></AppRouterContext.Provider>
  </SupabaseConnection.Provider></AccountContext.Provider>;
}
createRoot(document.querySelector("#root")).render(<App />);
`;

const hosted = process.env.CIRCLE_TEST_IMPRINT_PREVIEW === "1";
const supabaseUrl = "https://pppppppppppppppppppp.supabase.co";
const publishableKey = "synthetic-publishable-key";
const directPath = "/rest/v1/rpc/circle_imprint_setup";
const setupPath = hosted ? directPath : "/os/imprint-setup";

test("verified setup keeps Home gated until an exact completion receipt and restores offline", { timeout: 180_000 }, async () => {
  const folder = await mkdtemp(resolve("work", "imprint-setup-"));
  const db = await database();
  let browser, server;
  try {
    await db.exec(await readFile(new URL("../supabase/migrations/20261129120000_imprint_setup.sql", import.meta.url), "utf8"));
    const { draft, art } = await generateReliefFixture();
    const rpc = (owner, operation) => asAccount(db, owner, async tx =>
      (await tx.query("select public.circle_imprint_setup($1,$2) as result", [owner, operation])).rows[0].result);
    await rpc(A, { kind: "draft", id: crypto.randomUUID(), baseRevision: 0, draft });
    await writeFile(join(folder, "entry.tsx"), source);
    await writeFile(join(folder, "index.html"), '<meta name="viewport" content="width=device-width,initial-scale=1"><div id="root"></div><script type="module" src="./entry.tsx"></script>');
    const mode = hosted ? "production" : "development";
    await build({ configFile: false, publicDir: false, logLevel: "error", plugins: [react()],
      define: { "process.env.NODE_ENV": JSON.stringify(mode), "process.env": JSON.stringify({
        NODE_ENV: mode, NEXT_PUBLIC_CIRCLE_AUTH_MODE: "supabase",
        NEXT_PUBLIC_CIRCLE_IMPRINT_ONBOARDING_PILOT: "1",
        CIRCLE_IMPRINT_HOSTED_ONBOARDING: hosted ? "enabled" : "disabled",
        NEXT_PUBLIC_SUPABASE_URL: hosted ? supabaseUrl : "http://127.0.0.1:54321",
        NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: publishableKey,
      }) },
      build: { outDir: join(folder, "dist"), rollupOptions: { input: join(folder, "index.html") } },
    });
    const html = await readFile(join(folder, "dist", folder.split(sep).slice(-2).join(sep), "index.html"));
    let blockCompletion = true;
    let firstCompletion;
    const retried = [];
    server = createServer(async (request, response) => {
      try {
        const path = new URL(request.url, "http://localhost").pathname;
        if (path === setupPath) {
          let contents = "";
          for await (const chunk of request) contents += chunk;
          const { owner, operation } = JSON.parse(contents);
          if (request.headers.authorization !== "Bearer " + owner) return response.writeHead(401).end();
          if (hosted && request.headers.apikey !== publishableKey) return response.writeHead(401).end();
          const result = await rpc(owner, operation);
          if (operation?.kind === "complete") {
            retried.push(operation);
            firstCompletion ??= result;
            if (blockCompletion) return response.writeHead(503).end();
          }
          return response.writeHead(200, { "Content-Type": "application/json" }).end(JSON.stringify(result));
        }
        if (path === "/onboarding-preview/imprint") {
          return response.writeHead(200, { "Content-Type": "application/json" }).end(JSON.stringify(art));
        }
        if (path.startsWith("/assets/")) {
          const bytes = await readFile(join(folder, "dist", path));
          return response.writeHead(200, { "Content-Type": path.endsWith(".css") ? "text/css" : "text/javascript" }).end(bytes);
        }
        return response.writeHead(200, { "Content-Type": "text/html" }).end(html);
      } catch {
        return response.writeHead(500).end();
      }
    });
    await new Promise((resolve, reject) => server.once("error", reject).listen(0, "127.0.0.1", resolve));
    const origin = `http://127.0.0.1:${server.address().port}`;
    browser = await chromium.launch();
    async function openPage(options, context) {
      const page = await (context ?? await browser.newContext(options)).newPage();
      if (hosted) {
        await page.route(supabaseUrl + directPath, async route => {
          const request = route.request();
          const response = await fetch(origin + directPath, {
            method: request.method(), headers: await request.allHeaders(), body: request.postDataBuffer(),
          });
          if (response.status === 503) return route.abort("connectionreset");
          await route.fulfill({ status: response.status, body: await response.text(), headers: {
            "Content-Type": "application/json", "Access-Control-Allow-Origin": origin,
          } });
        });
        await page.route("**/os/imprint-setup", () => { throw Error("Hosted setup tried the Next.js proxy."); });
      }
      return page;
    }
    const page = await openPage({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.goto(`${origin}/?account=${A}`);
    try { await page.getByRole("button", { name: "Create habit" }).click({ timeout: 15000 }); }
    catch (error) { throw Error(JSON.stringify({ errors, screen: await page.locator("body").innerText() }), { cause: error }); }
    await expect(page.getByRole("heading", { name: "How do you feel right now?" })).toBeVisible();
    await expect(page.getByText("Habit created", { exact: true })).toHaveCount(0);
    await page.getByRole("radio", { name: "0 out of 10", exact: true }).press("End");
    const selectedFeeling = page.getByRole("radio", { name: "10 out of 10", exact: true });
    await expect(selectedFeeling).toBeChecked();
    await page.reload();
    await expect(selectedFeeling).toBeChecked();
    await expect(page.getByRole("heading", { name: "Creating your Imprint…" })).toHaveCount(0);
    await page.getByRole("button", { name: "Continue", exact: true }).click();
    await expect(page.getByRole("heading", { name: "Creating your Imprint…" })).toBeVisible();
    const surface = page.locator(".onboarding-imprint-surface");
    await expect(surface).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
    await expect(surface).toHaveCSS("box-shadow", "none");
    const artwork = page.locator(".onboarding-imprint-art");
    const artworkBefore = await artwork.elementHandle();
    const boundsBefore = await artwork.boundingBox();
    await expect.poll(() => firstCompletion?.status).toBe("accepted");
    await expect(page.getByTestId("destination")).toHaveCount(0);
    blockCompletion = false;
    const retryStarted = await page.evaluate(() => performance.now());
    await page.locator(".os-feedback-bar").getByRole("button", { name: "Try again" }).click();
    await expect(page.getByText("Maya’s imprint", { exact: true })).toBeVisible();
    await expect(page.getByTestId("destination")).toHaveText("/os/home");
    const timing = await page.evaluate(retryAt => ({
      firstFrameMs: Number(document.querySelector(".onboarding-imprint-surface")?.getAttribute("data-imprint-wait-ms")),
      retryToHomeMs: Math.round(performance.now() - retryAt),
      requests: performance.getEntriesByType("measure").filter(entry => entry.name.startsWith("onboarding-imprint-"))
        .map(entry => ({ name: entry.name, ms: Math.round(entry.duration) })),
    }), retryStarted);
    assert.ok(timing.firstFrameMs > 0);
    assert.ok(timing.requests.some(entry => entry.name === "onboarding-imprint-home-response-and-decode"));
    assert.ok(timing.requests.some(entry => entry.name === "onboarding-imprint-reveal-ready"));
    console.log("Synthetic account handoff after a lost reply:", JSON.stringify(timing));
    assert.equal(await artwork.evaluate((current, original) => current === original, artworkBefore), true);
    assert.deepEqual(await artwork.boundingBox(), boundsBefore);
    assert.deepEqual(retried[0], retried.at(-1));
    assert.equal((await rpc(A, null)).head.habit.action, "Read one page");
    assert.equal((await rpc(A, null)).head.draft.feeling, 10);
    await page.route(`**${setupPath}`, route => route.abort());
    await page.route("**/onboarding-preview/imprint", route => route.abort());
    await page.reload();
    await expect(page.getByText("Maya’s imprint", { exact: true })).toBeVisible();
    const nav = page.getByRole("navigation", { name: "Circle OS", exact: true });
    const navSize = async () => {
      const { x, width, height } = await nav.boundingBox();
      return [x, width, height];
    };
    for (const size of [390, 360]) {
      await page.setViewportSize({ width: size, height: 844 });
      await expect.poll(navSize).toEqual([24, size - 48, 60]);
      for (const [label, path] of [["Today", "/os/today"], ["Reflect", "/os/mirror"], ["Explore", "/os/explore"], ["Home", "/os/home"]]) {
        await nav.getByRole("link", { name: label, exact: true }).click();
        await expect(page.locator(".os-route-layer.is-current").getByTestId("destination")).toHaveText(path);
        await expect.poll(navSize).toEqual([24, size - 48, 60]);
      }
    }
    const sameAccount = await openPage({ reducedMotion: "reduce" });
    await sameAccount.goto(`${origin}/?account=${A}`);
    await expect(sameAccount.getByText("Maya’s imprint", { exact: true })).toBeVisible();
    await expect(sameAccount.getByTestId("destination")).toHaveText("/os/home");
    await sameAccount.close();
    const directNote = await openPage({ reducedMotion: "reduce" });
    await directNote.route("**/onboarding-preview/imprint", route => route.abort());
    await directNote.goto(`${origin}/os?account=${A}#note`);
    await expect(directNote.getByTestId("destination")).toHaveText(`/os/today?account=${A}#note`);
    const noteBackground = directNote.locator('.os-shared-imprint[data-imprint-view="today"] .imprint-home-art img');
    await expect(noteBackground).toBeVisible();
    await expect(noteBackground).toHaveAttribute("src", art.bone);
    await directNote.close();
    const other = await openPage(undefined, page.context());
    await other.goto(`${origin}/?account=${B}`);
    const name = other.getByRole("textbox", { name: "What should we call you?" });
    await expect(name).toBeVisible();
    await rpc(B, { kind: "draft", id: crypto.randomUUID(), baseRevision: 0, draft: { ...draft, name: "Account copy" } });
    await name.fill("Device copy");
    await other.getByRole("button", { name: "Continue", exact: true }).click();
    await expect(other.getByRole("region", { name: "Choose which changes to keep" })).toBeVisible();
    await other.getByText("Account answers", { exact: true }).click();
    await other.getByText("This device’s answers", { exact: true }).click();
    await expect(other.getByText("Account copy", { exact: true })).toBeVisible();
    await expect(other.getByText("Device copy", { exact: true })).toBeVisible();
    await other.getByRole("button", { name: "Use this device’s copy" }).click();
    await expect.poll(async () => (await rpc(B, null)).head.draft.name).toBe("Device copy");
  } finally {
    await browser?.close();
    if (server) await new Promise(resolve => server.close(resolve));
    await db.close();
    await rm(folder, { recursive: true, force: true });
  }
});
