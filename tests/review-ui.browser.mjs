import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { after, before, test } from "node:test";
import { createServer, transformWithOxc } from "vite";
import react from "@vitejs/plugin-react";
import { chromium, expect } from "@playwright/test";

const compiled = process.env.CIRCLE_PRODUCTION_CSS === "1";
const productionBuildPath=process.env.CIRCLE_PRODUCTION_BUILD_PATH||".next";
const stylePaths = compiled ? [...new Set(["os", "onboarding-preview"].flatMap(route =>
  [...readFileSync(`${productionBuildPath}/server/app/${route}.html`, "utf8").matchAll(/href="(\/_next\/static\/[^"?]+\.css)/g)].map(match => match[1])))] : [];
const styles = stylePaths.map(path => readFileSync(`${productionBuildPath}${path.slice(6)}`, "utf8")).join("\n");
const harness = `
import React,{useState} from 'react';
import {createRoot} from 'react-dom/client';
import {PreviewSession} from '/app/onboarding-preview/onboarding-preview.tsx';
import {Feedback,FeedbackProvider} from '/app/os/feedback-bar.tsx';
import {BottomNavigation} from '/app/os/bottom-navigation.tsx';
import {HomeGreeting} from '/app/os/home/home-greeting.tsx';
import {openDevelopmentTestSession} from '/app/os/auth/development-test-session.js';
import {PathnameContext} from 'next/dist/shared/lib/hooks-client-context.shared-runtime.js';
${compiled ? "" : "import '/app/globals.css';import '/app/os/os-app.css';import '/app/os/content-glass.css';import '/app/onboarding-preview/onboarding-preview.css';"}
const scope=openDevelopmentTestSession(true);
window.saved=null; window.haptics=[];
Object.defineProperty(navigator,'vibrate',{value:pattern=>{window.haptics.push(pattern);return true;},configurable:true});
function Notices(){const [notice,setNotice]=useState(null);return <div className="circle-os">
 <button onClick={()=>setNotice({message:'Brief error'})}>Brief</button>
 <button onClick={()=>setNotice({message:'Retry needed',action:{label:'Try again',run:()=>setNotice(null)}})}>Action</button>
 <button onClick={()=>setNotice({message:'Working',tone:'progress'})}>Progress</button>
 {notice&&<Feedback {...notice}/>}</div>}
createRoot(document.getElementById('root')).render(<FeedbackProvider><PathnameContext.Provider value="/os/home">
 {location.search.includes('notices')?<Notices/>:location.search.includes('navigation')?<div className="circle-os"><h2><HomeGreeting name="Test name"/></h2><BottomNavigation onNavigate={event=>event.preventDefault()}/></div>:
 <PreviewSession scope={scope} account={{alias:'Test name',initial:window.seed,durable:true,error:false,
 save:async next=>{if(window.failNextSave){window.failNextSave=false;throw Error('Synthetic save failure');}window.saved=structuredClone(next);},retry(){},load:async()=>{throw Error('No artwork needed in this fixture');}}}/>}
 </PathnameContext.Provider></FeedbackProvider>);
`;
let server, browser, origin;
before(async () => {
  server = await createServer({ configFile: false, cacheDir: "outputs/.vite-review-ui", define: { "process.env": JSON.stringify({ NODE_ENV: "development" }) },
    plugins: [react(), { name: "review-fixture", resolveId(id) { if (id === "virtual:review") return "\0review.tsx"; },
      async load(id) { if (id === "\0review.tsx") return (await transformWithOxc(harness, "review.tsx", { jsx: { runtime: "automatic" } })).code; }, configureServer(vite) {
        vite.middlewares.use(async (request, response, next) => {
          if (request.url === "/review.css") { response.setHeader("Content-Type", "text/css"); response.end(styles); return; }
          if (!request.url?.startsWith("/review?")) return next();
          response.setHeader("Content-Type", "text/html");
          response.end(await vite.transformIndexHtml("/review", '<meta name="viewport" content="width=device-width,initial-scale=1">' +
            (compiled ? '<link rel="stylesheet" href="/review.css">' : '') + '<div id="root"></div><script type="module" src="/@id/virtual:review"></script>'));
        });
      } }], server: { host: "127.0.0.1", port: 0, watch: { ignored: ["**/.next/**", "**/dist/**"] } } });
  await server.listen(); origin = `http://127.0.0.1:${server.httpServer.address().port}`;
  browser = await chromium.launch();
});
after(async () => { await browser?.close(); await server?.close(); });

