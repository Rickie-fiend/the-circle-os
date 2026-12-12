import assert from "node:assert/strict";
import { before, after, test } from "node:test";
import { createServer } from "vite";
import react from "@vitejs/plugin-react";
import { chromium, expect } from "@playwright/test";
import { A, B, database, remote } from "./helpers/writing-cloud.mjs";
import { mkdtemp, rm } from "node:fs/promises";
import { resolve, sep } from "node:path";

// The real store/transport talks to a local PostgreSQL RPC fixture. Bearer tokens
// here are deliberately synthetic; this does not test hosted JWT validation.
const harness = `
import React from "react";
import { createRoot } from "react-dom/client";
import { WritingCloudRunner } from "/app/os/writing-cloud-runner.tsx";
import { SupabaseConnection } from "/app/os/auth/supabase-context.tsx";
import * as scope from "/app/os/account-scope.js";
import * as store from "/app/os/writing-store.ts";
import * as model from "/app/os/writing-model.js";
import { syncAccountWriting } from "/app/os/writing-cloud-sync.js";
import { createWritingTransport } from "/app/os/writing-transport.ts";
import { WritingProvider } from "/app/os/writing-provider.tsx";
import { AccountWritingPage } from "/app/os/writing-pages.tsx";
import { WritingSyncPage } from "/app/os/writing-sync-page.tsx";
import { useWritingSync } from "/app/os/writing-sync-provider.tsx";
import "/app/globals.css";
import "/app/os/os-app.css";
let account="${A}", authenticated=true;
scope.activateAccountScope(account);
const client={auth:{getSession:async()=>({data:{session:authenticated?{user:{id:account},access_token:"fixture-"+account}:null},error:null}),
  getUser:async()=>({data:{user:{id:account,email_confirmed_at:at}},error:null})}};
const at="2026-11-05T03:00:00.000Z";
function ReviewFixture(){
  const sync=useWritingSync();
  return sync?.bundle ? React.createElement(WritingSyncPage,{notes:true,initialEntryId:"entry",onBack:()=>{}}) : null;
}
window.api={
  ui(connected=true){const root=createRoot(document.getElementById("root"));const content=React.createElement(WritingProvider,{scope:scope.getAccountScope(),enabled:true,answers:[],memory:{}},React.createElement("div",{className:"circle-os"},React.createElement("div",{className:"os-swipe-session"},React.createElement("div",{className:"os-app-window"},React.createElement(AccountWritingPage,{kind:"note"})))));
    root.render(connected?React.createElement(SupabaseConnection.Provider,{value:{client,config:{url:location.origin,key:"fixture-public"}}},content):content);},
  review(){
    const content=React.createElement(WritingProvider,{scope:scope.getAccountScope(),enabled:true,answers:[],memory:{}},
      React.createElement("div",{className:"circle-os"},React.createElement(ReviewFixture)));
    createRoot(document.getElementById("root")).render(React.createElement(SupabaseConnection.Provider,
      {value:{client,config:{url:location.origin,key:"fixture-public"}}},content));
  },
  runner(){const root=createRoot(document.getElementById("runner"));root.render(React.createElement(SupabaseConnection.Provider,
    {value:{client,config:{url:location.origin,key:"fixture-public"}}},React.createElement(WritingCloudRunner,{scope:scope.getAccountScope(),enabled:true})));},
  select(id){account=id;scope.activateAccountScope(id);},
  authenticate(value){authenticated=value;},
  read:()=>store.writingCloudTransaction(scope.getAccountScope()),
  async save(body="Synthetic mobile writing"){
    const s=scope.getAccountScope(),state=await store.loadWritingState(s),entry=state.entries.entry;
    const draft={id:crypto.randomUUID(),entryId:"entry",kind:"note",source:null,startedAt:entry?.startedAt||at,
      baseGeneration:entry?.generation||0,baseVersionId:entry?.currentVersionId||null,
      attribution:model.writingAttribution(at,"Asia/Bangkok"),content:{title:"",body,tags:[]}};
    await store.commitWritingOperation(s,{owner:state.owner,operationId:crypto.randomUUID(),type:"write-draft",at,draft,expectedDraftVersion:0});
    return store.commitWritingOperation(s,{owner:state.owner,operationId:crypto.randomUUID(),type:"save",at,draft:{...draft,version:1}});
  },
  async lifecycle(type){const s=scope.getAccountScope(),state=await store.loadWritingState(s);
    return store.commitWritingOperation(s,{owner:state.owner,operationId:crypto.randomUUID(),type,at,entryId:"entry",expectedGeneration:state.entries.entry.generation,confirmed:true});},
  async sync(){const s=scope.getAccountScope();return syncAccountWriting({current:()=>scope.isAccountScopeCurrent(s),
    remote:createWritingTransport(client,{url:location.origin,key:"fixture-public"},s),
    store:{read:()=>store.writingCloudTransaction(s),inventory:()=>store.inventoryWritingStore(s),update:f=>store.writingCloudTransaction(s,f)}});},
  failCloudWrite(){const put=IDBObjectStore.prototype.put;IDBObjectStore.prototype.put=function(value,key){
    if(key==="cloud-v1")throw new DOMException("Synthetic write failure","DataError");return put.call(this,value,key);};
    return window.restorePut=()=>{IDBObjectStore.prototype.put=put;};},
};
`;
let db, server, browser, baseURL;
before(async () => {
  db=await database();
  server=await createServer({configFile:false,cacheDir:"outputs/.vite-writing-cloud-tests",define:{"process.env.NEXT_PUBLIC_CIRCLE_WRITING_SYNC":JSON.stringify("enabled")},plugins:[react(),{name:"writing-cloud-test",
    resolveId:id=>id==="virtual:writing-cloud-test"?"\0writing-cloud-test":null,
    load:id=>id==="\0writing-cloud-test"?harness:null,
    configureServer(vite){vite.middlewares.use(async(req,res,next)=>{
      if(req.url==="/__writing-cloud-test"){
        res.setHeader("Content-Type","text/html");res.end(await vite.transformIndexHtml(req.url,'<meta name="viewport" content="width=device-width, initial-scale=1"><div id="root"></div><div id="runner"></div><script type="module" src="/@id/virtual:writing-cloud-test"></script>'));return;
      }
      if(!req.url?.startsWith("/rest/v1/rpc/"))return next();
      const token=req.headers.authorization;
      const account=[A,B].find(id=>token===`Bearer fixture-${id}`);
      if(!account){res.writeHead(401).end();return;}
      try {
        let input="";for await(const chunk of req)input+=chunk;
        const body=JSON.parse(input),api=remote(db,account),name=req.url.split("/").at(-1);
        const result=name==="circle_writing_inventory"?await api.inventory(body.after_id):name==="circle_writing_receipts"?await api.receipts(body.operation_ids):name==="circle_writing_resolve"?await api.resolve(body.request):name==="circle_writing_resolution_history"?await api.resolutions(body.after_id):await api.apply(body.request);
        res.setHeader("Content-Type","application/json");res.end(JSON.stringify(result));
      }catch {res.writeHead(400).end('{"error":"Synthetic RPC failed"}');}
    });}}],optimizeDeps:{include:["react","react-dom/client"]},server:{host:"127.0.0.1",port:0,watch:{ignored:["**/.next/**","**/dist/**","**/outputs/**"]}}});
  await server.listen();baseURL=`http://127.0.0.1:${server.httpServer.address().port}`;
  browser=await chromium.launch();
});
after(async()=>{await browser?.close();await server?.close();await db?.close();});
async function reset(){await db.exec("truncate circle_private.writing_heads,circle_private.writing_receipts,circle_private.writing_conflicts,circle_private.writing_resolutions");}
async function device(width=390){const context=await browser.newContext({viewport:{width,height:844},isMobile:true,hasTouch:true,timezoneId:"Asia/Bangkok",reducedMotion:"reduce"});
  await context.route("**/*",route=>route.request().url().startsWith(baseURL)?route.continue():route.abort());
  const page=await context.newPage();await page.goto(`${baseURL}/__writing-cloud-test`);await page.waitForFunction(()=>window.api);return {context,page};}
