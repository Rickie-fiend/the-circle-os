import { weekStartKey } from './week-app-model.js';
export { weekStartKey };
export function shiftDateKey(day, amount) {
  const date = new Date(day+'T12:00:00Z');
  date.setUTCDate(date.getUTCDate()+amount);
  return date.toISOString().slice(0,10);
}
export function savedSetupFeeling(draft) {
  if (!draft?.feelingSaved || !Number.isInteger(draft.feeling) || draft.feeling < 0 || draft.feeling > 10) return null;
  const source = draft.feelingAttribution;
  const validDay = value => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && Number.isFinite(Date.parse(value+'T12:00:00Z')) && new Date(value+'T12:00:00Z').toISOString().slice(0,10) === value;
  const at = typeof source?.at === 'string' && Number.isFinite(Date.parse(source.at)) ? source.at : null;
  return { value: draft.feeling, day: validDay(source?.day) ? source.day : null, at, timeZone: source?.timeZone || null };
}

// The stored Circle day is authoritative, including after travel. Never infer a
// day or clock time for older setup answers with incomplete attribution.
export function feelingDayMoments(points, day) {
  return points.filter(point => point.day === day).sort((a, b) => {
    const left = Date.parse(a.at), right = Date.parse(b.at);
    if (Number.isFinite(left) && Number.isFinite(right)) return left - right || a.id.localeCompare(b.id);
    if (Number.isFinite(left)) return -1;
    if (Number.isFinite(right)) return 1;
    return a.id.localeCompare(b.id);
  });
}

export function feelingTimeLabel(point) {
  if (!point.at || !Number.isFinite(Date.parse(point.at)) || !point.timeZone) return 'Time not recorded';
  try {
    return new Intl.DateTimeFormat('en-US', { timeZone: point.timeZone, hour: 'numeric', minute: '2-digit' }).format(new Date(point.at));
  } catch {
    return 'Time not recorded';
  }
}
