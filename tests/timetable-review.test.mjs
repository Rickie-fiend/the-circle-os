import test from 'node:test';
import assert from 'node:assert/strict';
import { reviewedTimetablePlan } from '../app/os/timetable-sync-store.js';
import {createRoutinePlan,moveRoutineOccurrence,routineOccurrence} from '../app/os/timetable-model.js';
import {editRoutineOccurrence} from '../app/os/timetable-model.js';
import {createEmptyState} from '../app/os/circle-os-model.js';
import {historyRecords} from '../app/os/history/history-model.js';
const plan=()=>createRoutinePlan({id:'p',kind:'task',itemId:'t',at:'2026-12-26T12:00:00Z',version:{from:'2026-12-28',action:'Walk',repeat:'weekly',weekdays:[1,3,5],start:'17:00'},});
test('one acceptance moves revised words and time while preserving original expectation and repeats',()=>{
 const before=plan(),original=structuredClone(before);
 const result=editRoutineOccurrence(before,{day:'2026-12-28',today:'2026-12-28',scope:'date',moveTo:'2026-12-29',changes:{action:'Walk outside',cue:'After tea',identity:'Active',start:'18:00',end:'19:00'}});
 assert.deepEqual(before,original);
 assert.equal(result.exceptions['2026-12-28'].movedTo,'2026-12-29');
 assert.equal(result.versions[0].action,'Walk');
 const next=routineOccurrence(result,'2026-12-29');
 assert.equal(next.action,'Walk outside');assert.equal(next.cue,'After tea');assert.equal(next.identity,'Active');assert.equal(next.start,'18:00');assert.equal(next.end,'19:00');
 assert.equal(routineOccurrence(result,'2026-12-30').action,'Walk');
 assert.throws(()=>editRoutineOccurrence(before,{day:'2026-12-28',today:'2026-12-28',scope:'date',moveTo:'2026-12-30',changes:{action:'Other'}}),/another occurrence/);
});
test('overdue moves preserve past terms and reject a combined backdated edit',()=>{
 const before=plan();
 const moved=editRoutineOccurrence(before,{day:'2026-12-28',today:'2026-12-29',scope:'date',moveTo:'2026-12-29',changes:{action:'Walk',start:'17:00',cue:'',identity:'',end:null}});
 assert.equal(routineOccurrence(moved,'2026-12-29').action,'Walk');
 assert.throws(()=>editRoutineOccurrence(before,{day:'2026-12-28',today:'2026-12-29',scope:'date',moveTo:'2026-12-29',changes:{action:'Rewritten past'}}),/Past plans/);
 assert.throws(()=>editRoutineOccurrence(before,{day:'2026-12-28',today:'2026-12-28',scope:'onward',moveTo:'2026-12-29',changes:{weekdays:[2]}}),/repeat schedule/);
});
test('review applies chosen future terms while preserving accepted history and inputs',()=>{
 const saved=plan(),chosen=structuredClone(saved);chosen.versions[0].action='Read';chosen.exceptions['2026-12-28']={action:'Earlier competing words'};
 const before=structuredClone([saved,chosen]);const result=reviewedTimetablePlan(saved,chosen,'2026-12-29');
 assert.equal(routineOccurrence(result,'2026-12-28').action,'Walk');assert.equal(routineOccurrence(result,'2026-12-30').action,'Read');assert.deepEqual([saved,chosen],before);
 assert.throws(()=>reviewedTimetablePlan(saved,{...chosen,itemId:'other'},'2026-12-29'));
});
test('overdue move keeps original terms, a receipt and one destination without shifting the series',()=>{
 const saved=plan(),moved=moveRoutineOccurrence(saved,{from:'2026-12-28',to:'2026-12-29',today:'2026-12-29'});
 assert.equal(moved.versions[0].action,'Walk');assert.equal(moved.exceptions['2026-12-28'].movedTo,'2026-12-29');assert.equal(routineOccurrence(moved,'2026-12-29').movedFrom,'2026-12-28');assert.equal(routineOccurrence(moved,'2026-12-30').action,'Walk');
 assert.throws(()=>moveRoutineOccurrence(saved,{from:'2026-12-28',to:'2026-12-30',today:'2026-12-29'}));
});
test('review never revives an earlier one-time occurrence or queues expired terms',()=>{
 const saved=plan();saved.versions[0].repeat='once';saved.versions[0].weekdays=[];
 const selected=structuredClone(saved);selected.versions[0].action='Older proposed action';
 const result=reviewedTimetablePlan(saved,selected,'2026-12-29');
 assert.equal(routineOccurrence(result,'2026-12-29'),null);assert.equal(routineOccurrence(result,'2026-12-28').action,'Walk');
 selected.versions[0].until='2026-12-28';assert.throws(()=>reviewedTimetablePlan(saved,selected,'2026-12-29'),/ends before today/);
});
test('History reads archived timetable completion snapshots once without creating evidence',()=>{
 const state=createEmptyState();state.tasks.items.t={id:'t',text:'Renamed',status:'archived'};state.tasks.completions={};state.tasks.completions['2026-12-28:t']={taskId:'t',dateKey:'2026-12-28',completed:true,completedAt:'2026-12-28T10:01:00Z',text:'Walk',planned:{planId:'p',day:'2026-12-28',action:'Walk',start:'17:00',end:'18:00',cue:'Outside'}};
 const before=structuredClone(state),rows=historyRecords(state).filter(r=>r.id==='task:t:2026-12-28');assert.equal(rows.length,1);assert.equal(rows[0].title,'Walk');assert.match(rows[0].body,/17:00–18:00/);assert.deepEqual(state,before);
});
