import { habitHistoryRecord, habitCompletionId, routineHabitVisible } from '../circle-os-model.js';
import { goalStepForTask, taskIsUnderDoneGoal } from '../goal-model.js';
import { scheduleActive } from '../routine-schedule.js';

export function shiftDay(day, offset) {
  const date = new Date(`${day}T12:00:00Z`);
  date.setUTCDate(date.getUTCDate() + offset);
  return date.toISOString().slice(0, 10);
}

export function dayItems(state, day, today) {
  const record = habitHistoryRecord(state, day);
  const checkedTasks = new Map(record.tasks.map(task => [task.id, task]));
  const recordedHabits = new Map(record.habits.map(habit => [habit.id, habit]));
  const habits = Object.values(state.habits.definitions).flatMap(habit => {
    const checked = Boolean(state.habits.completions[habitCompletionId(habit.id, day)]?.completed);
    if (!habit.text.trim() || (!recordedHabits.has(habit.id) && (habit.status !== 'active' || !routineHabitVisible(state, habit, day) || (day < today && (!habit.schedule || habit.createdAt.slice(0, 10) > day))))) return [];
    const historical = recordedHabits.get(habit.id);
    return [{ id: habit.id, kind: 'habit', text: historical?.parts?.action || historical?.text || habit.action || habit.text, cue: historical?.parts?.cue ?? habit.cue ?? '', checked, overdue: false }];
  });
  const tasks = Object.values(state.tasks.items).flatMap(task => {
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
    if (!habits.some(item => item.id === historical.id)) habits.push({ id: historical.id, kind: 'habit', text: historical.parts?.action || historical.text, cue: historical.parts?.cue || '', checked: true, overdue: false });
  }
  return [...habits, ...tasks];
}

export function selectDayNote(history, day, pinnedId) {
  const notes = history.filter(entry => entry.kind === 'note' && entry.status === 'active' && (entry.content.title.trim() || entry.content.body.trim()))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt) || a.id.localeCompare(b.id));
  return notes.find(entry => entry.id === pinnedId) || notes.find(entry => entry.attribution.day === day) || notes[0];
}
