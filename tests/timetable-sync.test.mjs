import assert from 'node:assert/strict';
import test from 'node:test';
import { readFile } from 'node:fs/promises';
import { A, B, asAccount } from './helpers/writing-cloud.mjs';
import { sharedTaskDatabase, exchangeSharedTask } from './helpers/shared-task-sync.mjs';
import { createRoutinePlan } from '../app/os/timetable-model.js';
export async function fixture() {
 const db=await sharedTaskDatabase({rollback:true});
 await db.exec(await readFile(new URL('../supabase/migrations/20261226090000_timetable_sync.sql',import.meta.url),'utf8'));
 return db;
}
export const plan = ()=>createRoutinePlan({id:'plan-test',kind:'task',itemId:'task-test',at:'2026-12-26T10:00:00Z',version:{from:'2026-12-28',action:'Walk',repeat:'weekly',weekdays:[1,3,5],start:'17:00',end:null}});
export const creation = ()=>({id:crypto.randomUUID(),baseRevision:0,record:{task:{id:'task-test',text:'Walk',status:'open',completedAt:null}}});
export const exchange = (db,account,operation=null,owner=account,role='authenticated')=>asAccount(db,account,async tx=>(await tx.query('select public.circle_timetable_sync($1,$2) result',[owner,operation])).rows[0].result,role);
test('timetable SQL saves item and plan atomically, retries exactly and isolates owners',async()=>{
 const db=await fixture();
 try {
  assert.deepEqual(await exchange(db,A),[]);
  const op={id:crypto.randomUUID(),baseRevision:0,record:{routinePlan:plan(),creation:creation()}};
  const bad=structuredClone(op);bad.record.routinePlan.itemId='missing';
  await assert.rejects(exchange(db,A,bad),/match/);
  assert.deepEqual(await exchangeSharedTask(db,A),[],'failed plan rolls back item creation');
  const receipt={status:'accepted',operationId:op.id,revision:1};
  assert.deepEqual(await exchange(db,A,op),receipt);assert.deepEqual(await exchange(db,A,op),receipt);
  assert.equal((await exchangeSharedTask(db,A))[0].record.task.id,'task-test');
  const changed=structuredClone(op);changed.record.routinePlan.versions[0].action='Different';
  await assert.rejects(exchange(db,A,changed),/reused/);
  assert.deepEqual(await exchange(db,B),[]);
  await assert.rejects(exchange(db,B,op,A),/owner/);
  await assert.rejects(exchange(db,null,op,A,'anon'),/permission denied/);
  await assert.rejects(asAccount(db,A,tx=>tx.query('select * from circle_private.timetable_heads')),/permission denied/);
  await assert.rejects(asAccount(db,A,tx=>tx.query('select public.circle_timetable_sync($1,null)',[A]),'authenticated',null),/session|Sign|account/i);
  const next={id:crypto.randomUUID(),baseRevision:1,record:{routinePlan:plan()}};
  next.record.routinePlan.versions.push({...next.record.routinePlan.versions[0],from:'2027-01-01',start:'18:00'});
  assert.equal((await exchange(db,A,next)).revision,2);
  assert.equal((await exchange(db,A,{...next,id:crypto.randomUUID()})).status,'conflict');
  assert.equal((await db.query('select count(*)::int n from circle_private.timetable_versions')).rows[0].n,2);
  const invalid={id:crypto.randomUUID(),baseRevision:2,record:{routinePlan:structuredClone(next.record.routinePlan)}};
  invalid.record.routinePlan.versions[0].weekdays=[1,1];
  await assert.rejects(exchange(db,A,invalid),/weekdays/);
  invalid.record.routinePlan.versions[0].weekdays=[1,3,5];
  invalid.record.routinePlan.versions[0].action={invalid:true};
  await assert.rejects(exchange(db,A,invalid),/schedule/);
  const source={action:'Read',cue:'After tea',status:'active'};
  await db.query('insert into circle_private.imprint_setup(owner_id,revision,draft,habit,completed) values($1,1,$2,$3,true)',[A,{},source]);
  const habitPlan={...plan(),id:'plan-setup',kind:'habit',itemId:'imprint-setup-habit-v1'};
  await exchange(db,A,{id:crypto.randomUUID(),baseRevision:0,record:{routinePlan:habitPlan}});
  assert.deepEqual((await db.query('select habit from circle_private.imprint_setup where owner_id=$1',[A])).rows[0].habit,source);
  await assert.rejects(exchange(db,B,{id:crypto.randomUUID(),baseRevision:0,record:{routinePlan:habitPlan}}),/missing/);
  const historical={...plan(),id:'past-plan',itemId:'past-task'};
  historical.versions[0].from='2000-01-03';
  const child=creation();child.record.task.id='past-task';
  await exchange(db,A,{id:crypto.randomUUID(),baseRevision:0,record:{routinePlan:historical,creation:child}});
  const rewritten=structuredClone(historical);rewritten.versions[0].action='Rewritten';
  await assert.rejects(exchange(db,A,{id:crypto.randomUUID(),baseRevision:1,record:{routinePlan:rewritten}}),/immutable/);
 }finally{await db.close();}
});
