import { habitHistoryRecord, habitCompletionId, routineHabitVisible, protocolDay, protocolTermsForDate, protocolCompletionId, protocolSealId, getDateKey } from '../circle-os-model.js';
import { goalStepForTask, taskIsUnderDoneGoal } from '../goal-model.js';
import { scheduleActive } from '../routine-schedule.js';
import { plannedDayItems } from '../timetable-completion.js';
import { circleClock, timetableWindow } from '../timetable-model.js';

export function shiftDay(day, offset) {
  const date = new Date(`${day}T12:00:00Z`);
  date.setUTCDate(date.getUTCDate() + offset);
  return date.toISOString().slice(0, 10);
}

// A read-only projection: browsing another day never changes the active phase.
export function dayProtocol(state, day, today) {
  const runs = Object.values(state.protocol?.runs || {}).filter(run => {
    if (!['active','completed','ended'].includes(run.status) || run.archivedAt || !run.startDateKey || !Number.isInteger(run.days) || run.days < 1) return false;
    if (run.status === 'ended' && day >= today) return false;
    const index = protocolDay(run, day);
    if (index < 1 || index > run.days) return false;
    if (run.status !== 'active') {
      const ended = new Date(run.endedAt);
      if (run.endedAt && Number.isFinite(ended.getTime())) return day <= getDateKey(ended);
      return Boolean(state.protocol.seals?.[protocolSealId(run.id,day)] || Object.values(state.protocol.completions || {}).some(c => c.runId === run.id && c.dateKey === day));
    }
    return true;
  }).sort((a,b) => b.startDateKey.localeCompare(a.startDateKey) || String(b.createdAt).localeCompare(String(a.createdAt)) || b.id.localeCompare(a.id));
  const run = runs[0];
  if (!run) return null;
  const terms = protocolTermsForDate(state,run,day).filter(item => item.text.trim()).map(item => ({...item,
    completed:Boolean(state.protocol.completions?.[protocolCompletionId(item.id,day)]?.completed)}));
  const sealed = Boolean(state.protocol.seals?.[protocolSealId(run.id,day)]?.sealed);
  return {run,day:protocolDay(run,day),sealed,terms,
    editable: day === today && run.status === 'active' && !sealed,
    missingWording: day < today && terms.some(item => item.wordingSource === 'current')};
}

export function dayItems(state, day, today) {
  const managed = new Set((state.routinePlans || []).filter(p=>(p.versions.some(v=>v.from<=day)||p.exceptions[day]?.added)).map(p=>`${p.kind}:${p.itemId}`));
  const record = habitHistoryRecord(state, day);
  const checkedTasks = new Map(record.tasks.map(task => [task.id, task]));
  const recordedHabits = new Map(record.habits.map(habit => [habit.id, habit]));
  const habits = Object.values(state.habits.definitions).flatMap(habit => {
    if(managed.has(`habit:${habit.id}`))return [];
    const checked = Boolean(state.habits.completions[habitCompletionId(habit.id, day)]?.completed);
    if (!habit.text.trim() || (!recordedHabits.has(habit.id) && (habit.status !== 'active' || !routineHabitVisible(state, habit, day) || (day < today && (!habit.schedule || habit.createdAt.slice(0, 10) > day))))) return [];
    const historical = recordedHabits.get(habit.id);
    return [{ id: habit.id, kind: 'habit', text: historical?.parts?.action || historical?.text || habit.action || habit.text, cue: historical?.parts?.cue ?? habit.cue ?? '', checked, overdue: false }];
  });
  const tasks = Object.values(state.tasks.items).flatMap(task => {
    if(managed.has(`task:${task.id}`))return [];
    const recorded = checkedTasks.get(task.id);
    const step = goalStepForTask(state, task.id);
    const planned = step?.dateKey || task.schedule?.start;
    const once = !task.schedule || task.schedule.mode === 'once';
    const overdue = once && planned && planned < day;
    const due = once ? (planned === day || (!planned && day === today) || (day === today && overdue)) : scheduleActive(task.schedule, day);
    if (!task.text.trim() || (!recorded && (task.status !== 'open' || !due || taskIsUnderDoneGoal(state, task.id)))) return [];
    return [{ id: task.id, kind: 'task', text: recorded?.text || task.text, cue: task.cue || '', checked: Boolean(recorded), overdue: Boolean(overdue && !recorded), plannedDay: planned, linked: Boolean(step) }];
  });
  for (const historical of record.habits) {
    if (!managed.has(`habit:${historical.id}`) && !habits.some(item => item.id === historical.id)) habits.push({ id: historical.id, kind: 'habit', text: historical.parts?.action || historical.text, cue: historical.parts?.cue || '', checked: true, overdue: false });
  }
  return [...habits, ...tasks, ...plannedDayItems(state,day,today)];
}

// Routine asks about timed tasks only while their dated window is active.
// Timetable and History continue to use the unfiltered day projection.
export function routineDayItems(state, day, today, now) {
  const items = dayItems(state, day, today);
  const timedTask = item => item.kind === 'task' && Boolean(item.plannedStart);
  const clock = circleClock(now);
  if (day !== clock.day) return items.filter(item => !timedTask(item));
  const current = items.filter(timedTask);
  const previous = plannedDayItems(state, shiftDay(day, -1), today).filter(timedTask);
  const slot = item => ({ start: item.plannedStart, end: item.plannedEnd ?? null });
  function active(item, rows, offset = 0) {
    const window = timetableWindow(slot(item), rows.map(slot));
    const minute = clock.minute + offset;
    return window && window.start <= minute && minute < window.end;
  }
  return [...items.filter(item => !timedTask(item) || active(item, current)),
    ...previous.filter(item => active(item, previous, 1440))];
}

export function selectDayNote(history, day, pinnedId) {
  const notes = history.filter(entry => entry.kind === 'note' && entry.status === 'active' && (entry.content.title.trim() || entry.content.body.trim()))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt) || a.id.localeCompare(b.id));
  return notes.find(entry => entry.id === pinnedId) || notes.find(entry => entry.attribution.day === day) || notes[0];
}
