"use client";

import { useLayoutEffect, useRef, useState } from 'react';
import { useCircleState } from '../circle-os-shell';
import { useWriting } from '../writing-provider';
import { Wheel } from '../time-picker';
import { sizeTextAreaToContent } from '../text-area-size';
import { writingAttribution, type WritingCommand } from '../writing-model.js';
import { useDevicePreference } from './device-preferences';
import { CreativeButton } from '../button-engine';
import { CreationPanel } from '../creation-panel';

type Kind = 'task' | 'note' | 'log';
type Draft = { id: string; text: string; title?: string; day: string; startedAt: string; hour?: number };

export function DayCapture({ kind, day, hour, onClose }: { kind: Kind; day: string; hour?: number; onClose?: () => void }) {
  const { state, saveRoutineItem, saveHomeLog } = useCircleState();
  const writing = useWriting();
  const [raw, persist] = useDevicePreference(`circle-os-today-draft-${kind}-v1`);
  const [busy, setBusy] = useState(false);
  const [closing, setClosing] = useState(false);
  const [error, setError] = useState('');
  const pending = useRef(false);
  const fields = useRef<HTMLFormElement>(null);
  const hourPopup = useRef<HTMLDivElement>(null);
  const [choosingTime, setChoosingTime] = useState(false);
  const operation = useRef<{ text: string; title: string; day: string; draft: WritingCommand; save?: WritingCommand } | null>(null);
  let draft: Draft | null = null;
  try {
    const value = JSON.parse(raw);
    if (typeof value?.id === 'string' && typeof value.text === 'string' && typeof value.day === 'string' && typeof value.startedAt === 'string') draft = value;
  } catch { /* An absent local composer is empty. */ }
  const destination = draft?.day || day;
  const destinationHour = draft?.hour ?? hour;
  useLayoutEffect(() => { fields.current?.querySelectorAll('textarea').forEach(sizeTextAreaToContent); }, [raw]);
  function change(text: string, title = draft?.title || '', chosenHour = destinationHour) {
    try {
      persist(JSON.stringify({ ...(draft || { id: crypto.randomUUID(), day, startedAt: new Date().toISOString() }), text, title, hour: chosenHour }));
      setError('');
    } catch { setError('Could not keep this text on your device. Free some storage and try again.'); }
  }
  async function save() {
    if (!draft?.text.trim() || pending.current) return;
    hourPopup.current?.hidePopover();
    pending.current = true; setBusy(true); setError('');
    try {
      if (kind === 'task') {
        await saveRoutineItem({ id: `routine-${draft.id}`, kind: 'task', action: draft.text.trim(), cue: '', identity: '', mode: 'once', days: 1, startDay: destination });
      } else if (kind === 'log') {
        const id = `block-${draft.id}`;
        const existing = state.days[destination]?.timeBlocks.find(block => block.id === id);
        if (!existing) { const slot = state.days[destination]?.timeBlocks.find(block => block.start === `${String(destinationHour).padStart(2, '0')}:00`); await saveHomeLog(id, draft.text.trim(), destination, destinationHour!, slot?.id, true); }
      } else {
        if (!writing || writing.status !== 'ready') throw new Error('Your notes are still opening. Try again.');
        const saved = writing.history.find(entry => entry.id === draft!.id);
        if (!saved || saved.content.body !== draft.text || saved.content.title !== (draft.title || '')) {
          let attempt = operation.current;
          if (!attempt || attempt.text !== draft.text || attempt.title !== (draft.title || '') || attempt.day !== destination) {
            const earlier = writing.drafts.find(item => item.entryId === draft!.id);
            const attribution = { ...writingAttribution(draft.startedAt, Intl.DateTimeFormat().resolvedOptions().timeZone), day: destination, occurrenceAt: null };
            attempt = { text: draft.text, title: draft.title || '', day: destination, draft: {
              owner: writing.owner, operationId: crypto.randomUUID(), at: new Date().toISOString(), type: 'write-draft',
              expectedDraftVersion: earlier?.version || 0,
              draft: { id: earlier?.id || draft.id, entryId: draft.id, kind: 'note', startedAt: draft.startedAt,
                attribution, source: null, content: { title: draft.title || '', body: draft.text, tags: [] }, baseVersionId: saved?.versionId || null, baseGeneration: saved?.generation || 0 },
            } };
            operation.current = attempt;
          }
          if (!attempt.save && attempt.draft.type === 'write-draft') {
            const receipt = await writing.commit(attempt.draft);
            if (receipt.outcome !== 'drafted' || !receipt.draftVersion) throw new Error('Could not prepare the note. Try again.');
            attempt.save = { owner: writing.owner, operationId: crypto.randomUUID(), at: new Date().toISOString(), type: 'save', draft: { ...attempt.draft.draft, version: receipt.draftVersion } };
          }
          const receipt = await writing.commit(attempt.save!);
          if (!['saved', 'unchanged'].includes(receipt.outcome)) throw new Error('Could not save the note. Try again.');
        }
      }
      persist(''); operation.current = null; setClosing(true);
    } catch (cause) { setError(cause instanceof Error ? cause.message : 'Could not save. Try again.'); }
    finally { pending.current = false; setBusy(false); }
  }
  function keepDraft() { if (!busy && !closing) { try { persist(raw); hourPopup.current?.hidePopover(); setClosing(true); } catch { setError('Could not keep this draft. Your text is still here. Try again.'); } } }
  return <CreationPanel closing={closing} onClose={onClose || (() => {})} onDismiss={keepDraft}><form ref={fields} className="os-day-capture" aria-label={`Quick ${kind}`} onSubmit={event => { event.preventDefault(); if (!closing) void save(); }} aria-busy={busy}>
    <header className="os-capture-header">
    <button type="button" aria-label="Close creation panel" disabled={busy || closing} onClick={keepDraft}>×</button>
    {kind === 'log' && <><button type="button" aria-label="Choose Log hour" aria-expanded={choosingTime} disabled={busy} onClick={event => { const anchor = event.currentTarget.getBoundingClientRect(); const panel = hourPopup.current!; panel.style.left = `${Math.max(8, Math.min(innerWidth - 192, anchor.right - 184))}px`; panel.style.top = `${anchor.top > 224 ? anchor.top - 216 : anchor.bottom + 8}px`; panel.showPopover(); setChoosingTime(true); }}>{(destinationHour ?? 0) % 12 || 12} {(destinationHour ?? 0) < 12 ? 'AM' : 'PM'}</button><div ref={hourPopup} popover="auto" onToggle={event => { if (!event.currentTarget.matches(':popover-open')) setChoosingTime(false); }} className="os-time-picker os-log-hour-panel">{choosingTime && <><fieldset disabled={busy} className="os-time-wheels" aria-label="Log hour"><Wheel label="Hour" options={Array.from({ length: 12 }, (_, i) => String(i + 1))} value={String((destinationHour ?? 0) % 12 || 12)} answered onChoose={value => change(draft?.text || '', '', Number(value) % 12 + ((destinationHour ?? 0) >= 12 ? 12 : 0))} /><Wheel label="AM/PM" options={['AM', 'PM']} wrap={false} value={(destinationHour ?? 0) < 12 ? 'AM' : 'PM'} answered onChoose={value => change(draft?.text || '', '', (destinationHour ?? 0) % 12 + (value === 'PM' ? 12 : 0))} /></fieldset><button type="button" onClick={() => hourPopup.current?.hidePopover()}>Done</button></>}</div></>}
    </header>
    {kind === 'note' && <textarea data-os-padded-editor className="os-quick-note-title" aria-label="Title" placeholder="Title" autoFocus rows={1} value={draft?.title || ''} readOnly={busy} onChange={event => change(draft?.text || '', event.target.value)} />}
    <textarea data-os-padded-editor id={`quick-${kind}`} aria-label={kind === 'note' ? 'Body' : kind === 'task' ? 'Task' : 'Activity'} autoFocus={kind !== 'note'} rows={2} value={draft?.text || ''} readOnly={busy} maxLength={kind === 'task' ? 240 : kind === 'log' ? 60 : undefined}
      onChange={event => change(event.target.value)} placeholder={kind === 'note' ? 'Write something to remember' : kind === 'task' ? 'What would you like to do?' : 'What are you doing?'} />
    {error && <p role="alert">{error}</p>}
    <div className="os-day-actions"><CreativeButton styleId="default" sizing="content" keepMountedOnSuccess type="submit" disabled={busy || !draft?.text.trim() || (kind === 'note' && writing?.status !== 'ready')}>{busy ? 'Saving…' : error ? 'Try again' : 'Save'}</CreativeButton>
    </div>
  </form></CreationPanel>;
}
