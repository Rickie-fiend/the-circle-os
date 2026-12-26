import assert from 'node:assert/strict';
import {createServer} from 'vite';
import react from '@vitejs/plugin-react';
import {chromium,expect} from '@playwright/test';
const harness=`import React from 'react';import {createRoot} from 'react-dom/client';
import {createClient} from '@supabase/supabase-js';
import {ReflectSyncRunner} from '/app/os/reflect-sync-runner.tsx';
import {FeedbackProvider} from '/app/os/feedback-bar.tsx';
import {SupabaseConnection} from '/app/os/auth/supabase-context.tsx';
import * as scope from '/app/os/account-scope.js';
import {feelingTransaction} from '/app/os/feeling-store.ts';import {gratitudeTransaction} from '/app/os/gratitude-store.ts';
import * as f from '/app/os/feeling-model.js';import * as g from '/app/os/gratitude-model.js';
import {prepareReflectChoice,queueReflectChoice} from '/app/os/reflect-sync-model.js';
window.api={scope,feelingTransaction,gratitudeTransaction,f,g,prepareReflectChoice,queueReflectChoice};
window.boot=async config=>{const client=createClient(config.url,config.key,{auth:{persistSession:false,autoRefreshToken:false}});
const {data,error}=await client.auth.signInWithPassword(config.account);if(error)throw Error('Synthetic sign-in failed');
scope.enableDevelopmentTestScope();scope.activateAccountScope(data.user.id);
window.api.client=client;window.api.owner=data.user.id;
createRoot(document.getElementById('root')).render(React.createElement(FeedbackProvider,null,React.createElement(SupabaseConnection.Provider,{value:{client,config}},React.createElement(ReflectSyncRunner))));};`;
export async function verifyReflectHosted({url,key,accounts}){
 let checks=0,server,browser;const contexts=[];
 const ok=(value,message)=>{assert.ok(value,message);checks++;};
 async function login(account){const r=await fetch(url+'/auth/v1/token?grant_type=password',{method:'POST',headers:{apikey:key,'Content-Type':'application/json'},body:JSON.stringify({email:account.email,password:account.password}),signal:AbortSignal.timeout(20000)});ok(r.ok,'Normal Auth sign-in');return (await r.json()).access_token;}
 async function rpc(name,body,token){return fetch(url+'/rest/v1/rpc/'+name,{method:'POST',headers:{apikey:key,Authorization:'Bearer '+(token||key),'Content-Type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(20000)});}
 try{
  const a=await login(accounts[0]),b=await login(accounts[1]);
  ok((await (await rpc('circle_reflect_sync',{request:null},a)).json()).length===0,'Empty account');
  ok(!(await rpc('circle_reflect_sync',{request:null})).ok,'Signed-out denial');
  server=await createServer({configFile:false,envDir:false,cacheDir:'outputs/.vite-reflect-hosted',plugins:[{name:'reflect-hosted-fixture',resolveId(id){if(id==='virtual:reflect-hosted')return '\0reflect-hosted.jsx';},load(id){if(id==='\0reflect-hosted.jsx')return harness;},configureServer(vite){vite.middlewares.use(async(req,res,next)=>{if(req.url==='/__reflect__'){res.setHeader('Content-Type','text/html');res.end(await vite.transformIndexHtml('/__reflect__','<div id="root"></div><script type="module" src="/@id/virtual:reflect-hosted"></script>'));}else next();});}},react()],define:{'process.env':JSON.stringify({NODE_ENV:'development',NEXT_PUBLIC_CIRCLE_REFLECT_SYNC:'enabled'})},server:{host:'127.0.0.1',port:0}});
  await server.listen();const origin='http://127.0.0.1:'+server.httpServer.address().port;
  browser=await chromium.launch();
  async function device(){const context=await browser.newContext();contexts.push(context);const page=await context.newPage();page.setDefaultTimeout(45000);await page.goto(origin+'/__reflect__');await page.waitForFunction(()=>!!window.boot);await page.evaluate(async config=>window.boot(config),{url,key,account:{email:accounts[0].email,password:accounts[0].password}});return {page,context};}
  const one=await device(),two=await device();let blocked=true,dropped=false;
  await one.context.route('**/rest/v1/rpc/circle_reflect_sync',async route=>{
   if(blocked)return route.abort();const op=route.request().postDataJSON().request;
   if(!dropped&&op?.type==='note'){dropped=true;await route.fetch();return route.abort();}return route.continue();
  });
  await one.page.evaluate(async()=>{
   const {scope,feelingTransaction,gratitudeTransaction,f,g}=window.api,s=scope.getAccountScope(),at='2026-12-26T05:59:00.000Z';
   await feelingTransaction(s,state=>{state=f.changeFeelingDraft(state,state.revision,{id:'hosted-feeling',value:0,note:'Synthetic saved feeling'});state=f.prepareFeeling(state,state.revision,at,'UTC');state=f.acceptFeeling(state,state.draft.pending);return f.changeFeelingDraft(state,state.revision,{id:'private',value:5,note:'PRIVATE-DRAFT-EXCLUDED'});});
   await gratitudeTransaction(s,state=>{const m=g.gratitudeMoment('hosted-gratitude',at,'UTC');state=g.acceptGratitude(g.prepareGratitude(state,m),m);state=g.changeGratitudeDraft(state,m.id,0,'Synthetic thanks');return g.saveGratitudeNote(state,m.id,1,'Synthetic thanks',at);});
  });
  await one.page.reload();await one.page.waitForFunction(()=>!!window.boot);await one.page.evaluate(async config=>window.boot(config),{url,key,account:{email:accounts[0].email,password:accounts[0].password}});
  ok(await one.page.evaluate(async()=>{const x=window.api,s=x.scope.getAccountScope();return (await x.feelingTransaction(s)).draft.note==='PRIVATE-DRAFT-EXCLUDED'&&(await x.gratitudeTransaction(s)).notes['hosted-gratitude'].text==='Synthetic thanks';}),'Offline reload retains local saves/draft');
  blocked=false;await one.page.evaluate(()=>dispatchEvent(new Event('online')));
  await expect.poll(async()=>{const r=await rpc('circle_reflect_sync',{request:null},a);return (await r.json()).find(h=>h.id==='hosted-gratitude')?.notes.length;},{timeout:45000}).toBe(1);
  await one.page.evaluate(()=>dispatchEvent(new Event('online')));
  await two.page.evaluate(()=>dispatchEvent(new Event('online')));
  await expect.poll(()=>two.page.evaluate(async()=>{const x=window.api;return Object.keys((await x.feelingTransaction(x.scope.getAccountScope())).moments).length;}),{timeout:45000}).toBe(1);
  ok(await two.page.evaluate(async()=>{const x=window.api,s=x.scope.getAccountScope();return (await x.feelingTransaction(s)).moments['hosted-feeling'].value===0&&(await x.feelingTransaction(s)).draft===null;}),'Second device recovers zero without draft');
  ok(dropped,'Accepted note reply was lost');
  const inventory=await (await rpc('circle_reflect_sync',{request:null},a)).json();ok(!JSON.stringify(inventory).includes('PRIVATE-DRAFT-EXCLUDED'),'Draft never uploaded');
  ok((await (await rpc('circle_reflect_sync',{request:null},b)).json()).length===0,'Other account isolated');
  const base=inventory.find(h=>h.id==='hosted-gratitude');
  const extra={type:'note',kind:'gratitude',id:base.id,note:{id:'b'.repeat(64),text:'Synthetic other copy',at:'2026-12-26T06:01:00.000Z'}};
  const response=await rpc('circle_reflect_sync',{request:extra},a);ok(response.ok,'Competing saved copy');
  const head=await response.json();ok(head.notes.length===2,'Both candidates retained');
  await two.page.evaluate(()=>dispatchEvent(new Event('online')));
  await expect.poll(()=>two.page.evaluate(async()=>{const x=window.api;return (await x.gratitudeTransaction(x.scope.getAccountScope())).cloud?.['hosted-gratitude']?.head.notes.length;}),{timeout:45000}).toBe(2);
  const choice=await two.page.evaluate(async()=>{const x=window.api,s=x.scope.getAccountScope(),state=await x.gratitudeTransaction(s);const request=await x.prepareReflectChoice(state,'hosted-gratitude','b'.repeat(64),new Date().toISOString());await x.gratitudeTransaction(s,state=>x.queueReflectChoice(state,request));return request;});
  await expect.poll(async()=>{const heads=await (await rpc('circle_reflect_sync',{request:null},a)).json();return heads.find(h=>h.id===base.id)?.main;},{timeout:45000}).toBe('b'.repeat(64));
  const retry=await (await rpc('circle_reflect_sync',{request:{...choice,type:'choose'}},a)).json();ok(retry.status==='resolved'&&retry.head.notes.length===2,'Exact choice retry preserves candidates');
  const stale=await (await rpc('circle_reflect_sync',{request:{...choice,type:'choose',requestId:'c'.repeat(64)}},a)).json();ok(stale.status==='changed','Stale choice requires new review');
  const sources=[{kind:'gratitude',id:base.id},{kind:'feeling',id:'hosted-feeling'}];
  const evidence=await (await rpc('circle_reflect_evidence',{sources},a)).json();ok(evidence.find(h=>h.kind==='gratitude').note==='Synthetic other copy','Athena uses main note');
  ok(evidence.every(h=>h.day==='2026-12-25'),'Original Circle day retained');
  ok(!JSON.stringify(evidence).includes('PRIVATE-DRAFT-EXCLUDED')&&!JSON.stringify(evidence).includes('Synthetic thanks'),'Athena excludes drafts/alternates');
  ok((await (await rpc('circle_reflect_evidence',{sources},b)).json()).length===0,'Other account source denial');
  const out=await fetch(url+'/auth/v1/logout?scope=local',{method:'POST',headers:{apikey:key,Authorization:'Bearer '+a},signal:AbortSignal.timeout(20000)});ok(out.ok,'Temporary session revoked');
  ok(!(await rpc('circle_reflect_sync',{request:null},a)).ok,'Revoked token denied');
  return checks;
 }finally{for(const c of contexts)await c.close();if(browser)await browser.close();if(server)await server.close();}
}
