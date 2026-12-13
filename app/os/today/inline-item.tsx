"use client";
import { useContext, useLayoutEffect, useRef, useState } from 'react';
import { useCircleState } from '../circle-os-shell';
import { SetupHabitSave, setupHabitId } from '../imprint-setup-store';
import { useDevicePreference } from './device-preferences';
import { sizeTextAreaToContent } from '../text-area-size';
import type { DayItem } from './day-model';

export function InlineItem({ item, editable }: { item: DayItem; editable: boolean }) {
  const { state, editTodayItem } = useCircleState();
  const saveSetup = useContext(SetupHabitSave);
  const [raw, persist] = useDevicePreference(`circle-os-today-draft-edit-${item.kind}-${item.id}`);
  const [field, setField] = useState<'action' | 'cue' | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const form = useRef<HTMLFormElement>(null);
  const actionButton = useRef<HTMLButtonElement>(null);
  const cueButton = useRef<HTMLButtonElement>(null);
  const returning = useRef<'action' | 'cue' | null>(null);
  let draft = { text: item.text, cue: item.cue, baseText: item.text, baseCue: item.cue };
  try { const value = JSON.parse(raw); if (typeof value.text === 'string' && typeof value.cue === 'string' && typeof value.baseText === 'string' && typeof value.baseCue === 'string' && !(value.text.trim() === item.text && value.cue.trim() === item.cue)) draft = value; } catch { /* No recovered edit. */ }
  useLayoutEffect(() => {
    if (field) {
      form.current?.querySelectorAll('textarea').forEach(sizeTextAreaToContent);
      const input = form.current?.querySelector<HTMLTextAreaElement>(`[name=${field}]`);
      input?.focus({ preventScroll: true });
      input?.scrollIntoView({ block: 'nearest' });
    } else if (returning.current) {
      (returning.current === 'cue' ? cueButton.current || actionButton.current : actionButton.current)?.focus({ preventScroll: true });
      returning.current = null;
    }
  }, [field]);
  function close() { returning.current = field; setField(null); }
  function write(text: string, cue: string) {
    try { persist(JSON.stringify({ ...draft, text, cue })); setError(''); }
    catch { setError('Could not keep this edit on your device. Try again.'); }
  }
  async function save() {
    if (busy || !draft.text.trim()) return;
    setBusy(true); setError('');
    try {
      if (item.id === setupHabitId && saveSetup) {
        const habit = state.habits.definitions[item.id];
        if ((habit.action || habit.text) !== draft.baseText || (habit.cue || '') !== draft.baseCue) throw Error('This habit changed. Close and reopen it to review the saved words.');
        if (draft.text.trim() !== (habit.action || habit.text) || draft.cue.trim() !== (habit.cue || '')) await new Promise<void>((resolve, reject) => saveSetup({ ...habit, action: draft.text.trim(), cue: draft.cue.trim(), status: 'active' }, saved => saved ? resolve() : reject(Error('Could not save. Try again.'))));
      } else await editTodayItem(item.kind, item.id, draft.text, draft.cue, draft.baseText, draft.baseCue);
      // The item is already durable. Cleanup failure must not turn its accepted
      // save into an error; recovery also recognizes an already-applied draft.
      try { persist(''); } catch { /* Device recovery retains the cleared value in memory. */ }
      close();
    } catch (cause) { setError(cause instanceof Error ? cause.message : 'Could not save. Try again.'); }
    finally { setBusy(false); }
  }
  if (field && editable) return <form ref={form} className="os-inline-item" aria-label="Edit item" onSubmit={event => { event.preventDefault(); void save(); }} onKeyDown={event => { if (event.key === 'Escape' && !busy) { event.stopPropagation(); close(); } }}>
    <textarea name="action" aria-label="Action" rows={1} maxLength={240} value={draft.text} readOnly={busy} onChange={event => { write(event.target.value, draft.cue); sizeTextAreaToContent(event.currentTarget); }} />
    {item.kind === 'habit' && <textarea name="cue" aria-label="Cue" placeholder="Cue" rows={1} maxLength={120} value={draft.cue} readOnly={busy} onChange={event => { write(draft.text, event.target.value); sizeTextAreaToContent(event.currentTarget); }} />}
    <div><button type="submit" disabled={busy || !draft.text.trim()}>{busy ? 'Saving…' : 'Save'}</button><button type="button" aria-label="Close edit" disabled={busy} onClick={close}>×</button></div>
    {error && <p role="alert">{error}</p>}
    {error.includes('changed') && <button type="button" onClick={() => { persist(''); setError(''); }}>Use saved words</button>}
  </form>;
  return <div className={item.checked ? 'os-item-copy is-done' : 'os-item-copy'}>
    <button ref={actionButton} type="button" className="os-day-item-text" disabled={!editable} onClick={() => setField('action')}>{item.text}</button>
    {!item.checked && item.cue && <button ref={cueButton} className="os-item-cue" type="button" disabled={!editable} onClick={() => setField(item.kind === 'habit' ? 'cue' : 'action')}>{item.cue}</button>}
    {item.overdue && <small>{item.plannedDay}</small>}
  </div>;
}