const seed = step => ({ step, name: "Test name", birthday: "1995-01-01", situations: ["Studying"],
  experienceAnswers: [{ category: "School or study", description: "Learned to sew", status: "" }], beforeWantedChange: 3,
  direction: { selected: ["I’m not sure yet"], details: {}, focus: "", wake: "07:00", bed: "22:00" },
  habit: { path: "", suggestion: "", customAction: "", existingAction: "", cue: "", customCue: "", confirmed: null },
  feeling: null, feelingSaved: false, imprintRecipe: null, imprintFinished: false, feelingAttribution: null });
async function isolated(width, query, draft, work) {
  const context = await browser.newContext({ viewport: { width, height: 844 }, timezoneId: "Asia/Bangkok", reducedMotion: width === 416 ? "reduce" : "no-preference" });
  const page = await context.newPage(); const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  try {
    await page.addInitScript(draft => { window.seed = draft; }, draft);
    await page.route("**/*", route => new URL(route.request().url()).origin === origin ? route.continue() : route.abort());
    await page.goto(`${origin}/review?${query}`);
    await work(page);
    assert.deepEqual(errors, []);
  } finally { await context.close(); }
}

for(const width of [320,360,390,416,1024])test(`birthday columns are equally spaced and selected years fit at ${width}px`,{timeout:60000},()=>isolated(width,"onboarding",seed(1),async page=>{
  await page.evaluate(()=>document.fonts.ready);
  const wheels=["Day","Month","Year"].map(name=>page.getByRole("listbox",{name,exact:true}));
  for(const wheel of wheels)await expect(wheel).toBeVisible();
  const boxes=await Promise.all(wheels.map(wheel=>wheel.boundingBox()));
  const centres=boxes.map(box=>box.x+box.width/2);
  assert.ok(Math.abs(centres[1]-centres[0]-(centres[2]-centres[1]))<1,"equal column centre spacing");
  assert.ok(boxes.every(box=>Math.abs(box.width-boxes[0].width)<1&&box.width>=44),"equal comfortable column widths");
  for(const value of ["2026","1900","1999","2000"]){
    const option=wheels[2].getByRole("option",{name:value,exact:true});
    await option.click();await expect(option).toHaveAttribute("aria-selected","true");
    await expect(option).toHaveCSS("font-weight","700");
    await expect(option).toHaveCSS("font-size","18px");
    await expect(option).toHaveCSS("color","rgb(227, 107, 55)");
    const bounds=await option.evaluate(button=>{
      const range=document.createRange();range.selectNodeContents(button);
      const text=range.getBoundingClientRect(),wheel=button.parentElement.getBoundingClientRect();
      return {textWidth:text.width,wheelWidth:wheel.width,left:text.left-wheel.left,right:wheel.right-text.right};
    });
    assert.ok(bounds.left>=4&&bounds.right>=4,`selected ${value} needs room on both sides: ${JSON.stringify(bounds)}`);
  }
  console.log("Birthday column spacing",JSON.stringify({width,columnWidths:boxes.map(box=>box.width),centreGaps:[centres[1]-centres[0],centres[2]-centres[1]]}));
  if(width===390){
    await wheels[2].getByRole("option",{name:"2026",exact:true}).click();
    await page.getByRole("group",{name:"Birthday",exact:true}).screenshot({path:"outputs/birthday-balanced-390.png"});
    await wheels[0].getByRole("option",{name:"29",exact:true}).click();
    await wheels[1].getByRole("option",{name:"Feb",exact:true}).click();
    await wheels[2].getByRole("option",{name:"2001",exact:true}).click();
    await expect(page.getByRole("alert")).toContainText("That date doesn’t exist.");
    await expect(page.getByRole("button",{name:"Continue",exact:true})).toBeDisabled();
    await wheels[2].getByRole("option",{name:"2000",exact:true}).click();
    await page.getByRole("button",{name:"Continue",exact:true}).click();
    await expect(page.getByRole("heading",{name:"What do you do these days?",exact:true})).toBeVisible();
    assert.equal(await page.evaluate(()=>window.saved.birthday),"2000-02-29");
    await page.getByRole("button",{name:"Back",exact:true}).click();
    await expect(wheels[2].getByRole("option",{selected:true})).toHaveText("2000");
  }
}));

