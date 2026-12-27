"use client";
import { useEffect, useRef, useState } from 'react';
import { CreationPanel } from '../creation-panel';
import { CreativeButton } from '../button-engine';
import { useCircleState } from '../circle-os-shell';
import { useDevicePreference } from './device-preferences';
import { dayLabel } from './day-rail';
import { sizeTextAreaToContent } from '../text-area-size';
import { RoutinePlanEditor } from '../routine-day-view';
import { dayItems } from './day-model';

type Draft = { id: string; text: string; day: string; baseText?: string; baseDay?: string };
export function WeekTaskPanel({ initialDay, taskId, onClose, onSaved }: { initialDay: string; taskId?: string; onClose: () => void; onSaved: (day: string) => void }) {
  const {state,dateKey,timetableEnabled}=useCircleState();
  const [item]=useState(()=>taskId&&timetableEnabled?dayItems(state,initialDay,dateKey).find(row=>row.kind==='task'&&row.id===taskId&&row.planId):undefined);
  if(item)return <RoutinePlanEditor day={initialDay} item={{...item,day:initialDay,start:item.plannedStart??null,end:item.plannedEnd??null}} requireTime={false} onClose={onClose} onSaved={onSaved}/>;
  return <LegacyWeekTaskPanel initialDay={initialDay} taskId={taskId} onClose={onClose} onSaved={onSaved}/>;
}
function LegacyWeekTaskPanel({ initialDay, taskId, onClose, onSaved }: { initialDay: string; taskId?: string; onClose: () => void; onSaved: (day: string) => void }) {
  const { state, dateKey, saveRoutineItem, editPlannedTask } = useCircleState();
  const task = taskId ? state.tasks.items[taskId] : undefined;
  const [raw, persist] = useDevicePreference(taskId ? `circle-os-week-edit-${taskId}` : 'circle-os-week-drafts-v1');
  const [day, setDay] = useState(initialDay);
  const [busy, setBusy] = useState(false);
  const [closing, setClosing] = useState(false);
  const [error, setError] = useState('');
  const pending = useRef(false);
  const field = useRef<HTMLTextAreaElement>(null);
  const dateInput = useRef<HTMLInputElement>(null);
  const [dateFallback, setDateFallback] = useState(false);
  useEffect(() => { if (dateFallback) dateInput.current?.focus(); }, [dateFallback]);
  function chooseDay() {
    const control = dateInput.current;
    if (!control) return;
    try { if (typeof control.showPicker === 'function') { control.showPicker(); return; } } catch { /* Fall back to an editable native date field. */ }
    setDateFallback(true);
  }
  let drafts: Record<string, Draft> = {};
  try { drafts = JSON.parse(raw) || {}; } catch { /* Absent draft. */ }
  const key = taskId || day;
  const saved = drafts[key];
  const draft: Draft = saved && typeof saved.text === 'string' ? saved : { id: taskId || '', text: task?.text || '', day, baseText: task?.text, baseDay: initialDay };
  const destination = taskId ? draft.day : day;
  const once = !task?.schedule || task.schedule.mode === 'once';
  useEffect(() => { if (!busy && !closing) field.current?.focus(); }, [busy, closing]);
  useEffect(() => { if (field.current) sizeTextAreaToContent(field.current); }, [draft.text]);
  function write(text: string, target = destination) {
    try { persist(JSON.stringify({ ...drafts, [key]: { ...draft, id: draft.id || crypto.randomUUID(), text, day: target } })); setError(''); }
    catch { setError('Could not keep these words on your device. Try again.'); }
  }
  function close() { if (pending.current) return; try { persist(raw); setClosing(true); } catch { setError('Could not keep this draft. Try again.'); } }
  async function save() {
    if (pending.current || !draft.text.trim()) return;
    pending.current = true; setBusy(true); setError('');
    try {
      if (taskId) {
        if (draft.text !== task?.text || destination !== initialDay) await editPlannedTask(taskId, draft.text.trim(), once ? destination : undefined, { text: draft.baseText ?? task!.text, day: draft.baseDay || initialDay });
      } else {
        if (destination < dateKey) throw new Error('Choose today or a future day.');
        await saveRoutineItem({ id: `routine-${draft.id}`, kind: 'task', action: draft.text.trim(), cue: '', identity: '', mode: 'once', days: 1, startDay: destination });
      }
      const next = { ...drafts }; delete next[key]; persist(JSON.stringify(next));
      onSaved(destination);
      if (taskId) setClosing(true);
    } catch (cause) { setError(cause instanceof Error ? cause.message : 'Could not save. Try again.'); }
    finally { pending.current = false; setBusy(false); }
  }
  return <CreationPanel closing={closing} onClose={onClose} onDismiss={close}><form className="os-day-capture os-week-task-panel" aria-label={taskId ? 'Edit planned task' : 'Add weekly tasks'} onSubmit={event => { event.preventDefault(); void save(); }}>
    <header className="os-capture-header"><button type="button" aria-label="Close creation panel" disabled={busy} onClick={close}>×</button><div className="os-week-date-control"><button type="button" className="os-week-panel-day" aria-label="Choose task day" disabled={busy || !once} onClick={chooseDay}><span>{dayLabel(destination, { weekday: 'short' })}</span><span>{Number(destination.slice(-2))}</span></button><input ref={dateInput} className={dateFallback ? 'os-week-native-date is-visible' : 'os-week-native-date'} tabIndex={dateFallback ? 0 : -1} type="date" aria-label="Task day" min={dateKey} value={destination} disabled={busy || !once} onChange={event => { if (taskId) write(draft.text, event.target.value); else setDay(event.target.value); }} /></div></header>
    <textarea ref={field} data-os-padded-editor aria-label="Task" placeholder="What would you like to do?" rows={2} maxLength={240} readOnly={busy} value={draft.text} onChange={event => write(event.target.value)} onKeyDown={event => { if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) { event.preventDefault(); event.currentTarget.form?.requestSubmit(); } }} />
    {error && <p role="alert">{error}</p>}
    {task && error.includes('changed while') && <button type="button" onClick={() => { const latestDay = task.schedule?.start || initialDay; try { persist(JSON.stringify({ ...drafts, [key]: { id: taskId, text: task.text, day: latestDay, baseText: task.text, baseDay: latestDay } })); setError(''); } catch { setError('Could not open the saved version. Try again.'); } }}>Use saved task</button>}
    <CreativeButton styleId="default" sizing="content" keepMountedOnSuccess type="submit" disabled={busy || !draft.text.trim()}>{error ? 'Try again' : taskId ? 'Save changes' : 'Add'}</CreativeButton>
  </form></CreationPanel>;
}