const read=page=>page.evaluate(()=>window.api.read());
const sync=page=>page.evaluate(()=>window.api.sync());

for (const lostReply of [false, true]) test(`cold browser restart recovers pending uploads with lost reply ${lostReply}`, { timeout: 90000 }, async () => {
  await reset();
  const root = resolve("outputs"), profile = await mkdtemp(resolve(root, "writing-cloud-restart-"));
  let context;
  async function launch() {
    context = await chromium.launchPersistentContext(profile);
    await context.route("**/*", route => new URL(route.request().url()).origin === baseURL ? route.continue() : route.abort());
    const page = await context.newPage(); await page.goto(`${baseURL}/__writing-cloud-test`); await page.waitForFunction(() => window.api); return page;
  }
  try {
    let page = await launch();
    await page.evaluate(() => window.api.save("Durable pending words"));
    if (lostReply) {
      await page.route("**/rpc/circle_writing_apply", async route => { await route.fetch(); await route.abort(); });
    } else await page.evaluate(() => window.api.authenticate(false));
    await assert.rejects(sync(page));
    const before = await read(page);
    assert.equal(Object.keys(before.queue.pending).length, 1);
    const accepted = await remote(db).inventory("");
    assert.equal(accepted.length, lostReply ? 1 : 0);
    await context.close(); context = null;
    page = await launch();
    assert.deepEqual(await read(page), before, "the same pending operation survives a new browser process");
    assert.equal((await sync(page)).pending, 0);
    await sync(page);
    const heads = await remote(db).inventory("");
    assert.equal(heads.length, 1);
    assert.equal((await read(page)).state.entries.entry.versions.length, 1);
    if (lostReply) assert.deepEqual(heads, accepted, "retry does not change the accepted head");
    await page.evaluate(id => window.api.select(id), B);
    const empty = await read(page); assert.deepEqual(empty.state.entries, {}); assert.deepEqual(empty.queue.pending, {});
    await page.evaluate(id => window.api.select(id), A);
    assert.equal((await read(page)).state.entries.entry.versions.at(-1).content.body, "Durable pending words");
  } finally {
    await context?.close();
    assert.ok(resolve(profile).startsWith(root + sep)); await rm(profile, { recursive: true, force: true });
  }
});