for (const width of [360, 390, 416]) {
  test(`single choices save and advance, retain retries and multiple experiences at ${width}px`, { timeout: 60000 }, () => isolated(width, "onboarding", seed(3), async page => {
    const current = () => page.locator(".os-app-page.current");
    await expect(current().getByRole("button", { name: "Continue", exact: true })).toHaveCount(0);
    await page.evaluate(() => { window.failNextSave = true; });
    await page.getByRole("button", { name: "School or study", exact: true }).click();
    await expect(page.getByRole("alert")).toContainText("Couldn’t save your answers.");
    await expect(page.getByRole("heading", { name: "What have you tried or done?", exact: true })).toBeVisible();
    await page.getByRole("button", { name: "Try again", exact: true }).click();
    await expect(page.getByRole("textbox", { name: "What did you do?", exact: true })).toBeVisible();
    await page.getByRole("button", { name: "Continue", exact: true }).click();
    await expect(page.getByRole("heading", { name: "Are you still doing it?", exact: true })).toBeVisible();
    await expect(current().getByRole("button", { name: "Continue", exact: true })).toBeDisabled();
    await expect(page.getByRole("button", { name: "Add another experience", exact: true })).toBeDisabled();
    await page.getByRole("button", { name: "Finished", exact: true }).click();
    await expect(page.getByRole("heading", { name: "Are you still doing it?", exact: true })).toBeVisible();
    await expect(page.getByRole("button", { name: "Finished", exact: true })).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByRole("button", { name: "Add another experience", exact: true })).toBeEnabled();
    await page.getByRole("button", { name: "Continue", exact: true }).click();
    await expect(page.getByRole("heading", { name: "What would you like to change?", exact: true })).toBeVisible();
    assert.equal(await page.evaluate(() => window.saved.experienceAnswers[0].status), "Finished");
    await page.getByRole("button", { name: "Back", exact: true }).click();
    await page.getByRole("button", { name: "Add another experience", exact: true }).click();
    await expect(page.getByRole("heading", { name: "What have you tried or done?", exact: true })).toBeVisible();
    assert.equal(await page.evaluate(() => window.saved.experienceAnswers.length), 2);
    assert.ok((await page.evaluate(() => window.haptics.length)) > 0);
  }));

  test(`habit choices auto advance while custom text keeps Continue at ${width}px`, { timeout: 60000 }, () => isolated(width, "onboarding", seed(10), async page => {
    await page.getByRole("button", { name: "Start a new habit", exact: true }).click();
    await expect(page.getByRole("heading", { name: "What would you like to start?", exact: true })).toBeVisible();
    await page.getByRole("button", { name: "Write My Own", exact: true }).click();
    const input = page.getByRole("textbox", { name: "Your habit", exact: true });
    await expect(input).toBeVisible();
    const next = page.getByRole("button", { name: "Continue", exact: true });
    await expect(next).toBeDisabled();
    await input.fill("Read a poem"); await next.click();
    await expect(page.getByRole("heading", { name: "When will you do it?", exact: true })).toBeVisible();
    const choice = page.getByRole("button", { name: "After lunch", exact: true });
    await expect(choice).toHaveCSS("background-color", "rgb(25, 24, 19)");
    await expect(choice).toHaveCSS("font-size", "18px");
    await expect(choice).toHaveCSS("font-weight", "700");
    await choice.click();
    await expect(page.getByRole("heading", { name: "Your Habit page", exact: true })).toBeVisible();
    assert.equal(await page.evaluate(() => window.saved.habit.cue), "After lunch");
    await expect.poll(() => page.locator(".onboarding-glass").evaluate(el => el.getAnimations({ subtree: true }).filter(animation => animation.playState === "running").length)).toBe(0);
    await page.screenshot({ path: `outputs/review-habit-${width}.png` });
  }));

  test(`connected navigation keeps the Reflect curve and no edge glows at ${width}px`, { timeout: 30000 }, () => isolated(width, "navigation", undefined, async page => {
    const nav = page.getByRole("navigation", { name: "Circle OS" });
    await expect(nav).toHaveCSS("backdrop-filter", "blur(12px) saturate(1.2)");
    const pill = nav.locator(".os-bottom-nav-pill");
    await expect(pill).toHaveCSS("border-top-right-radius", "30px");
    await expect(pill).toHaveCSS("border-right-width", "1px");
    for (const part of [pill, nav.getByRole("link", { name: "Explore", exact: true })]) {
      await expect(part).toHaveCSS("box-shadow", "none");
      assert.equal(await part.evaluate(el => getComputedStyle(el, "::after").content), "none");
    }
    const box = await nav.boundingBox();
    assert.equal(box.x, 24); assert.equal(box.width, width - 48);
    await expect(nav.getByRole("link", { name: "Home", exact: true })).toHaveAttribute("aria-current", "page");
    await expect(page.locator(".os-home-greeting")).toContainText("Test name");
    await expect(page.locator(".os-home-greeting")).toHaveCSS("row-gap", "4px");
    await page.screenshot({ path: `outputs/review-navigation-${width}.png` });
  }));
}

