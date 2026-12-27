import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createServer} from 'vite';
import {chromium} from '@playwright/test';
import {sharedTaskDatabase} from './helpers/shared-task-sync.mjs';
import {A,asAccount} from './helpers/writing-cloud.mjs';
test('shared occurrence actions persist check and Undo through reload and reject failed saves',async()=>{
 const db=await sharedTaskDatabase({rollback:true});let server,browser;
 try{
 await db.exec(await readFile(new URL('../supabase/migrations/20261226090000_timetable_sync.sql',import.meta.url),'utf8'));
 const script=`
import {activateAccountScope,getAccountScope} from '/app/os/account-scope.js';
import {createEmptyState,addTask,updateTask,getDateKey} from '/app/os/circle-os-model.js';
import {createRoutinePlan} from '/app/os/timetable-model.js';
import {setOccurrenceCompletion} from '/app/os/timetable-completion.js';
import {dayItems} from '/app/os/today/day-model.js';
import {queueSharedTask,readSharedTaskSync,projectSharedTasks,queueOccurrenceCheck,syncSharedTasks} from '/app/os/shared-task-sync-store.ts';
import {queueTimetablePlan,readTimetableSync,timetablePlans,syncTimetablePlans} from '/app/os/timetable-sync-store.js';
const scope=activateAccountScope('${A}'),day=getDateKey();let state;
const request=async(url,init)=>new Response(JSON.stringify(await window.rpc(init.body)),{status:200});
async function load(){state=projectSharedTasks(createEmptyState(),await readSharedTaskSync(scope));state={...state,routinePlans:timetablePlans(await readTimetableSync(scope))};return dayItems(state,day,day);}
async function seed(){let next=updateTask(addTask(createEmptyState(),'walk').state,'walk','Walk');next.tasks.items.walk.sharedTaskRevision=0;await queueSharedTask(scope,next,'walk');await syncSharedTasks(scope,request);
const plan=createRoutinePlan({id:'plan-walk',kind:'task',itemId:'walk',at:new Date().toISOString(),version:{from:day,action:'Scheduled walk',repeat:'weekly',weekdays:[0,1,2,3,4,5,6],start:'17:00',end:null}});await queueTimetablePlan(scope,plan,0);await syncTimetablePlans(scope,request);return load();}
async function set(completed,fail=false){const next=setOccurrenceCompletion(state,state.routinePlans,{kind:'task',itemId:'walk',day},completed,{id:crypto.randomUUID(),at:new Date().toISOString(),timeZone:Intl.DateTimeFormat().resolvedOptions().timeZone,origin:'routine'});if(fail)throw Error('Synthetic local failure');const ledger=await queueOccurrenceCheck(scope,next,'task','walk',day);state={...projectSharedTasks(state,ledger),routinePlans:state.routinePlans};return dayItems(state,day,day);}
window.api={seed,load,set,sync:()=>syncSharedTasks(scope,request)};
`;
 server=await createServer({configFile:false,server:{host:'127.0.0.1',port:0},plugins:[{name:'fixture',configureServer(s){s.middlewares.use('/fixture',(_q,r)=>{r.setHeader('Content-Type','text/html');r.end('<script type="module">'+script+'</script>');});}}]});
 await server.listen();browser=await chromium.launch({headless:true});const page=await browser.newPage();
 await page.exposeFunction('rpc',async body=>{const p=JSON.parse(body);return asAccount(db,A,async tx=>(await tx.query(`select public.${p.timetableInventory?'circle_timetable_sync':'circle_shared_task_sync'}($1,$2) result`,[p.owner,p.operation])).rows[0].result);});
 await page.goto('http://127.0.0.1:'+server.httpServer.address().port+'/fixture');await page.waitForFunction(()=>window.api);
 assert.equal((await page.evaluate(()=>window.api.seed()))[0].checked,false);
 assert.equal((await page.evaluate(()=>window.api.set(true)))[0].checked,true);
 await page.reload();await page.waitForFunction(()=>window.api);
 assert.equal((await page.evaluate(()=>window.api.load()))[0].checked,true);
 assert.equal((await page.evaluate(()=>window.api.set(false)))[0].checked,false);
 await page.evaluate(()=>window.api.sync());
 await page.reload();await page.waitForFunction(()=>window.api);
 assert.equal((await page.evaluate(()=>window.api.load()))[0].checked,false);
 await assert.rejects(page.evaluate(()=>window.api.set(true,true)),/Synthetic local failure/);
 assert.equal((await page.evaluate(()=>window.api.load()))[0].checked,false);
 }finally{await browser?.close();await server?.close();await db.close();}
});
