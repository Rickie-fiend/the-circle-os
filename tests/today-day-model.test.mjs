import assert from 'node:assert/strict';
import test from 'node:test';
import { createEmptyState, addTask, updateTask, setRoutineSchedule, completeTask, getDateKey } from '../app/os/circle-os-model.js';
import { dayItems, selectDayNote, shiftDay } from '../app/os/today/day-model.js';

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
