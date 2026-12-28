import assert from 'node:assert/strict';
import test from 'node:test';
import { createRoutinePlan, changeRoutinePlan, changeTimetableSeries, moveRoutineOccurrence, routineOccurrence, planDayRows, todayTimetable, planMinute, circleClock } from '../app/os/timetable-model.js';
const day = '2026-12-28'; // Monday
function plan(itemId = 'walk', extra = {}) {
  return createRoutinePlan({ id: 'plan-' + itemId, kind: 'habit', itemId, at: '2026-12-26T12:00:00Z',
    version: { from: day, action: 'Walk', repeat: 'weekly', weekdays: [1,3,5], start: '17:00', end: null, ...extra } });
}
test('whole-series edits replace all future overrides while preserving earlier terms and moves', () => {
  let p=plan('series',{from:'2026-12-21',weekdays:[0,1,2,3,4,5,6]});
  p=changeRoutinePlan(p,{day:'2026-12-27',today:'2026-12-21',scope:'date',changes:{action:'Earlier words'}});
  p=changeRoutinePlan(p,{day:'2027-01-04',today:day,scope:'onward',changes:{action:'A later version'}});
  p=changeRoutinePlan(p,{day:'2027-01-05',today:day,scope:'date',changes:{start:'19:00'}});
  const original=structuredClone(p);
  const next=changeTimetableSeries(p,{today:day,changes:{action:'New words',start:'18:00',end:null}});
  assert.deepEqual(routineOccurrence(next,'2026-12-27'),routineOccurrence(p,'2026-12-27'));
  for(const date of [day,'2026-12-30','2027-01-04','2027-01-05']){
    assert.equal(routineOccurrence(next,date).action,'New words');assert.equal(routineOccurrence(next,date).start,'18:00');
  }
  assert.deepEqual(p,original);
  const sparse=plan('sparse',{from:'2026-12-21',weekdays:[3]});
  assert.equal(routineOccurrence(sparse,day),null);
  assert.equal(routineOccurrence(changeTimetableSeries(sparse,{today:day,changes:{action:'Wednesday'}}),'2026-12-30').action,'Wednesday');
  const future=plan('future',{from:'2027-01-04'});
  assert.equal(changeTimetableSeries(future,{today:day,changes:{action:'Future'}}).versions[0].from,'2027-01-04');
  const moved=moveRoutineOccurrence(sparse,{from:'2026-12-30',to:'2026-12-31',today:day});
  const movedEdit=changeTimetableSeries(moved,{today:day,changes:{action:'Revised moved task',start:'20:00'}});
  assert.equal(routineOccurrence(movedEdit,'2026-12-30'),null);
  assert.equal(routineOccurrence(movedEdit,'2026-12-31').movedFrom,'2026-12-30');
  assert.equal(routineOccurrence(movedEdit,'2026-12-31').action,'Revised moved task');
});

