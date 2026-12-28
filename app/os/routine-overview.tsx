'use client';

import { useContext, useId, useRef, useState, type ReactNode, type RefObject } from 'react';
import { TemplateSource } from './template-source';
import { useCircleState } from './circle-os-shell';
import { CreationPanel } from './creation-panel';
import { CreativeButton } from './button-engine';
import { ToolHeading } from './tool-heading';
import { RoutinePlanEditor } from './routine-day-view';
import { RoutineHeaderButton } from './routine-controls';
import { TimePicker } from './time-picker';
import { SetupHabitSave, setupHabitId } from './imprint-setup-store';
import { getAccountScope } from './account-scope';
import type { Row } from './routine-day-view';
import { routineOccurrence } from './timetable-model';

import type { DayItem } from './today/day-model';
import { useDevicePreference } from './today/device-preferences';
import './routine-overview.css';

export function RoutineOverview({ onAdd, children, addRef, habitIds, taskIds, occurrences }: { onAdd: () => void; children: ReactNode; addRef: RefObject<HTMLButtonElement | null>; habitIds: string[]; taskIds: string[]; occurrences: DayItem[] }) {
  const { state, dateKey, toggleRoutineHabit, changeTaskCompletion, setOccurrenceCompletion, timetableEnabled, editTodayItem } = useCircleState();
  const setupSave = useContext(SetupHabitSave);
  const [checking, setChecking] = useState<string | null>(null);
  const [checkError, setCheckError] = useState('');
  const [editing, setEditing] = useState<{ kind: 'habit' | 'task'; id: string; row?: Row } | null>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const close = () => { setEditing(null); requestAnimationFrame(() => (trigger.current?.isConnected ? trigger.current : addRef.current)?.focus({ preventScroll: true })); };
  return <div className="os-routine-overview">
    {(['habit', 'task'] as const).map(kind => {
      const records = kind === 'habit' ? habitIds.map(id => state.habits.definitions[id]).filter(Boolean) : taskIds.map(id => state.tasks.items[id]).filter(Boolean);
      return <section key={kind} aria-label={kind === 'habit' ? 'Habits' : 'Tasks'}>
        <ToolHeading>{kind === 'habit' ? 'Habits' : 'Tasks'}</ToolHeading>
        <div className="os-content-glass os-routine-group">
          {!records.length && <p>{kind === 'habit' ? 'No habits yet' : 'No tasks yet'}</p>}
          {records.map(item => {
            const occurrence = occurrences.find(row => row.id === item.id && row.kind === kind);
            const plan = timetableEnabled ? state.routinePlans?.find(plan => plan.kind === kind && plan.itemId === item.id) : undefined;
            const effective = plan ? routineOccurrence(plan, occurrence?.plannedDay || dateKey) : undefined;
            const checked = occurrence?.checked ?? (kind === 'habit' ? !!state.habits.completions[dateKey + ':' + item.id]?.completed : item.status === 'completed' || !!state.tasks.completions?.[dateKey + ':' + item.id]?.completed);
            const wording = occurrence?.text || ('action' in item ? item.action : item.text) || item.text;
            const identity = effective?.identity ?? ('identity' in item ? item.identity : '');
            const cue = effective?.cue ?? occurrence?.cue ?? item.cue;
            return <div className="os-routine-overview-row" key={item.id}>
              <button type="button" className="os-routine-row-copy" onClick={event => { trigger.current = event.currentTarget; setEditing({ kind, id: item.id, row: occurrence ? { ...occurrence, day: occurrence.plannedDay || dateKey, start: occurrence.plannedStart ?? null, end: occurrence.plannedEnd ?? null } : undefined }); }}>
                <strong>{checked && identity ? identity : wording}</strong>
                {!checked && cue && <span>{cue}</span>}
              </button>
              <CreativeButton type="button" role="habit" styleId="soft-clay" className="os-row-tick" disabled={checking === kind + item.id} aria-label={`${checked ? 'Undo' : 'Complete'}: ${wording}`} aria-pressed={checked} release="latch" keepMountedOnSuccess onClick={async () => {
                setCheckError('');
                if (!plan) {
                  if (kind === 'habit') toggleRoutineHabit(item.id);
                  else changeTaskCompletion(item.id, !checked, 'routine');
                  return;
                }
                setChecking(kind + item.id);
                try { await setOccurrenceCompletion({ kind, itemId: item.id, planId: plan.id, day: occurrence?.plannedDay || dateKey }, !checked, occurrence?.linked ? 'week' : 'routine'); }
                catch (cause) { setCheckError(cause instanceof Error ? cause.message : 'Could not save. Try again.'); }
                finally { setChecking(null); }
              }} />
              <TemplateSource source={item.templateAdoptionId ? state.templateAdoptions[item.templateAdoptionId] : undefined} />
            </div>;
          })}
        </div>
      </section>;
    })}
    <button ref={addRef} type="button" className="os-notes-add" aria-label="Add to Routine" onClick={onAdd}>+</button>
    {checkError && <p role="alert">{checkError}</p>}
    {children}
    {editing && (() => {
      const managed = timetableEnabled && state.routinePlans?.some(plan => plan.kind === editing.kind && plan.itemId === editing.id);
      const row = editing.row;
      if (!(editing.kind === 'habit' ? state.habits.definitions[editing.id] : state.tasks.items[editing.id])) return null;
      const remove = async () => {
        const source = editing.kind === 'habit' ? state.habits.definitions[editing.id] : state.tasks.items[editing.id];
        if (editing.id === setupHabitId && editing.kind === 'habit' && setupSave) {
          const habit = state.habits.definitions[editing.id];
          await new Promise<void>((resolve, reject) => setupSave({ ...habit, identity: habit.identity || '', status: 'archived' }, saved => saved ? resolve() : reject(Error('Could not remove. Try again.'))));
        } else await editTodayItem(editing.kind, editing.id, ('action' in source ? source.action : source.text) || source.text, source.cue || '', ('action' in source ? source.action : source.text) || source.text, source.cue || '', { expected: JSON.stringify(source), remove: true });
      };
      const sourceRevision = editing.kind === 'habit' ? state.habits.definitions[editing.id].sharedHabitRevision : state.tasks.items[editing.id].sharedTaskRevision;
      return managed && row ? <RoutinePlanEditor key={getAccountScope().epoch} day={row.day} item={row} requireTime={false} onClose={close} onRemove={sourceRevision === 0 && editing.id !== setupHabitId ? undefined : remove} /> : <RoutineItemEditor key={getAccountScope().epoch + editing.kind + editing.id} {...editing} onClose={close} />;
    })()}
  </div>;
}

