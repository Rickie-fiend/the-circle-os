import assert from 'node:assert/strict';
import test from 'node:test';
import { createEmptyState, addTask, updateTask, setRoutineSchedule, completeTask, getDateKey } from '../app/os/circle-os-model.js';
import { dayItems, dayProtocol, selectDayNote, shiftDay } from '../app/os/today/day-model.js';

test('day note selection respects attribution before newest overall and device pin', () => {
  const note = (id, day, createdAt) => ({ id, kind: 'note', status: 'active', createdAt, attribution: { day }, content: { title: '', body: id } });
  const notes = [note('today', '2026-12-12', '2026-12-12T01:00:00Z'), note('future', '2026-12-15', '2026-12-12T02:00:00Z')];
  assert.equal(selectDayNote(notes, '2026-12-12')?.id, 'today');
  assert.equal(selectDayNote(notes, '2026-12-13')?.id, 'future');
  assert.equal(selectDayNote(notes, '2026-12-12', 'future')?.id, 'future');
  assert.equal(selectDayNote([...notes, { ...notes[1], id: 'trashed', status: 'trashed' }], '2026-12-12', 'trashed')?.id, 'today');
  assert.equal(selectDayNote([], '2026-12-12'), undefined);
  assert.deepEqual(notes.map(item => item.id), ['today', 'future']);
});

test('day tasks honor planned day, current-day overdue and dated completion', () => {
  const today = getDateKey();
  const tomorrow = shiftDay(today, 1);
  let state = updateTask(addTask(createEmptyState(), 'task').state, 'task', 'Read');
  state = setRoutineSchedule(state, 'task', 'task', 'once', 1, tomorrow);
  assert.equal(dayItems(state, today, today).length, 0);
  assert.equal(dayItems(state, tomorrow, today)[0].text, 'Read');
  const done = completeTask(state, 'task', tomorrow);
  assert.equal(dayItems(done, tomorrow, tomorrow)[0].checked, true);
  assert.equal(dayItems(done, today, today).length, 0);
  assert.equal(dayItems(state, shiftDay(tomorrow, 1), shiftDay(tomorrow, 1))[0].overdue, true);
});

test('date movement crosses month, year and leap-day boundaries', () => {
  assert.equal(shiftDay('2026-12-31', 1), '2027-01-01');
  assert.equal(shiftDay('2028-03-01', -1), '2028-02-29');
});

function protocolFixture() {
  const state=createEmptyState();
  const terms=[{id:'required',text:'Read a page',kind:'non-negotiable'},{id:'extra',text:'Walk',kind:'negotiable'}];
  state.protocol.runs.phase={id:'phase',status:'active',name:'Quiet evenings',days:7,startDateKey:'2026-12-18',createdAt:'2026-12-18T06:00:00+07:00',items:{}};
  state.protocol.termVersions.initial={id:'initial',runId:'phase',effectiveDateKey:'2026-12-18',source:'snapshot',terms,order:1};
  return state;
}

test('day Protocol uses dated terms, actual phase window and never writes while browsing',()=>{
  const state=protocolFixture();
  state.protocol.termVersions.changed={id:'changed',runId:'phase',effectiveDateKey:'2026-12-20',source:'snapshot',order:2,terms:[{id:'required',text:'Read two pages',kind:'non-negotiable'}]};
  state.protocol.completions['2026-12-18:required']={runId:'phase',itemId:'required',dateKey:'2026-12-18',completed:true};
  const before=structuredClone(state);
  assert.equal(dayProtocol(state,'2026-12-17','2026-12-20'),null);
  assert.equal(dayProtocol(state,'2026-12-25','2026-12-20'),null);
  const past=dayProtocol(state,'2026-12-18','2026-12-20');
  assert.equal(past.terms[0].text,'Read a page');assert.equal(past.terms[0].completed,true);assert.equal(past.editable,false);
  assert.equal(dayProtocol(state,'2026-12-20','2026-12-20').terms[0].text,'Read two pages');
  assert.equal(dayProtocol(state,'2026-12-20','2026-12-20').editable,true);
  assert.equal(dayProtocol(state,'2026-12-21','2026-12-20').editable,false);
  assert.deepEqual(state,before);
});

test('day Protocol retains ended phases, excludes dates after early endings and respects 06:00',()=>{
  const state=protocolFixture();state.protocol.runs.phase.status='ended';
  state.protocol.runs.phase.endedAt='2026-12-20T05:59:00+07:00';
  assert.equal(dayProtocol(state,'2026-12-19','2026-12-20').editable,false);
  assert.equal(dayProtocol(state,'2026-12-20','2026-12-20'),null);
  state.protocol.runs.phase.status='completed';state.protocol.runs.phase.endedAt='2026-12-24T22:00:00+07:00';
  assert.equal(dayProtocol(state,'2026-12-24','2026-12-24').day,7);
  assert.equal(dayProtocol(state,'2026-12-24','2026-12-24').editable,false);
});

test('manually ended Protocol is absent today but stays available on past dates',()=>{
  const state=protocolFixture();state.protocol.runs.phase.status='ended';state.protocol.runs.phase.endedAt='2026-12-20T14:00:00+07:00';
  const before=structuredClone(state);
  assert.equal(dayProtocol(state,'2026-12-20','2026-12-20'),null);
  assert.equal(dayProtocol(state,'2026-12-21','2026-12-20'),null);
  assert.equal(dayProtocol(state,'2026-12-19','2026-12-20').run.id,'phase');
  assert.equal(dayProtocol(state,'2026-12-20','2026-12-21').run.id,'phase');
  assert.deepEqual(state,before);
});

test('day Protocol sealed day is read only; draft, archived and unknown-window runs are absent',()=>{
  const state=protocolFixture();state.protocol.seals['phase:2026-12-20']={sealed:true};
  assert.equal(dayProtocol(state,'2026-12-20','2026-12-20').sealed,true);
  assert.equal(dayProtocol(state,'2026-12-20','2026-12-20').editable,false);
  for(const status of ['draft','active']){
    state.protocol.runs.phase.status=status;state.protocol.runs.phase.archivedAt=status==='active'?'2026-12-20':null;
    assert.equal(dayProtocol(state,'2026-12-20','2026-12-20'),null);
  }
  state.protocol.runs.phase.archivedAt=null;delete state.protocol.runs.phase.days;
  assert.equal(dayProtocol(state,'2026-12-20','2026-12-20'),null);
});

test('day Protocol does not stretch ended records with unknown ending dates',()=>{
  const state=protocolFixture();state.protocol.runs.phase.status='ended';
  assert.equal(dayProtocol(state,'2026-12-20','2026-12-20'),null);
  state.protocol.seals['phase:2026-12-19']={sealed:true};
  assert.equal(dayProtocol(state,'2026-12-19','2026-12-20').sealed,true);
});

test('day Protocol labels legacy wording and omits genuinely empty groups',()=>{
  const state=protocolFixture();delete state.protocol.termVersions.initial;
  state.protocol.runs.phase.items.required={id:'required',text:'Current words',kind:'non-negotiable',status:'active',createdAt:'2026-12-18'};
  const past=dayProtocol(state,'2026-12-19','2026-12-20');assert.equal(past.missingWording,true);assert.equal(past.terms.length,1);
  state.protocol.completions['2026-12-19:required']={runId:'phase',itemId:'required',dateKey:'2026-12-19',text:'Saved earlier words',kind:'non-negotiable',completed:true};
  const saved=dayProtocol(state,'2026-12-19','2026-12-20');assert.equal(saved.missingWording,false);assert.equal(saved.terms[0].text,'Saved earlier words');
});
