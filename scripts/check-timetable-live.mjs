import assert from 'node:assert/strict';
import {randomUUID,randomBytes} from 'node:crypto';
import {mkdir,writeFile,readFile} from 'node:fs/promises';
import {createServer} from 'vite';
import {chromium,expect} from '@playwright/test';
import {createRoutinePlan} from '../app/os/timetable-model.js';
import {createEmptyState,addTask,updateTask} from '../app/os/circle-os-model.js';

assert.ok(process.argv.includes('--write'),'Hosted synthetic writes require --write.');
const url=process.env.NEXT_PUBLIC_SUPABASE_URL,key=process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,secret=process.env.SUPABASE_SECRET_KEY;
assert.equal(url,'https://gcqmblrkpfvjnewzdycj.supabase.co','Only CircleOS Server is allowed');
assert.ok(key&&secret,'Hosted test credentials are required');
const app=process.argv.includes('--app')?'https://the-circle-os-ashen.vercel.app':null;
const testZone='Asia/Bangkok';
const report={target:'CircleOS Server',app,accounts:[],checks:[],passed:false,cleanup:false};
const accounts=[];let browser,server;const contexts=[];
await mkdir('outputs',{recursive:true});
const reportPath='outputs/timetable-hosted-result.json';
const save=()=>writeFile(reportPath,JSON.stringify(report,null,2));
function ok(value,name){assert.ok(value,name);report.checks.push(name);}
async function admin(path,body,method='POST'){
  const response=await fetch(url+path,{method,headers:{apikey:secret,Authorization:'Bearer '+secret,'Content-Type':'application/json'},...(body?{body:JSON.stringify(body)}:{}),signal:AbortSignal.timeout(20000)});
  assert.ok(response.ok,`Synthetic account administration HTTP ${response.status}`);return response;
}
async function remove(account){
  assert.match(account.email,/^timetable-[a-f0-9-]+@example\.com$/);
  const before=await fetch(url+'/auth/v1/admin/users/'+account.id,{headers:{apikey:secret,Authorization:'Bearer '+secret},signal:AbortSignal.timeout(15000)});
  if(before.status===404)return;
  assert.ok(before.ok,'Read temporary account before cleanup');
  assert.equal((await before.json()).email,account.email,'Cleanup only the exact temporary account');
  await admin('/auth/v1/admin/users/'+account.id,undefined,'DELETE');
  const after=await fetch(url+'/auth/v1/admin/users/'+account.id,{headers:{apikey:secret,Authorization:'Bearer '+secret},signal:AbortSignal.timeout(15000)});
  assert.equal(after.status,404,'Temporary account removed');
}
if(process.argv.includes('--cleanup-only')){
  const previous=JSON.parse(await readFile(reportPath,'utf8'));assert.equal(previous.target,report.target);
  await Promise.all(previous.accounts.map(remove));previous.cleanup=true;await writeFile(reportPath,JSON.stringify(previous,null,2));console.log('Recorded temporary Timetable accounts removed.');process.exit(0);
}
async function rpc(name,body,account){
  return fetch(url+'/rest/v1/rpc/'+name,{method:'POST',headers:{apikey:key,Authorization:'Bearer '+(account?.session.access_token||key),'Content-Type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(25000)});
}
async function exchange(account,operation=null,owner=account.id){
  return app?fetch(app+'/os/shared-task-sync',{method:'POST',headers:{Authorization:'Bearer '+account.session.access_token,'Content-Type':'application/json'},body:JSON.stringify({owner,timetableInventory:true,operation}),signal:AbortSignal.timeout(30000)}):rpc('circle_timetable_sync',{owner,operation},account);
}
async function accepted(response,name){assert.ok(response.ok,`${name}: HTTP ${response.status}`);return response.json();}
function makePlan(action){
  const now=new Date(),parts=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:testZone,year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date(now.getTime()-6*3600000)).map(p=>[p.type,p.value]));
  const day=parts.year+'-'+parts.month+'-'+parts.day,id='synthetic-'+randomUUID();
  const plan=createRoutinePlan({id:'plan-'+id,kind:'task',itemId:id,at:now.toISOString(),version:{from:day,action,repeat:'once',weekdays:[],start:'21:50',end:null}});
  const source=updateTask(addTask(createEmptyState(),id).state,id,action).tasks.items[id];
  source.schedule={mode:'once',start:day,end:null,days:null};
  const creation={id:randomUUID(),baseRevision:0,record:{task:source}};
  return {plan,creation,operation:{id:randomUUID(),baseRevision:0,timeZone:testZone,record:{routinePlan:plan,creation}}};
}
try{
  for(let i=0;i<2;i++){
    const account={email:'timetable-'+randomUUID()+'@example.com',password:randomBytes(32).toString('hex')};
    account.id=(await (await admin('/auth/v1/admin/users',{email:account.email,password:account.password,email_confirm:true,user_metadata:{alias:'Synthetic Timetable check'}})).json()).id;
    accounts.push(account);report.accounts.push({id:account.id,email:account.email});await save();
    const login=await fetch(url+'/auth/v1/token?grant_type=password',{method:'POST',headers:{apikey:key,'Content-Type':'application/json'},body:JSON.stringify({email:account.email,password:account.password}),signal:AbortSignal.timeout(20000)});
    account.session=await accepted(login,'Ordinary confirmed-account sign-in');
  }
  const [a,b]=accounts;
  assert.deepEqual(await accepted(await exchange(a),'Empty inventory'),[]);ok(true,'Empty confirmed account');
  ok(!(await rpc('circle_timetable_sync',{owner:a.id,operation:null})).ok,'Anonymous RPC denied');
  if(app){const out=await fetch(app+'/os/shared-task-sync',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({owner:a.id,timetableInventory:true,operation:null})});ok(!out.ok&&(await out.text())==='','Signed-out deployed endpoint denied');}
  const seed=makePlan('Synthetic hosted appointment');
  const bad=structuredClone(seed.operation);bad.record.routinePlan.itemId='mismatched-source';
  ok(!(await exchange(a,bad)).ok,'Mismatched source creation rejected');
  assert.deepEqual(await accepted(await rpc('circle_shared_task_sync',{owner:a.id,operation:null},a),'Source inventory'),[]);ok(true,'Invalid creation rolls back source');
  const first=await accepted(await exchange(a,seed.operation),'Atomic plan/source creation');assert.equal(first.status,'accepted');assert.equal(first.revision,1);ok(true,'Atomic plan and source accepted');
  assert.deepEqual(await accepted(await exchange(a,seed.operation),'Exact retry'),first);ok(true,'Exact retry deduplicated');
  const changed=structuredClone(seed.operation);changed.record.routinePlan.versions[0].action='Reused words';ok(!(await exchange(a,changed)).ok,'Changed operation ID rejected');
  const next=structuredClone(seed.plan);next.versions[0].start='22:15';next.versions[0].end='23:00';next.versions[0].action='Revised hosted appointment';
  const update={id:randomUUID(),baseRevision:1,timeZone:testZone,record:{routinePlan:next}};
  assert.equal((await accepted(await exchange(a,update),'Revised schedule')).revision,2);ok(true,'Words/start/end revision retained');
  assert.equal((await accepted(await exchange(a,{...update,id:randomUUID()}),'Stale schedule')).status,'conflict');ok(true,'Stale revision returns conflict');
  assert.deepEqual(await accepted(await exchange(b),'Other account inventory'),[]);ok(!(await exchange(b,null,a.id)).ok,'Other account owner denied');

  const harness=`import * as store from '/app/os/timetable-sync-store.js';import * as scope from '/app/os/account-scope.js';scope.enableDevelopmentTestScope();window.api={...store,...scope};`;
  server=await createServer({configFile:false,envDir:false,cacheDir:'outputs/.vite-timetable-hosted',define:{'process.env':JSON.stringify({NODE_ENV:'development'})},server:{host:'127.0.0.1',port:0},plugins:[{name:'hosted-timetable-fixture',configureServer(vite){vite.middlewares.use('/__timetable__',(_req,res)=>{res.setHeader('Content-Type','text/html');res.end('<script type="module">'+harness+'</script>');});}}]});
  await server.listen();browser=await chromium.launch();
  const origin='http://127.0.0.1:'+server.httpServer.address().port;
  let lose=false;
  async function device(){
    const context=await browser.newContext({timezoneId:testZone});contexts.push(context);const page=await context.newPage();
    await page.exposeFunction('hostedExchange',async body=>{const payload=JSON.parse(body),reply=await accepted(await exchange(a,payload.operation),'Browser transport');if(lose){lose=false;throw Error('Synthetic lost response');}return reply;});
    await page.goto(origin+'/__timetable__');await page.waitForFunction(()=>window.api);await page.evaluate(id=>window.api.activateAccountScope(id),a.id);return page;
  }
  const one=await device(),two=await device(),offline=makePlan('Synthetic offline appointment');
  await one.evaluate(async item=>{const x=window.api;await x.queueTimetablePlan(x.getAccountScope(),item.plan,0,item.creation);},offline);
  await one.reload();await one.waitForFunction(()=>window.api);await one.evaluate(id=>window.api.activateAccountScope(id),a.id);
  assert.equal(await one.evaluate(async()=>window.api.timetablePlans(await window.api.readTimetableSync(window.api.getAccountScope()))[0].versions[0].start),'21:50');ok(true,'Offline pending plan survives reload');
  const sync=page=>page.evaluate(()=>window.api.syncTimetablePlans(window.api.getAccountScope(),async(_path,init)=>new Response(JSON.stringify(await window.hostedExchange(init.body)),{status:200})));
  lose=true;await assert.rejects(sync(one),/lost response/);ok(true,'Lost server reply retains pending operation');
  await sync(one);await sync(two);
  assert.equal(await two.evaluate(async id=>window.api.timetablePlans(await window.api.readTimetableSync(window.api.getAccountScope())).filter(p=>p.itemId===id).length,offline.plan.itemId),1);ok(true,'Second browser recovers exactly one saved plan');
  for(const [page,time] of [[one,'22:00'],[two,'23:00']])await page.evaluate(async({id,time})=>{const x=window.api,s=x.getAccountScope(),ledger=await x.readTimetableSync(s),plan=structuredClone(x.timetablePlans(ledger).find(p=>p.itemId===id));plan.versions[0].start=time;await x.queueTimetablePlan(s,plan,ledger['task:'+id].head.revision);},{id:offline.plan.itemId,time});
  await sync(one);await sync(two);
  assert.equal(await two.evaluate(async id=>(await window.api.readTimetableSync(window.api.getAccountScope()))['task:'+id].competing.length,offline.plan.itemId),1);ok(true,'Competing browser words retained');
  await two.evaluate(async id=>{const x=window.api,s=x.getAccountScope(),entry=(await x.readTimetableSync(s))['task:'+id];await x.chooseTimetableCopy(s,'task:'+id,entry,null);},offline.plan.itemId);await sync(two);ok(true,'Explicit saved-copy choice syncs');
  await two.evaluate(id=>window.api.activateAccountScope(id),b.id);assert.equal(await two.evaluate(async()=>window.api.timetablePlans(await window.api.readTimetableSync(window.api.getAccountScope())).length),0);ok(true,'Browser account storage isolated');

  if(app){
    const {generateReliefFixture}=await import('../tests/helpers/imprint-setup-fixture.mjs');const {draft,art}=await generateReliefFixture();
    draft.habit.confirmed={action:'Synthetic setup habit',cue:'After breakfast'};draft.feelingSaved=true;draft.imprintFinished=true;draft.feelingAttribution={at:new Date().toISOString(),day:seed.plan.versions[0].from,timeZone:testZone};
    const setup=await accepted(await rpc('circle_imprint_setup',{owner:a.id,operation:{id:randomUUID(),baseRevision:0,kind:'complete',draft,artwork:art}},a),'Temporary account setup');assert.equal(setup.status,'accepted');
    async function appDevice(){
      const context=await browser.newContext({viewport:{width:390,height:844},timezoneId:testZone,reducedMotion:'reduce'});contexts.push(context);
      await context.addInitScript(({session,storageKey,app})=>{if(location.origin===app)localStorage.setItem(storageKey,JSON.stringify(session));},{session:a.session,storageKey:'circle-os-auth:'+new URL(url).host+':session',app});
      const page=await context.newPage();
      page.on('pageerror',error=>{report.clientErrors??=[];report.clientErrors.push(error.stack||error.message);console.log('Hosted client error: '+(error.stack||error.message));});
      page.on('console',message=>{if(message.type()==='error'&&/TypeError|RangeError|Minified React error|maximum update/i.test(message.text())){report.clientErrors??=[];report.clientErrors.push(message.text());console.log('Hosted render error: '+message.text());}});
      await page.goto(app+'/os/today');await page.locator('.os-timetable-preview').waitFor({timeout:60000});return page;
    }
    const page=await appDevice();ok(true,'Hosted signed-in Today shows Timetable');
    const preview=page.getByRole('region',{name:'Timetable',exact:true});await expect(preview.getByText('Revised hosted appointment',{exact:true})).toBeVisible({timeout:30000});
    await preview.getByRole('button',{name:'Add timed task',exact:true}).click();const editor=page.locator('.os-timetable-editor'),words='Synthetic production UI task '+randomUUID().slice(0,8);
    await editor.getByLabel('Action',{exact:true}).fill(words);await editor.getByRole('group',{name:'Start time',exact:true}).getByRole('listbox',{name:'Hour',exact:true}).press('Enter');
    await editor.getByText('Add end time',{exact:true}).click();await editor.getByRole('group',{name:'End time',exact:true}).getByRole('listbox',{name:'Hour',exact:true}).press('ArrowDown');
    const receipt=page.waitForResponse(response=>{if(!response.url().endsWith('/os/shared-task-sync'))return false;try{return response.request().postDataJSON()?.operation?.record?.routinePlan?.versions?.some(v=>v.action===words);}catch{return false;}},{timeout:45000});
    await editor.getByRole('button',{name:'Add',exact:true}).click();await expect(editor).toHaveCount(0);const sent=await receipt;assert.equal(sent.status(),200);assert.equal((await sent.json()).status,'accepted');ok(true,'Real hosted editor receives cloud acknowledgement');
    const recovered=await appDevice();await expect(recovered.getByRole('region',{name:'Timetable',exact:true}).getByText(words,{exact:true})).toBeVisible({timeout:45000});ok(true,'Fresh hosted browser restores UI-created task');
    const completed=page.waitForResponse(response=>{if(!response.url().endsWith('/os/shared-task-sync'))return false;try{return response.request().postDataJSON()?.operation?.record?.completion?.text===words;}catch{return false;}},{timeout:45000});
    await preview.getByRole('button',{name:'Complete: '+words,exact:true}).click();assert.equal((await completed).status(),200);ok(true,'Hosted completion uploaded');
    await recovered.reload();await expect(recovered.getByRole('button',{name:'Undo: '+words,exact:true})).toBeVisible({timeout:45000});ok(true,'Completion restores on second hosted browser');
    await preview.locator('.os-day-section-title button').click();await expect(page.locator('.os-timetable-page .os-day-rail button')).toHaveCount(7);ok(true,'Full deployed Timetable opens with seven dates');
    await page.screenshot({path:'outputs/timetable-production-live.png',fullPage:true});
  }
  const logout=await fetch(url+'/auth/v1/logout?scope=local',{method:'POST',headers:{apikey:key,Authorization:'Bearer '+b.session.access_token},signal:AbortSignal.timeout(20000)});ok(logout.ok,'Synthetic session revoked');ok(!(await rpc('circle_timetable_sync',{owner:b.id,operation:null},b)).ok,'Revoked session denied');
  report.passed=true;
}finally{
  for(const context of contexts)await context.close();await browser?.close();await server?.close();
  const cleanup=await Promise.allSettled(accounts.map(remove));report.cleanup=cleanup.every(r=>r.status==='fulfilled');await save();
  console.log(JSON.stringify({passed:report.passed,checks:report.checks.length,temporaryAccountsRemoved:report.cleanup?accounts.length:0,cleanup:report.cleanup}));
  assert.ok(report.cleanup,'Temporary account cleanup incomplete; use --cleanup-only --write');
}