async function conflictDevices(width) {
  const one=await device(width),two=await device(width);
  await one.page.evaluate(()=>window.api.save());await sync(one.page);await sync(two.page);
  await one.page.evaluate(()=>window.api.save("Cloud branch"));await two.page.evaluate(()=>window.api.save("Device branch"));
  await sync(one.page);await sync(two.page);
  return {one,two};
}
async function openSync(page) {
  await page.evaluate(()=>window.api.review());
  await expect(page.locator(".os-writing-sync")).toBeVisible();
}
for(const width of [360,390]) {
  test(`writing sync view stays separate from silent Note at ${width}px`,{timeout:90000},async()=>{
    await reset();const one=await device(width);
    try {
      await one.page.evaluate(()=>window.api.save());await one.page.evaluate(()=>window.api.ui(false));
      await one.page.getByRole("button",{name:"History",exact:true}).click();
      await expect(one.page.getByRole("button",{name:"Sync",exact:true})).toHaveCount(0);
      await expect(one.page.getByRole("button",{name:"Try again",exact:true})).toHaveCount(0);
      await one.page.getByRole("button",{name:"Note",exact:true}).click();
      await expect(one.page.locator(".os-note-page")).not.toContainText(/Saved on this device|Synced|Waiting to sync/);
    } finally {await one.context.close();}
  });
  test(`mobile conflict choice selects the text and retains both histories at ${width}px`,{timeout:90000},async()=>{
    await reset();const {one,two}=await conflictDevices(width);const errors=[];two.page.on("pageerror",e=>errors.push(e.message));
    try {
      await openSync(two.page);
      await expect(two.page.getByRole("button",{name:"Try again",exact:true})).toHaveCount(0);
      const cloud = two.page.getByRole("button",{name:"Keep Cloud copy",exact:true});
      const deviceChoice = two.page.getByRole("button",{name:"Keep Device copy",exact:true});
      await expect(cloud).toBeVisible();
      await expect(deviceChoice).toBeVisible();
      await expect(two.page.getByText("Saved history",{exact:true})).toHaveCount(0);
      await expect(two.page.getByRole("button",{name:/^Use (Cloud|Device)$/})).toHaveCount(0);
      assert.equal(await two.page.locator(".os-writing-sync > .os-page-body").evaluate(el=>getComputedStyle(el).scrollbarWidth),"none");
      for(const button of [cloud, deviceChoice])assert.ok((await button.boundingBox()).height>=44);
      await two.page.screenshot({path:`outputs/writing-conflict-${width}.png`});
      assert.equal(await two.page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
      if (width === 360) await deviceChoice.getByText("Device branch",{exact:true}).click();
      else await cloud.press("Enter");
      await expect.poll(async()=>Object.keys((await read(two.page)).cloud.resolved ?? {}).length,{timeout:20000}).toBe(1);
      await expect(two.page.getByText(/Your choice is saved/)).toHaveCount(0);
      const data=await read(two.page);assert.equal(Object.keys(data.queue.pending).length,0);assert.equal(Object.keys(data.cloud.resolved).length,1);
      assert.equal(data.state.entries.entry.versions.at(-1).content.body, width === 360 ? "Device branch" : "Cloud branch");
      const { request } = Object.values(data.cloud.resolved)[0];
      assert.equal(request.cloud.snapshot.entry.versions.at(-1).content.body, "Cloud branch");
      assert.equal(request.local.entry.versions.at(-1).content.body, "Device branch");
      assert.deepEqual(errors,[]);
    } finally {await one.context.close();await two.context.close();}
  });
}
test("review detects local changes and disables offline choices; lost reply survives reload",{timeout:90000},async()=>{
  await reset();const {one,two}=await conflictDevices(360);
  try {
    await openSync(two.page);
    await two.page.evaluate(()=>window.api.save("New local branch"));
    await expect(two.page.getByRole("button",{name:"Review updated copies"})).toBeVisible();
    const cloud = two.page.getByRole("button",{name:"Keep Cloud copy",exact:true});
    await expect(cloud).toBeDisabled();
    await two.page.getByRole("button",{name:"Review updated copies"}).click();
    await two.context.setOffline(true);await expect(cloud).toBeDisabled();
    await two.context.setOffline(false);
    await two.page.route("**/rpc/circle_writing_resolve",async route=>{await route.fetch();await route.abort();});
    await cloud.click();
    await expect(two.page.getByText(/Could not sync\.|Couldn’t sync your choice\./)).toBeVisible({timeout:20000});
    assert.equal(Object.keys((await read(two.page)).cloud.choices).length,1);
    await two.page.unroute("**/rpc/circle_writing_resolve");
    await two.page.getByRole("button",{name:"Try again",exact:true}).click();
    await expect(two.page.getByRole("button",{name:"Try again",exact:true})).toHaveCount(0);
    await two.page.reload();await two.page.waitForFunction(()=>window.api);await openSync(two.page);
    await expect.poll(async()=>Object.keys((await read(two.page)).cloud.choices).length).toBe(0);
    assert.equal(Object.keys((await read(two.page)).cloud.resolved).length,1);
    const rows=await db.query("select count(*)::int as count from circle_private.writing_resolutions");assert.equal(rows.rows[0].count,1);
  } finally {await one.context.close();await two.context.close();}
});

test("long comparison scrolls without a scrollbar and deleted history stops rendering",{timeout:90000},async()=>{
  await reset();const {one,two}=await conflictDevices(360);
  try {
    await two.page.evaluate(()=>window.api.save("Long device copy. ".repeat(150)));
    await openSync(two.page);
    const body=two.page.locator(".os-writing-sync > .os-page-body");
    assert.equal(await body.evaluate(el=>{el.scrollTop=120;return el.scrollTop>0&&el.scrollHeight>el.clientHeight;}),true);
    await expect(two.page.getByRole("button",{name:"Keep Device copy",exact:true})).toBeVisible();
    await two.page.evaluate(()=>window.api.lifecycle("trash"));await two.page.evaluate(()=>window.api.lifecycle("delete"));
    await expect(two.page.getByText("Deleted forever.",{exact:true})).toBeVisible();
    await expect(two.page.getByRole("button",{name:"Keep Device copy",exact:true})).toHaveCount(0);
  } finally {await one.context.close();await two.context.close();}
});

test("Notes keeps empty, draft-only and pending stores quiet while saved work syncs after reconnect",{timeout:90000},async()=>{
  await reset();const one=await device();
  try {
    await one.page.evaluate(()=>window.api.ui());
    await expect(one.page.getByRole("heading",{name:"Notes",exact:true})).toBeVisible();
    await expect(one.page.getByRole("button",{name:"Sync",exact:true})).toHaveCount(0);
    await one.page.evaluate(async()=>{
      const store=await import('/app/os/writing-store.ts'),scopes=await import('/app/os/account-scope.js'),model=await import('/app/os/writing-model.js');
      const scope=scopes.getAccountScope(),state=await store.loadWritingState(scope),at=new Date().toISOString();
      await store.commitWritingOperation(scope,{owner:state.owner,operationId:crypto.randomUUID(),type:'write-draft',at,expectedDraftVersion:0,
        draft:{id:crypto.randomUUID(),entryId:'unsent',kind:'thought',source:null,startedAt:at,baseGeneration:0,baseVersionId:null,
          attribution:model.writingAttribution(at,'Asia/Bangkok'),content:{title:'',body:'Unsent words',tags:[]}}});
    });
    await expect(one.page.getByRole("button",{name:"Sync",exact:true})).toHaveCount(0);
    await one.context.setOffline(true);await one.page.evaluate(()=>window.api.save('Pending saved words'));
    await expect(one.page.locator(".os-notes-panel")).toContainText("Pending saved words");
    await expect.poll(async()=>Object.keys((await read(one.page)).queue.pending).length).toBe(1);
    await expect(one.page.getByRole("button",{name:"Sync",exact:true})).toHaveCount(0);
    await expect(one.page.getByRole("button",{name:"Try again",exact:true})).toHaveCount(0);
    await one.context.setOffline(false);await expect.poll(async()=>Object.keys((await read(one.page)).queue.pending).length).toBe(0);
    await expect(one.page.locator(".os-notes-panel")).toContainText("Pending saved words");
    await expect(one.page.getByRole("button",{name:"Sync",exact:true})).toHaveCount(0);
  }finally{await one.context.close();}
});

test("real IndexedDB offline save/reload uploads and restores in a separate browser device",async()=>{
  await reset();const one=await device(),two=await device();
  try{
    await one.context.setOffline(true);await one.page.evaluate(()=>window.api.save());
    await assert.rejects(sync(one.page));assert.equal(Object.keys((await read(one.page)).queue.pending).length,1);
    await one.context.setOffline(false);await one.page.reload();await one.page.waitForFunction(()=>window.api);
    assert.equal((await sync(one.page)).pending,0);await sync(two.page);
    assert.equal((await read(two.page)).state.entries.entry.versions[0].content.body,"Synthetic mobile writing");
    assert.deepEqual((await read(two.page)).state.drafts,{});
  }finally{await one.context.close();await two.context.close();}
});
test("clearing, Trash, restore and deletion propagate through authenticated HTTP",async()=>{
  await reset();const one=await device(),two=await device();
  try{
    await one.page.evaluate(()=>window.api.save());await sync(one.page);await sync(two.page);
    await one.page.evaluate(()=>window.api.save(""));await sync(one.page);await sync(two.page);
    assert.equal((await read(two.page)).state.entries.entry.versions.at(-1).content.body,"");
    for(const type of ["trash","restore","trash","delete"]){
      await one.page.evaluate(type=>window.api.lifecycle(type),type);await sync(one.page);await sync(two.page);
      const state=(await read(two.page)).state;
      if(type==="delete"){assert.deepEqual(state.entries,{});assert.ok(state.tombstones.entry);}
      else assert.equal(state.entries.entry.status,type==="trash"?"trashed":"active");
    }
  }finally{await one.context.close();await two.context.close();}
});
test("a failed acknowledgement transaction preserves pending work for receipt recovery",async()=>{
  await reset();const one=await device();
  try{
    await one.page.evaluate(()=>window.api.save());
    await one.page.route("**/rpc/circle_writing_apply",async route=>{
      const response=await route.fetch();await one.page.evaluate(()=>window.api.failCloudWrite());await route.fulfill({response});
    });
    await assert.rejects(sync(one.page));await one.page.evaluate(()=>window.restorePut());
    assert.equal(Object.keys((await read(one.page)).queue.pending).length,1);
    await one.page.unroute("**/rpc/circle_writing_apply");assert.equal((await sync(one.page)).pending,0);
    assert.equal(Object.keys((await read(one.page)).queue.acknowledgements).length,1);
  }finally{await one.context.close();}
});
test("late old-account upload responses cannot acknowledge the next account",async()=>{
  await reset();const one=await device();
  try{
    await one.page.evaluate(()=>window.api.save());
    let finish;
    const handled=new Promise(resolve=>{finish=resolve;});
    await one.page.route("**/rpc/circle_writing_apply",async route=>{
      try {
        const response=await route.fetch(),body=await response.body();
        await one.page.evaluate(id=>window.api.select(id),B);
        // Account switching aborts the browser request before the old reply arrives.
        await route.fulfill({status:response.status(),headers:response.headers(),body}).catch(()=>{});
      } finally {finish();}
    });
    await assert.rejects(sync(one.page),/account changed|AbortError/);await handled;
    assert.deepEqual((await read(one.page)).state.entries,{});
    await one.page.unroute("**/rpc/circle_writing_apply");await sync(one.page);
    assert.deepEqual((await read(one.page)).state.entries,{});
    await one.page.evaluate(id=>window.api.select(id),A);
    assert.equal(Object.keys((await read(one.page)).queue.pending).length,1);
    assert.equal((await sync(one.page)).pending,0);
  }finally{await one.context.close();}
});
test("an edit made while an upload is in flight stays pending and uploads next",async()=>{
  await reset();const one=await device();
  try{
    await one.page.evaluate(()=>window.api.save());
    await one.page.route("**/rpc/circle_writing_apply",async route=>{
      const response=await route.fetch();await one.page.evaluate(()=>window.api.save("Newer in-flight words"));await route.fulfill({response});
    },{times:1});
    assert.equal((await sync(one.page)).pending,1);
    assert.equal((await read(one.page)).state.entries.entry.versions.at(-1).content.body,"Newer in-flight words");
    assert.equal((await sync(one.page)).pending,0);
    assert.equal((await remote(db).inventory(""))[0].snapshot.entry.versions.at(-1).content.body,"Newer in-flight words");
  }finally{await one.context.close();}
});
test("two-device conflicts preserve both saved copies and local deletion scrubs the conflict",async()=>{
  await reset();const one=await device(),two=await device();
  try{
    await one.page.evaluate(()=>window.api.save());await sync(one.page);await sync(two.page);
    await one.page.evaluate(()=>window.api.save("First device"));await two.page.evaluate(()=>window.api.save("Second device"));
    await sync(one.page);assert.equal((await sync(two.page)).conflicts,1);
    const bundle=await read(two.page);assert.equal(bundle.state.entries.entry.versions.at(-1).content.body,"Second device");
    assert.equal(bundle.cloud.conflicts.entry.snapshot.entry.versions.at(-1).content.body,"First device");
    await two.page.evaluate(()=>window.api.lifecycle("trash"));await two.page.evaluate(()=>window.api.lifecycle("delete"));
    assert.deepEqual((await read(two.page)).cloud.conflicts,{});
    assert.equal((await sync(two.page)).pending,0);await sync(one.page);assert.deepEqual((await read(one.page)).state.entries,{});
  }finally{await one.context.close();await two.context.close();}
});
test("offline-entry identity alone cannot authorize a transport request",async()=>{
  await reset();const one=await device();
  try{
    await one.page.evaluate(()=>window.api.save());await one.page.evaluate(()=>window.api.authenticate(false));
    await assert.rejects(sync(one.page),/Sign in again/);
    assert.equal(Object.keys((await read(one.page)).queue.pending).length,1);
    assert.deepEqual(await remote(db).inventory(""),[]);
  }finally{await one.context.close();}
});
test("the enabled React runner syncs a local save without a manual transport call",async()=>{
  await reset();const one=await device();
  try{
    await one.page.evaluate(()=>{window.api.runner();return window.api.save();});
    await expect.poll(async()=>Object.keys((await read(one.page)).queue.acknowledgements).length).toBe(1);
    assert.equal((await remote(db).inventory("")).length,1);
  }finally{await one.context.close();}
});

test("Note sync baseline records local acceptance, acknowledgement and fresh-session recovery",{timeout:60000},async()=>{
  await reset();const one=await device(),two=await device();
  try{
    const start=performance.now();
    await one.page.evaluate(()=>{window.api.runner();return window.api.save("Synthetic timing Note");});
    const local=performance.now();
    await expect.poll(async()=>Object.keys((await read(one.page)).queue.acknowledgements).length).toBe(1);
    const acknowledged=performance.now();
    await two.page.evaluate(()=>window.api.runner());
    await expect.poll(async()=>Object.keys((await read(two.page)).state.entries).length).toBe(1);
    const recovered=performance.now();
    assert.equal((await read(two.page)).state.entries.entry.versions.at(-1).content.body,"Synthetic timing Note");
    console.log("Synthetic Note sync baseline ms",JSON.stringify({localAcceptance:Math.round(local-start),accountAcknowledgement:Math.round(acknowledged-start),freshSessionRecovery:Math.round(recovered-acknowledged)}));
  }finally{await one.context.close();await two.context.close();}
});

test("Note sync timing measures an already-open receiver without manual sync",{timeout:90000},async()=>{
  await reset();const one=await device(),two=await device();
  try{
    for(const {page} of [one,two])await page.evaluate(()=>{
      window.syncTiming={checks:[]};
      const fetch=window.fetch.bind(window);
      window.fetch=async(...args)=>{
        const response=await fetch(...args);
        if(String(args[0]).includes("circle_writing_inventory"))window.syncTiming.checks.push(Date.now());
        return response;
      };
      window.api.runner();
    });
    await two.page.evaluate(()=>window.api.ui(false));
    await expect.poll(()=>two.page.evaluate(()=>window.syncTiming.checks.length)).toBeGreaterThan(0);
    // Begin just after the receiver's initial empty inventory, without focus,
    // reconnect, fixture clock acceleration or a manual sync call.
    const baseline=await two.page.evaluate(()=>window.syncTiming.checks.length);
    const start=Date.now();
    await one.page.evaluate(()=>window.api.save("Already-open timing Note"));
    const local=Date.now();
    await expect.poll(async()=>Object.keys((await read(one.page)).queue.acknowledgements).length,{intervals:[25],timeout:15000}).toBe(1);
    const acknowledged=Date.now();
    await expect(two.page.locator(".os-notes-panel")).toContainText("Already-open timing Note",{timeout:45000});
    const rendered=Date.now();
    const checks=await two.page.evaluate(()=>window.syncTiming.checks);
    assert.ok(checks.length>baseline,"an automatic receiver inventory recovered the Note");
    assert.equal(Object.keys((await read(two.page)).queue.pending).length,0,"remote recovery does not create another upload");
    console.log("Synthetic already-open Note sync ms",JSON.stringify({localAcceptance:local-start,accountAcknowledgement:acknowledged-start,receiverInventory:checks[baseline]-start,receiverRender:rendered-start}));
  }finally{await one.context.close();await two.context.close();}
});
