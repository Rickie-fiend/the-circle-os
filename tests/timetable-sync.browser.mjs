import assert from 'node:assert/strict';
import test from 'node:test';
import { readFile } from 'node:fs/promises';
import { createServer } from 'vite';
import { chromium } from '@playwright/test';
import { sharedTaskDatabase } from './helpers/shared-task-sync.mjs';
import { A, B, asAccount } from './helpers/writing-cloud.mjs';

test('timetable offline reload, lost response, second browser restore, conflicts and account switch',async()=>{
 const db=await sharedTaskDatabase({rollback:true});let server,browser;
 try{
  await db.exec(await readFile(new URL('../supabase/migrations/20261226090000_timetable_sync.sql',import.meta.url),'utf8'));
  server=await createServer({configFile:false,server:{host:'127.0.0.1',port:0},plugins:[{name:'timetable-fixture',configureServer(s){s.middlewares.use('/fixture',(_req,res)=>{res.setHeader('Content-Type','text/html');res.end(`<script type="module">
import {activateAccountScope,getAccountScope} from '/app/os/account-scope.js';
import * as store from '/app/os/timetable-sync-store.js';
window.api={...store,activateAccountScope,getAccountScope};
</script>`);});}}]});
  await server.listen();browser=await chromium.launch({headless:true});
  const url='http://127.0.0.1:'+server.httpServer.address().port+'/fixture';
  const first=await browser.newContext(),second=await browser.newContext();
  const page=await first.newPage(),other=await second.newPage();
  let lose=false;
  for(const p of [page,other]){
   await p.exposeFunction('rpc',async body=>{
    const payload=JSON.parse(body);
    const result=await asAccount(db,A,async tx=>(await tx.query('select public.circle_timetable_sync($1,$2) result',[payload.owner,payload.operation])).rows[0].result);
    if(lose){lose=false;throw Error('Lost response');}return result;
   });
   await p.goto(url);await p.waitForFunction(()=>window.api);await p.evaluate(a=>window.api.activateAccountScope(a),A);
  }
  await page.evaluate(async()=>{
   const plan={id:'plan-test',kind:'task',itemId:'task-test',createdAt:'2026-12-26T10:00:00Z',versions:[{from:'2026-12-28',action:'Walk',repeat:'weekly',weekdays:[1,3,5],start:'17:00',end:null}],exceptions:{}};
   const creation={id:crypto.randomUUID(),baseRevision:0,record:{task:{id:'task-test',text:'Walk',status:'open',completedAt:null}}};
   await window.api.queueTimetablePlan(window.api.getAccountScope(),plan,0,creation);
  });
  await page.reload();await page.waitForFunction(()=>window.api);
  assert.equal(await page.evaluate(async()=>window.api.timetablePlans(await window.api.readTimetableSync(window.api.getAccountScope()))[0].versions[0].start),'17:00');
  const sync=p=>p.evaluate(()=>window.api.syncTimetablePlans(window.api.getAccountScope(),async(_url,init)=>new Response(JSON.stringify(await window.rpc(init.body)),{status:200})));
  lose=true;await assert.rejects(sync(page),/Lost response/);
  assert.equal(await page.evaluate(async()=>(await window.api.readTimetableSync(window.api.getAccountScope()))['task:task-test'].pending.length),1);
  await assert.rejects(page.evaluate(()=>window.api.syncTimetablePlans(window.api.getAccountScope(),async()=>new Response(JSON.stringify({status:'accepted',operationId:'wrong',revision:1})))),/acknowledgement/);
  assert.equal(await page.evaluate(async()=>(await window.api.readTimetableSync(window.api.getAccountScope()))['task:task-test'].pending.length),1);
  await sync(page);await sync(other);
  assert.equal(await other.evaluate(async()=>window.api.timetablePlans(await window.api.readTimetableSync(window.api.getAccountScope()))[0].itemId),'task-test');
  for(const [p,time] of [[page,'18:00'],[other,'19:00']]) await p.evaluate(async time=>{const s=window.api.getAccountScope(),ledger=await window.api.readTimetableSync(s),plan=structuredClone(window.api.timetablePlans(ledger)[0]);plan.versions.push({...plan.versions[0],from:'2027-01-01',start:time});await window.api.queueTimetablePlan(s,plan,1);},time);
  await sync(page);await sync(other);
  assert.equal(await other.evaluate(async()=>(await window.api.readTimetableSync(window.api.getAccountScope()))['task:task-test'].competing[0].routinePlan.versions[1].start),'19:00');
  await other.evaluate(async()=>{
   const scope=window.api.getAccountScope(),entry=(await window.api.readTimetableSync(scope))['task:task-test'];
   try{await window.api.chooseTimetableCopy(scope,'task:task-test',{...entry,head:{...entry.head,revision:999}},entry.competing[0]);throw Error('Unexpected choice');}catch(error){if(error.message==='Unexpected choice')throw error;}
   await window.api.chooseTimetableCopy(scope,'task:task-test',entry,entry.competing[0]);
  });
  await sync(other);await sync(page);
  assert.equal(await page.evaluate(async()=>window.api.timetablePlans(await window.api.readTimetableSync(window.api.getAccountScope()))[0].versions.at(-1).start),'19:00');
  for(const [p,time] of [[page,'20:00'],[other,'21:00']])await p.evaluate(async time=>{const scope=window.api.getAccountScope(),ledger=await window.api.readTimetableSync(scope),plan=structuredClone(window.api.timetablePlans(ledger)[0]);plan.versions.at(-1).start=time;await window.api.queueTimetablePlan(scope,plan,ledger['task:task-test'].head.revision);},time);
  await sync(page);await sync(other);
  await other.evaluate(async()=>{const scope=window.api.getAccountScope(),entry=(await window.api.readTimetableSync(scope))['task:task-test'];await window.api.chooseTimetableCopy(scope,'task:task-test',entry,null);});
  await other.reload();await other.waitForFunction(()=>window.api);
  assert.equal(await other.evaluate(async()=>{const ledger=await window.api.readTimetableSync(window.api.getAccountScope());return ledger['task:task-test'].head.record.routinePlan.versions.at(-1).start;}),'20:00');
  await page.evaluate(b=>window.api.activateAccountScope(b),B);
  assert.equal(await page.evaluate(async()=>window.api.timetablePlans(await window.api.readTimetableSync(window.api.getAccountScope())).length),0);
  await page.evaluate(async a=>{window.api.activateAccountScope(a);const old=window.api.getAccountScope();window.api.activateAccountScope(null);try{await window.api.readTimetableSync(old);throw Error('Unexpected read');}catch(error){if(error.message==='Unexpected read')throw error;}},A);
 }finally{await browser?.close();await server?.close();await db.close();}
});