function RoutineItemEditor({ kind, id, onClose }: { kind: 'habit' | 'task'; id: string; onClose: () => void }) {
  const { state, editTodayItem, dateKey } = useCircleState();
  const setupSave = useContext(SetupHabitSave);
  const titleId = useId();
  const [original, setOriginal] = useState(() => kind === 'habit' ? state.habits.definitions[id] : state.tasks.items[id]);
  const [raw, persist] = useDevicePreference('circle-routine-edit:' + kind + ':' + id);
  const [draft, setDraft] = useState(() => {
    const timedCue = /^At (\d{2}:\d{2})$/.exec(original.cue || '');
    const initial = { when: timedCue ? 'time' : original.cue ? 'cue' : 'none', time: timedCue?.[1] || '', startDay: original.schedule?.start || dateKey, expected: JSON.stringify(original), action: ('action' in original ? original.action : original.text) || original.text, cue: original.cue || '', identity: 'identity' in original ? original.identity : '', mode: original.schedule?.mode || (kind === 'habit' ? 'ongoing' : 'once'), days: String(original.schedule?.days || 21) };
    try { return { ...initial, ...JSON.parse(raw || '{}') } as typeof initial; } catch { return initial; }
  });
  const [busy, setBusy] = useState(false), [closing, setClosing] = useState(false), [error, setError] = useState('');
  const pending = useRef(false);
  const linked = kind === 'task' && Object.values(state.goals.steps).some(step => step.taskId === id);
  const removable = id === setupHabitId || (kind === 'habit' ? state.habits.definitions[id].sharedHabitRevision : state.tasks.items[id].sharedTaskRevision) !== 0;
  function change(values: Partial<typeof draft>) {
    const next = { ...draft, ...values }; setDraft(next);
    try { persist(JSON.stringify(next)); setError(''); } catch { setError('Could not keep this draft. Try again.'); }
  }
  async function save(remove = false) {
    if (pending.current) return;
    pending.current = true; setBusy(true); setError('');
    try {
      if (!remove && draft.when === 'time' && !draft.time) throw Error('Choose a time.');
      const action = remove ? ('action' in original ? original.action : original.text) || original.text : draft.action;
      const cue = remove ? original.cue || '' : draft.when === 'time' ? `At ${draft.time}` : draft.when === 'cue' ? draft.cue : '';
      const scheduleChanged = !remove && !linked && id !== setupHabitId && (draft.mode !== (original.schedule?.mode || (kind === 'habit' ? 'ongoing' : 'once')) || draft.startDay !== (original.schedule?.start || dateKey) || Number(draft.days) !== (original.schedule?.days || 21));
      if (!remove && draft.startDay !== (original.schedule?.start || dateKey) && draft.startDay < dateKey) throw Error('Choose today or a future date.');
      if (kind === 'habit' && id === setupHabitId && setupSave) {
        const current = state.habits.definitions[id];
        if (JSON.stringify(current) !== draft.expected) throw Error('This habit changed. Review the saved words.');
        await new Promise<void>((resolve, reject) => setupSave({ ...current, action, cue, identity: (remove ? current.identity : draft.identity) || '', status: remove ? 'archived' : 'active' }, saved => saved ? resolve() : reject(Error('Could not save. Try again.'))));
      } else await editTodayItem(kind, id, action, cue, ('action' in original ? original.action : original.text) || original.text, original.cue || '', { expected: draft.expected, identity: kind === 'habit' ? draft.identity : undefined, ...(scheduleChanged ? { mode: draft.mode, startDay: draft.startDay, days: Number(draft.days) } : {}), remove });
      try { persist(''); } catch { /* The accepted write remains saved. */ }
      setClosing(true);
    } catch (cause) { setError(cause instanceof Error ? cause.message : 'Could not save. Try again.'); }
    finally { pending.current = false; setBusy(false); }
  }
  return <CreationPanel labelledBy={titleId} onClose={onClose} onDismiss={() => { if (!busy) setClosing(true); }} closing={closing}>
    <form className="os-routine-item-editor" onSubmit={event => { event.preventDefault(); void save(); }}>
      <h2 id={titleId} className="os-visually-hidden">{kind === 'habit' ? 'Edit habit' : 'Edit task'}</h2>
      <RoutineHeaderButton disabled={busy} onClick={() => setClosing(true)}>Back</RoutineHeaderButton>
      <fieldset disabled={busy || original.status === 'completed'}>
        <label>Action<input data-creation-focus value={draft.action} onChange={event => change({ action: event.target.value })} required maxLength={240} /></label>
        <details><summary>Details</summary>
          {!linked && kind === 'task' && draft.mode === 'once' && <label>Start date<input type="date" value={draft.startDay} onChange={event => change({ startDay: event.target.value })} required /></label>}
          <label>When<select aria-label="When" value={draft.when} onChange={event => change({ when: event.target.value })}><option value="none">Any time</option><option value="time">Choose a time</option><option value="cue">Write a cue</option></select></label>
          {draft.when === 'time' && <TimePicker label="Planned time" value={draft.time} onChange={time => change({ time })} />}
          {draft.when === 'cue' && <label>Cue<input value={draft.cue} onChange={event => change({ cue: event.target.value })} maxLength={120} /></label>}
          {kind === 'habit' && <label>Who this makes you<input value={draft.identity} onChange={event => change({ identity: event.target.value })} maxLength={120} /></label>}
          {!linked && id !== setupHabitId && <><label>Repeat<select aria-label="Repeat" value={draft.mode} onChange={event => change({ mode: event.target.value })}><option value="once">Once</option><option value="daily">Daily for a period</option><option value="ongoing">Daily until stopped</option></select></label>{draft.mode === 'daily' && <label>Number of days<input type="number" required min="1" value={draft.days} onChange={event => change({ days: event.target.value })} /></label>}</>}
        </details>
      </fieldset>
      {error && <p role="alert">{error}</p>}
      {error.includes('changed') && <button type="button" disabled={busy} onClick={() => {
        const saved = kind === 'habit' ? state.habits.definitions[id] : state.tasks.items[id];
        const timedCue = /^At (\d{2}:\d{2})$/.exec(saved.cue || '');
        setOriginal(saved);
        change({ expected: JSON.stringify(saved), action: ('action' in saved ? saved.action : saved.text) || saved.text, cue: saved.cue || '', identity: 'identity' in saved ? saved.identity : '', when: timedCue ? 'time' : saved.cue ? 'cue' : 'none', time: timedCue?.[1] || '', mode: saved.schedule?.mode || (kind === 'habit' ? 'ongoing' : 'once'), days: String(saved.schedule?.days || 21), startDay: saved.schedule?.start || dateKey });
      }}>Use saved words</button>}
      <CreativeButton type="submit" styleId="default" keepMountedOnSuccess disabled={busy || original.status === 'completed' || !draft.action.trim()}>Save</CreativeButton>
      {removable && <button type="button" disabled={busy} onClick={() => void save(true)}>Remove</button>}
    </form>
  </CreationPanel>;
}