test("brief errors expire while required actions and active progress stay visible", { timeout: 30000 }, () => isolated(390, "notices", undefined, async page => {
  const bar = page.locator(".os-feedback-bar");
  await page.getByRole("button", { name: "Brief", exact: true }).click();
  await expect(bar).toContainText("Brief error");
  await expect(bar).toHaveCount(0, { timeout: 6000 });
  await page.getByRole("button", { name: "Action", exact: true }).click();
  await expect(bar).toContainText("Retry needed"); await page.waitForTimeout(4200);
  await expect(bar).toContainText("Retry needed");
  await page.getByRole("button", { name: "Try again", exact: true }).click();
  await expect(bar).toHaveCount(0);
  await page.getByRole("button", { name: "Progress", exact: true }).click();
  await expect(bar).toContainText("Working"); await page.waitForTimeout(4200);
  await expect(bar).toContainText("Working");
}));

test("Home greeting uses the preceding Circle day before 06:00", { timeout: 30000 }, () => isolated(390, "navigation", undefined, async page => {
  await page.clock.setFixedTime(new Date("2026-12-12T05:59:00+07:00"));
  await page.reload();
  await expect(page.locator(".os-home-date")).toHaveText("Friday, December 11");
  await expect(page.locator(".os-home-greeting")).toContainText("Good evening, Test name.");
  await page.clock.setFixedTime(new Date("2026-12-12T06:01:00+07:00"));
  await page.evaluate(() => window.dispatchEvent(new Event("focus")));
  await expect(page.locator(".os-home-date")).toHaveText("Saturday, December 12");
  await expect(page.locator(".os-home-greeting")).toContainText("Good morning, Test name.");
}));