test('weekday plans include an inclusive last date and reject invalid input', () => {
  const p = plan('walk', { until: '2027-01-01' });
  assert.ok(routineOccurrence(p, day));
  assert.equal(routineOccurrence(p, '2026-12-29'), null);
  assert.ok(routineOccurrence(p, '2027-01-01'));
  assert.equal(routineOccurrence(p, '2027-01-04'), null);
  for (const extra of [{ weekdays: [] }, { weekdays: [7] }, { start: '25:00' }, { start: null, end: '18:00' }, { end: '17:00' }, { until: '2026-12-01' }, { from: '2026-02-30' }]) assert.throws(() => plan('bad', extra));
});
test('single-date and onward changes preserve the original history without mutating input', () => {
  const p = plan(); const before = structuredClone(p);
  assert.equal(changeRoutinePlan(p,{day,today:day,scope:'date',changes:{action:'Walk',start:'17:00',end:null,cue:'',identity:''}}),p,'unchanged saves create no plan revision');
  const one = changeRoutinePlan(p, { day, today: day, scope: 'date', changes: { start: '18:00', action: 'Long walk' } });
  assert.equal(routineOccurrence(one, day).start, '18:00');
  assert.equal(routineOccurrence(one, '2026-12-30').start, '17:00');
  const future = changeRoutinePlan(one, { day: '2026-12-30', today: day, scope: 'onward', changes: { start: '19:00', weekdays: [1,3] } });
  assert.equal(routineOccurrence(future, day).action, 'Long walk');
  assert.equal(routineOccurrence(future, '2026-12-30').start, '19:00');
  assert.equal(routineOccurrence(future, '2027-01-01'), null);
  assert.deepEqual(p, before);
  assert.throws(() => changeRoutinePlan(p, { day, today: '2026-12-29', scope: 'date', changes: { action: 'Changed' } }));
});
test('time selects current items independently of checks and allows overlap', () => {
  const plans = [plan('walk', { end: '18:00' }), plan('call', { start: '17:30', end: '18:30' }), plan('meal', { start: '19:00' }), plan('read', { start: null }), plan('late', { start: '20:00' }), plan('last', { start: '21:00' })];
  const id = `habit:walk:${day}`;
  const rows = planDayRows(plans, day, { [id]: { completed: true, completedAt: '2026-12-28T10:05:00Z' } });
  const view = todayTimetable(rows, planMinute('17:30'));
  assert.deepEqual(view.now.map(row => row.itemId), ['walk', 'call']);
  assert.equal(view.now[0].checked, true);
  assert.equal(view.next.length, 2); assert.equal(view.later.length, 1);
  assert.equal(view.anytime[0].itemId, 'read');
  const after = todayTimetable(rows, planMinute('18:00'));
  assert.deepEqual(after.now.map(row => row.itemId), ['call']);
  assert.equal(after.done[0].itemId, 'walk');
});
test('start-only slots end at next distinct start or Circle-day boundary', () => {
  const rows = planDayRows([plan(), plan('dinner', { start: '18:00' })], day);
  assert.equal(todayTimetable(rows, planMinute('18:00')).now[0].itemId, 'dinner');
  assert.equal(todayTimetable(rows, 1439).now[0].itemId, 'dinner');
  assert.equal(todayTimetable(rows, 0).now.length, 0);
});
test('overnight slots stay attributed to their original day across 06:00', () => {
  const previous = planDayRows([plan('sleep', { start: '23:00', end: '07:00' })], day);
  assert.equal(todayTimetable([], planMinute('06:30'), previous).now[0].day, day);
  assert.equal(todayTimetable([], planMinute('07:00'), previous).now.length, 0);
  assert.equal(circleClock(new Date(2026, 11, 29, 5, 59)).day, day);
  assert.equal(circleClock(new Date(2026, 11, 29, 6)).day, '2026-12-29');
});
test('manual moves preserve a receipt on the original date and one linked destination', () => {
  const p = plan('once', { repeat: 'once' });
  assert.equal(routineOccurrence(p, '2026-12-29'), null);
  const moved = moveRoutineOccurrence(p, { from: day, to: '2026-12-29', today: '2026-12-29' });
  assert.equal(routineOccurrence(moved, day), null);
  assert.equal(moved.exceptions[day].movedTo, '2026-12-29');
  assert.equal(routineOccurrence(moved, '2026-12-29').itemId, p.itemId);
  assert.equal(routineOccurrence(moved, '2026-12-29').movedFrom, day);
  const edited = changeRoutinePlan(moved, { day: '2026-12-29', today: '2026-12-29', scope: 'date', changes: { action: 'Walk later' } });
  assert.equal(routineOccurrence(edited, '2026-12-29').action, 'Walk later');
  const again = moveRoutineOccurrence(edited, { from: '2026-12-29', to: '2026-12-30', today: '2026-12-29' });
  assert.equal(routineOccurrence(again, '2026-12-29'), null);
  assert.equal(routineOccurrence(again, '2026-12-30').action, 'Walk later');
});
test('unopened days can be read without creating completion evidence; undo remains explicit', () => {
  const plans = [plan()]; const before = structuredClone(plans);
  const rows = planDayRows(plans, '2026-12-30');
  assert.equal(rows[0].checked, false); assert.equal(rows[0].checkedAt, null);
  assert.equal(planDayRows(plans, day, { [`habit:walk:${day}`]: { completed: false, completedAt: null } })[0].checked, false);
  assert.deepEqual(plans, before);
});
