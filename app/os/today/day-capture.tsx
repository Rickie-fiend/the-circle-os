"use client";

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useCircleState } from '../circle-os-shell';
import { useWriting } from '../writing-provider';
import { Wheel } from '../time-picker';
import { sizeTextAreaToContent } from '../text-area-size';
import { writingAttribution, type WritingCommand } from '../writing-model.js';
import { assertAccountScope, getAccountScope } from '../account-scope';
import { useDevicePreference } from './device-preferences';

type Kind = 'task' | 'note' | 'log';
type Draft = { id: string; text: string; title?: string; day: string; startedAt: string; hour?: number; baseVersionId?: string | null; baseGeneration?: number; draftId?: string; draftVersion?: number };
function readDraft(raw: string): Draft | null {
  try {
    const value = JSON.parse(raw);
    if (typeof value?.id === 'string' && typeof value.text === 'string' && typeof value.day === 'string' && typeof value.startedAt === 'string') return value;
  } catch { /* Existing local composers remain recoverable. */ }
  return null;
}

export function DayCapture({ kind, day, hour, onClose }: { kind: Kind; day: string; hour?: number; onClose?: () => void }) {
  const { state, saveRoutineItem, saveHomeLog } = useCircleState();
  const writing = useWriting();
  const [raw, persist] = useDevicePreference('circle-os-today-draft-' + kind + '-v1');
  const [scope] = useState(getAccountScope);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [draft, setDraft] = useState<Draft | null>(() => readDraft(raw));
  const live = useRef(draft);
  const rawSeen = useRef(raw);
  const mounted = useRef(true);
  const pending = useRef<Promise<boolean> | null>(null);
  const fields = useRef<HTMLFormElement>(null);
  const hourPopup = useRef<HTMLDivElement>(null);
  const composing = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const saveLatest = useRef<() => Promise<boolean>>(async () => true);
  const closeLatest = useRef<() => Promise<void>>(async () => {});
  const operation = useRef<{ text: string; title: string; id: string; draft: WritingCommand; save?: WritingCommand } | null>(null);
  const [choosingTime, setChoosingTime] = useState(false);
  const destinationHour = draft?.hour ?? hour;

  function publish(next: Draft | null) {
    live.current = next;
    if (mounted.current) setDraft(next);
  }
  function keep(next: Draft | null) {
    assertAccountScope(scope);
    const value = next ? JSON.stringify(next) : '';
    // Keep the live buffer even if device storage is full.
    rawSeen.current = value;
    publish(next);
    persist(value);
  }
  useLayoutEffect(() => {
    if (raw !== rawSeen.current) { rawSeen.current = raw; publish(readDraft(raw)); }
  }, [raw]);
  useLayoutEffect(() => {
    fields.current?.querySelector<HTMLTextAreaElement>('[data-creation-focus]')?.focus({ preventScroll: true });
  }, []);
  useLayoutEffect(() => {
    if (!busy && kind !== 'note') fields.current?.querySelector<HTMLTextAreaElement>('[data-creation-focus]')?.focus({ preventScroll: true });
  }, [busy, kind]);
  useLayoutEffect(() => { fields.current?.querySelectorAll('textarea').forEach(sizeTextAreaToContent); }, [draft?.text, draft?.title]);
  useLayoutEffect(() => { saveLatest.current = save; });
  useLayoutEffect(() => { closeLatest.current = close; });
  useEffect(() => {
    let press: { x: number; y: number; id: number; moved: boolean } | null = null;
    const inside = (event: Event) => Boolean(fields.current && event.composedPath().includes(fields.current));
    const down = (event: PointerEvent) => {
      press = event.isPrimary && event.button === 0 && !inside(event)
        ? { x: event.clientX, y: event.clientY, id: event.pointerId, moved: false } : null;
    };
    const move = (event: PointerEvent) => {
      if (press && press.id === event.pointerId && Math.hypot(event.clientX - press.x, event.clientY - press.y) > 8) press.moved = true;
    };
    const cancel = () => { press = null; };
    const tap = (event: MouseEvent) => {
      const outsideTap = press && !press.moved && event.detail > 0 && !inside(event);
      press = null;
      if (outsideTap && !composing.current) {
        // Let the tapped control act before closing. An older Note completion
        // cannot clear a different entry opened by that same tap.
        queueMicrotask(() => { if (mounted.current) void closeLatest.current(); });
      }
    };
    document.addEventListener('pointerdown', down, true);
    document.addEventListener('pointermove', move, true);
    document.addEventListener('pointercancel', cancel, true);
    document.addEventListener('click', tap, true);
    return () => {
      document.removeEventListener('pointerdown', down, true);
      document.removeEventListener('pointermove', move, true);
      document.removeEventListener('pointercancel', cancel, true);
      document.removeEventListener('click', tap, true);
    };
  }, []);
  useEffect(() => {
    mounted.current = true;
    const flush = () => { if (kind === 'note' && !composing.current) void saveLatest.current(); };
    const visibility = () => { if (document.visibilityState === 'hidden') flush(); };
    window.addEventListener('pagehide', flush);
    document.addEventListener('visibilitychange', visibility);
    return () => {
      mounted.current = false;
      if (timer.current) clearTimeout(timer.current);
      window.removeEventListener('pagehide', flush);
      document.removeEventListener('visibilitychange', visibility);
      flush();
    };
  }, [kind]);
  function schedule() {
    if (timer.current) clearTimeout(timer.current);
    if (kind === 'note' && !composing.current) timer.current = setTimeout(() => { void saveLatest.current(); }, 1000);
  }
  function change(text: string, title = live.current?.title || '', chosenHour = live.current?.hour ?? hour) {
    const next = { ...(live.current || { id: crypto.randomUUID(), day, startedAt: new Date().toISOString(), baseVersionId: null, baseGeneration: 0 }), text, title, hour: chosenHour };
    try { keep(next); setError(''); schedule(); }
    catch { setError('Could not keep this text on your device. Free some storage and try again.'); }
  }
  async function save(): Promise<boolean> {
    if (timer.current) clearTimeout(timer.current);
    if (kind === 'note' && composing.current) return false;
    if (pending.current) {
      const accepted = await pending.current;
      return accepted && kind === 'note' ? saveLatest.current() : accepted;
    }
    const target = live.current;
    if (!target) return true;
    if (kind !== 'note' && !target.text.trim()) return false;
    const content = { title: target.title || '', body: target.text, tags: [] };
    if (kind === 'note' && !content.title.trim() && !content.body.trim() && !target.baseVersionId) return true;
    const run = async () => {
      assertAccountScope(scope);
      if (kind === 'note') {
        // A locally acknowledged revision already owns its exact draft/base.
        // Its next queued save can commit while the provider refreshes its view;
        // the store still checks scope, draft version and entry generation.
        if (!writing || (writing.status !== 'ready' && !(writing.status === 'refreshing' && target.draftVersion))) throw new Error('Your notes are still opening. Try again.');
        const saved = writing.history.find(entry => entry.id === target.id);
        // Old quick-capture buffers predate inline autosave.
        const baseVersionId = target.baseVersionId === undefined ? saved?.versionId || null : target.baseVersionId;
        const baseGeneration = target.baseGeneration ?? saved?.generation ?? 0;
        if (saved && saved.content.body === content.body && saved.content.title === content.title) return;
        let attempt = operation.current;
        if (!attempt || attempt.id !== target.id || attempt.text !== target.text || attempt.title !== content.title) {
          const earlier = writing.drafts.find(item => item.entryId === target.id);
          attempt = { id: target.id, text: target.text, title: content.title, draft: {
            owner: writing.owner, operationId: crypto.randomUUID(), at: new Date().toISOString(), type: 'write-draft',
            expectedDraftVersion: target.draftVersion ?? earlier?.version ?? 0,
            draft: { id: target.draftId || earlier?.id || target.id, entryId: target.id, kind: 'note', startedAt: target.startedAt,
              attribution: { ...writingAttribution(target.startedAt, Intl.DateTimeFormat().resolvedOptions().timeZone), day: target.day, occurrenceAt: null },
              source: null, content, baseVersionId, baseGeneration },
          } };
          operation.current = attempt;
        }
        if (!attempt.save && attempt.draft.type === 'write-draft') {
          const receipt = await writing.commit(attempt.draft);
          if (receipt.outcome !== 'drafted' || !receipt.draftVersion) throw new Error('Your text is kept. Open Notes to review any competing copy, then try again.');
          attempt.save = { owner: writing.owner, operationId: crypto.randomUUID(), at: new Date().toISOString(), type: 'save', draft: { ...attempt.draft.draft, version: receipt.draftVersion } };
        }
        const receipt = await writing.commit(attempt.save!);
        if (!['saved', 'unchanged'].includes(receipt.outcome)) throw new Error('Your text is kept. Open Notes to review any competing copy, then try again.');
        assertAccountScope(scope);
        if (live.current?.id === target.id) {
          const next = { ...live.current, baseVersionId: receipt.versionId, baseGeneration: receipt.generation, draftId: receipt.draftId || target.id, draftVersion: receipt.draftVersion || target.draftVersion };
          // Acceptance survives recovery-buffer cleanup/storage failure.
          try { keep(next); } catch { publish(next); }
        }
        operation.current = null;
      } else {
        if (kind === 'task') {
          await saveRoutineItem({ id: 'routine-' + target.id, kind: 'task', action: target.text.trim(), cue: '', identity: '', mode: 'once', days: 1, startDay: target.day });
        } else {
          const id = 'block-' + target.id;
          const existing = state.days[target.day]?.timeBlocks.find(block => block.id === id);
          if (!existing) {
            const slot = state.days[target.day]?.timeBlocks.find(block => block.start === String(target.hour ?? hour).padStart(2, '0') + ':00');
            await saveHomeLog(id, target.text.trim(), target.day, target.hour ?? hour!, slot?.id, true);
          }
        }
        assertAccountScope(scope);
        try { keep(null); } catch { publish(null); }
      }
    };
    if (mounted.current) { setBusy(true); setError(''); }
    const result = run().then(() => true).catch(cause => {
      if (mounted.current) setError(cause instanceof Error ? cause.message : 'Could not save. Try again.');
      return false;
    }).finally(() => {
      pending.current = null;
      if (mounted.current) {
        setBusy(false);
        if (kind !== 'note') fields.current?.querySelector<HTMLTextAreaElement>('[data-creation-focus]')?.focus({ preventScroll: true });
      }
    });
    pending.current = result;
    const accepted = await result;
    if (accepted && kind === 'note' && live.current && (live.current.text !== target.text || live.current.title !== target.title)) return saveLatest.current();
    return accepted;
  }
  async function close() {
    if (kind === 'note') {
      if (!await saveLatest.current()) return;
      try { keep(null); } catch { setError('Could not finish this note. Your text is kept. Try again.'); return; }
    } else {
      if (pending.current) return;
      try { keep(live.current); } catch { setError('Could not keep this draft. Your text is still here. Try again.'); return; }
    }
    hourPopup.current?.hidePopover();
    onClose?.();
  }
  return <form ref={fields} className="os-day-capture os-day-inline-capture" aria-label={'Quick ' + kind}
    onSubmit={event => { event.preventDefault(); if (kind === 'note') void close(); else void save(); }}
    onCompositionStart={() => { composing.current = true; if (timer.current) clearTimeout(timer.current); }}
    onCompositionEnd={() => { composing.current = false; schedule(); }}
    onKeyDown={event => { if (event.key === 'Escape' && !composing.current && !choosingTime) { event.stopPropagation(); void close(); } }}
    aria-busy={busy}>
    <header className="os-capture-header">
      {kind !== 'note' && <button type="button" aria-label="Close entry" disabled={busy} onClick={() => void close()}>×</button>}
    {kind === 'log' && <><button type="button" aria-label="Choose Log hour" aria-expanded={choosingTime} disabled={busy} onClick={event => { const anchor = event.currentTarget.getBoundingClientRect(); const panel = hourPopup.current!; panel.style.left = `${Math.max(8, Math.min(innerWidth - 192, anchor.right - 184))}px`; panel.style.top = `${anchor.top > 224 ? anchor.top - 216 : anchor.bottom + 8}px`; panel.showPopover(); setChoosingTime(true); }}>{(destinationHour ?? 0) % 12 || 12} {(destinationHour ?? 0) < 12 ? 'AM' : 'PM'}</button><div ref={hourPopup} popover="auto" onToggle={event => { if (!event.currentTarget.matches(':popover-open')) setChoosingTime(false); }} className="os-time-picker os-log-hour-panel">{choosingTime && <><fieldset disabled={busy} className="os-time-wheels" aria-label="Log hour"><Wheel label="Hour" options={Array.from({ length: 12 }, (_, i) => String(i + 1))} value={String((destinationHour ?? 0) % 12 || 12)} answered onChoose={value => change(draft?.text || '', '', Number(value) % 12 + ((destinationHour ?? 0) >= 12 ? 12 : 0))} /><Wheel label="AM/PM" options={['AM', 'PM']} wrap={false} value={(destinationHour ?? 0) < 12 ? 'AM' : 'PM'} answered onChoose={value => change(draft?.text || '', '', (destinationHour ?? 0) % 12 + (value === 'PM' ? 12 : 0))} /></fieldset><button type="button" onClick={() => hourPopup.current?.hidePopover()}>Done</button></>}</div></>}
    </header>
    {kind === 'note' && <textarea data-os-padded-editor className="os-quick-note-title" aria-label="Title" placeholder="Title" rows={1} value={draft?.title || ''} onChange={event => change(live.current?.text || '', event.target.value)} />}
    <textarea data-creation-focus data-os-padded-editor id={'quick-' + kind} aria-label={kind === 'note' ? 'Body' : kind === 'task' ? 'Task' : 'Activity'} rows={1} value={draft?.text || ''} readOnly={busy && kind !== 'note'} maxLength={kind === 'task' ? 240 : kind === 'log' ? 60 : undefined}
      onKeyDown={event => { if (kind !== 'note' && event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) { event.preventDefault(); void save(); } }}
      onChange={event => change(event.target.value)} placeholder={kind === 'note' ? 'Write something to remember' : kind === 'task' ? 'What would you like to do?' : 'What are you doing?'} />
    {error && <p role="alert">{error}</p>}
    <div className="os-day-actions">
      {kind === 'note' ? <><button type="submit">Done</button>{error && <button type="button" onClick={() => void save()}>Try again</button>}</>
        : <button type="submit" disabled={busy || !draft?.text.trim()}>{error ? 'Try again' : 'Add'}</button>}
    </div>
  </form>;
}
