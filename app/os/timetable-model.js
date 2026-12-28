// Personal plans reference existing Routine records. Reading a plan never writes evidence.
import { getDateKey } from './circle-os-model.js';

const dayPattern = /^\d{4}-\d{2}-\d{2}$/;
export function validPlanDay(day) {
  return typeof day === 'string' && dayPattern.test(day) &&
    Number.isFinite(Date.parse(day + 'T12:00:00Z')) && new Date(day + 'T12:00:00Z').toISOString().slice(0, 10) === day;
}
function requireDay(day) { if (!validPlanDay(day)) throw Error('Choose a valid date.'); }
export function planMinute(time) {
  if (typeof time !== 'string' || !/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(time)) throw Error('Choose a valid time.');
  const [hour, minute] = time.split(':').map(Number);
  return ((hour + 18) % 24) * 60 + minute;
}
function validateVersion(version) {
  requireDay(version.from);
  if (!version.action?.trim() || version.action.trim().length > 240) throw Error('Write an action of 240 characters or fewer.');
  if (!['once', 'weekly'].includes(version.repeat)) throw Error('Choose a valid repeat schedule.');
  if (version.until != null) { requireDay(version.until); if (version.until < version.from) throw Error('The last date must follow the first date.'); }
  if (version.repeat === 'weekly' && (!Array.isArray(version.weekdays) || !version.weekdays.length ||
    version.weekdays.some(day => !Number.isInteger(day) || day < 0 || day > 6) || new Set(version.weekdays).size !== version.weekdays.length)) throw Error('Choose at least one weekday.');
  if (version.start != null) planMinute(version.start);
  if (version.end != null) {
    if (version.start == null) throw Error('Choose a start time first.');
    planMinute(version.end);
    if (version.start === version.end) throw Error('Choose a different end time.');
  }
}
export function createRoutinePlan({ id, kind, itemId, version, at }) {
  if (!id || !itemId || !['habit', 'task'].includes(kind) || !Number.isFinite(Date.parse(at))) throw Error('Invalid personal plan.');
  validateVersion(version);
  return { id, kind, itemId, createdAt: at, versions: [{ ...structuredClone(version), action: version.action.trim() }], exceptions: {} };
}
export function planVersionForDay(plan, day) {
  requireDay(day);
  return plan.versions.filter(version => version.from <= day).sort((a, b) => b.from.localeCompare(a.from))[0] || null;
}
export function planForDay(plan, day) {
  const version = planVersionForDay(plan, day);
  const exception = plan.exceptions[day];
  if (!version || exception?.removed) return null;
  const weekday = new Date(day + 'T12:00:00Z').getUTCDay();
  if (version.until && day > version.until) return null;
  if (version.repeat === 'once' ? day !== version.from : !version.weekdays.includes(weekday)) return null;
  const effective = { ...version, ...exception };
  return { ...effective, id: `${plan.kind}:${plan.itemId}:${day}`, planId: plan.id, kind: plan.kind, itemId: plan.itemId, day };
}
export function changeRoutinePlan(plan, { day, scope, changes, today }) {
  requireDay(day); requireDay(today);
  if (day < today) throw Error('Past plans stay unchanged.');
  if (!['date', 'onward'].includes(scope)) throw Error('Choose which dates to change.');
  const existing = routineOccurrence(plan, day);
  if (!existing) throw Error('This item is not planned for that date.');
  const allowed = ['action', 'cue', 'identity', 'start', 'end', 'repeat', 'weekdays', 'until'];
  if (Object.keys(changes).some(key => !allowed.includes(key))) throw Error('Invalid plan change.');
  if (scope === 'date' && Object.keys(changes).some(key => ['repeat', 'weekdays', 'until'].includes(key))) throw Error('Change repetition from this date onward.');
  const version = { ...(planVersionForDay(plan, day) || { repeat: 'once' }), ...existing, ...structuredClone(changes), from: day };
  for (const key of ['id', 'planId', 'kind', 'itemId', 'day', 'added', 'removed', 'movedFrom', 'movedTo']) delete version[key];
  validateVersion(version);
  if(Object.entries(changes).every(([key,value])=>JSON.stringify(existing[key]??(['cue','identity'].includes(key)?'':key==='weekdays'?[]:null))===JSON.stringify(value??(['cue','identity'].includes(key)?'':key==='weekdays'?[]:null))))return plan;
  if (scope === 'date') return { ...plan, exceptions: { ...plan.exceptions, [day]: { ...plan.exceptions[day], ...structuredClone(changes) } } };
  // Later explicit series changes and single-date exceptions remain intentional.
  return { ...plan, versions: [...plan.versions.filter(entry => entry.from !== day), version].sort((a,b) => a.from.localeCompare(b.from)) };
}
// Whole-series edits replace today's and future terms while retaining dated history.
export function changeTimetableSeries(plan, { today, changes }) {
  requireDay(today);
  const from = plan.versions[0].from > today ? plan.versions[0].from : today;
  const version = { ...(planVersionForDay(plan, from) || plan.versions[0]), ...structuredClone(changes), from };
  validateVersion(version);
  const exceptions = Object.fromEntries(Object.entries(plan.exceptions).map(([day, exception]) => {
    if (day < today || exception.removed) return [day, exception];
    const next = { ...exception };
    for (const key of Object.keys(changes)) {
      if (exception.added && ['repeat', 'weekdays', 'until'].includes(key)) continue;
      next[key] = structuredClone(changes[key]);
    }
    return [day, next];
  }));
  return { ...plan, versions: [...plan.versions.filter(entry => entry.from < from), version], exceptions };
}
export function moveRoutineOccurrence(plan, { from, to, today }) {
  requireDay(from); requireDay(to); requireDay(today);
  if (to < today || from === to) throw Error('Choose today or a future date.');
  const occurrence = routineOccurrence(plan, from);
  if (!occurrence || routineOccurrence(plan, to)) throw Error('Choose a date without another occurrence.');
  // A move is represented separately so the original expectation remains readable.
  return { ...plan, exceptions: { ...plan.exceptions,
    [from]: { ...plan.exceptions[from], removed: true, movedTo: to },
    [to]: { repeat: 'once', from: to, until: null, weekdays: [], action: occurrence.action, cue: occurrence.cue, identity: occurrence.identity,
      start: occurrence.start, end: occurrence.end, movedFrom: from, added: true } } };
}
// One acceptance for the destination's words/time and its move. The source
// exception keeps the original expectation; a move never shifts the series.
export function editRoutineOccurrence(plan, { day, today, scope, changes, moveTo }) {
  if (!moveTo || moveTo === day) return changeRoutinePlan(plan, { day, today, scope, changes });
  const fields = ['action', 'cue', 'identity', 'start', 'end'];
  if (Object.keys(changes).some(key => !fields.includes(key))) throw Error('Move one occurrence without changing its repeat schedule.');
  const original = routineOccurrence(plan, day);
  if (!original) throw Error('This item is not planned for that date.');
  if (day < today && fields.some(key => (original[key] ?? '') !== (changes[key] ?? original[key] ?? ''))) throw Error('Past plans stay unchanged.');
  const moved = moveRoutineOccurrence(plan, { from: day, to: moveTo, today });
  return day < today ? moved : changeRoutinePlan(moved, { day: moveTo, today, scope: 'date', changes });
}
export function routineOccurrence(plan, day) {
  requireDay(day);
  const exception = plan.exceptions[day];
  if (exception?.removed) return null;
  if (!exception?.added) return planForDay(plan, day);
  return { ...exception, id: `${plan.kind}:${plan.itemId}:${day}`, planId: plan.id, kind: plan.kind, itemId: plan.itemId, day };
}
export function planDayRows(plans, day, checks = {}) {
  requireDay(day);
  return plans.flatMap(plan => {
    const occurrence = routineOccurrence(plan, day);
    if (!occurrence) return [];
    const check = checks[occurrence.id];
    return [{ ...occurrence, checked: check?.completed === true, checkedAt: check?.completedAt || null }];
  }).sort((a,b) => (a.start == null ? 1440 : planMinute(a.start)) - (b.start == null ? 1440 : planMinute(b.start)) || a.id.localeCompare(b.id));
}
export function timetableWindow(row, rows) {
  if (row.start == null) return null;
  const start = planMinute(row.start);
  const end = row.end == null
    ? Math.min(1440, ...rows.filter(other => other.start != null && planMinute(other.start) > start).map(other => planMinute(other.start)))
    : planMinute(row.end) + (planMinute(row.end) < start ? 1440 : 0);
  return { start, end };
}
export function todayTimetable(rows, minute, previousRows = []) {
  if (!Number.isFinite(minute) || minute < 0 || minute >= 1440) throw Error('Invalid Circle-day time.');
  const now = [], next = [], earlier = [], done = [], anytime = [];
  for (const row of previousRows) {
    const range = timetableWindow(row, previousRows);
    if (range && range.end > 1440 && minute < range.end - 1440) now.push(row);
  }
  for (const row of rows) {
    const range = timetableWindow(row, rows);
    if (!range) (row.checked ? done : anytime).push(row);
    else if (range.start <= minute && minute < range.end) now.push(row);
    else if (range.start > minute) next.push(row);
    else (row.checked ? done : earlier).push(row);
  }
  return { now, next: next.slice(0,2), later: next.slice(2), anytime, earlier, done };
}
export function circleClock(date = new Date()) {
  return { day: getDateKey(date), minute: ((date.getHours() + 18) % 24) * 60 + date.getMinutes() };
}
