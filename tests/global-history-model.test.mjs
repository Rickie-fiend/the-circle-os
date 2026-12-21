import test from 'node:test';
import assert from 'node:assert/strict';
import {filterHistory,historyRecords,validHistoryDay} from '../app/os/history/history-model.js';
import {createEmptyState} from '../app/os/circle-os-model.js';
test('History filters combine inclusive days, type and words without changing records',()=>{
 const rows=[{id:'a',type:'Notes',day:'2026-12-19',at:'a',title:'A walk',body:''},{id:'b',type:'Log',day:'2026-12-20',at:'b',title:'A walk',body:''},{id:'c',type:'Notes',day:'',at:'c',title:'A walk',body:''}];const before=structuredClone(rows);
 assert.deepEqual(filterHistory(rows,{type:'Notes',query:'WALK',sort:'date',start:'2026-12-19',end:'2026-12-20'}).days.map(d=>d.day),['2026-12-19']);
 assert.deepEqual(filterHistory(rows).days.map(d=>d.day),['2026-12-20','2026-12-19','']);assert.deepEqual(rows,before);
 assert.ok(filterHistory(rows,{sort:'date',start:'2026-12-20',end:'2026-12-19'}).error);assert.equal(validHistoryDay('2026-02-30'),false);
});
test('History projection reads saved writing attribution and never creates evidence',()=>{
 const state=createEmptyState(),before=structuredClone(state);const rows=historyRecords(state,[{id:'note',kind:'note',content:{title:'Past note',body:'Words'},attribution:{day:'2026-12-18'},startedAt:'2026-12-19T01:00:00Z',updatedAt:'2026-12-20T12:00:00Z'}]);
 assert.equal(rows.find(r=>r.writingId==='note').day,'2026-12-18');assert.deepEqual(state,before);
});
test('Routine snapshots survive renames and a linked Week completion appears once',()=>{
 const state=createEmptyState();
 state.habits.definitions.h={id:'h',text:'Renamed habit',status:'archived'};
 state.habits.completions.c={id:'c',habitId:'h',dateKey:'2026-12-18',completed:true,snapshot:{text:'Original habit',action:'Original habit'}};
 state.tasks.items.t={id:'t',text:'Renamed task',status:'completed',completedAt:'2026-12-18T12:00:00Z',completionSnapshot:{text:'Original task',dateKey:'2026-12-18'}};
 state.goals.items.g={id:'g',scope:'week',dateKey:'2026-12-14',text:'A goal',status:'done',completedAt:'2026-12-18T12:00:00Z'};
 state.goals.steps.s={id:'s',goalId:'g',taskId:'t',dateKey:'2026-12-18'};
 const before=structuredClone(state),rows=historyRecords(state);
 assert.equal(rows.filter(r=>r.title==='Original task').length,1);assert.ok(rows.some(r=>r.title==='Original habit'));assert.ok(rows.some(r=>r.legacyGoal));assert.deepEqual(state,before);
});
test('Missing original habit wording is labelled instead of presented as past wording',()=>{
 const state=createEmptyState();state.habits.definitions.h={id:'h',text:'Current name',action:'Current action',cue:'Current cue',identity:'Current identity',status:'active'};
 state.habits.completions.c={id:'c',habitId:'h',dateKey:'2026-12-18',completed:true};
 const row=historyRecords(state).find(r=>r.type==='Routine');assert.equal(row.title,'Habit completion');assert.match(row.body,/Past wording not recorded/);assert.ok(!row.body.includes('Current cue'));assert.ok(!row.body.includes('Current identity'));
});
test('A named Log day remains available without activity blocks',()=>{
 const state=createEmptyState();state.days['2020-01-01']={date:'2020-01-01',title:'A day worth remembering',timeBlocks:[]};
 const rows=historyRecords(state);assert.ok(rows.some(r=>r.type==='Log'&&r.title==='A day worth remembering'&&r.day==='2020-01-01'));
});
