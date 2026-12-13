"use client";

import { useEffect, useState } from 'react';
import { useCircleState } from '../circle-os-shell';
import { useWriting } from '../writing-provider';
import { CreativeButton } from '../button-engine';
import type { TodayTool } from './today-previews';
import { dayItems, selectDayNote } from './day-model.js';
import { DayRail, dayLabel } from './day-rail';
import { DayCapture } from './day-capture';
import { NoteActions } from './note-actions';
import { InlineItem } from './inline-item';
import { ToolShortcuts } from './tool-shortcuts';
import { NOTE_PIN_KEY, useDevicePreference } from './device-preferences';
import './today.css';

export function TodayDashboard({ selected, onSelect, hidden, onOpen, onNote, onLog }: {
  selected: string; onSelect: (day: string) => void; hidden: boolean;
  onOpen: (tool: TodayTool, button: HTMLButtonElement) => void;
  onNote: (id: string, button: HTMLButtonElement) => void;
  onLog: (day: string, button: HTMLButtonElement) => void;
}) {
  const { state, dateKey, ready, toggleRoutineHabit, changeTaskCompletion } = useCircleState();
  const writing = useWriting();
  const [pinned, setPinned] = useDevicePreference(NOTE_PIN_KEY);
  const [capture, setCapture] = useState<'task' | 'note' | 'log' | null>(null);
  const [all, setAll] = useState(false);
  const [settling, setSettling] = useState<string[]>([]);
  const [now, setNow] = useState(() => new Date());
  useEffect(() => { const timer = setInterval(() => setNow(new Date()), 1000); return () => clearInterval(timer); }, []);
  useEffect(() => {
    if (pinned && writing?.status === 'ready' && writing.trash.some(entry => entry.id === pinned)) {
      try { setPinned(''); } catch { /* Keep the fallback readable if storage is unavailable. */ }
    }
  }, [pinned, writing, setPinned]);
  const items = ready ? dayItems(state, selected, dateKey) : [];
  const open = items.filter(item => !item.checked || settling.includes(`${item.kind}-${item.id}`));
  const done = items.filter(item => item.checked && !settling.includes(`${item.kind}-${item.id}`));
  const note = selectDayNote(writing?.history || [], selected, pinned);
  const current = selected === dateKey;
  const blocks = (state.days[selected]?.timeBlocks || []).filter(block => (block.title || block.activity || '').trim() || (block.moments || []).some(text => text.trim()) || block.note?.trim());
  const hour = now.getHours();
  const circleHour = hour < 6 ? hour + 24 : hour;
  const currentSlot = `${String(hour).padStart(2, '0')}:00`;
  const recordedHours = blocks.map(block => block.start).sort((a, b) => ((Number(a.slice(0, 2)) + 18) % 24) - ((Number(b.slice(0, 2)) + 18) % 24));
  const hours = current ? [...recordedHours.filter(time => time !== currentSlot && ((Number(time.slice(0, 2)) + 18) % 24) < circleHour - 6).slice(-3), currentSlot] : recordedHours.slice(-4);
  function row(item: typeof items[number]) {
    return <div className={`os-day-item${settling.includes(`${item.kind}-${item.id}`) ? ' is-settling' : ''}`} key={`${item.kind}-${item.id}`}>
      <CreativeButton type="button" className={`os-row-tick os-row-tick-${item.kind}`} role="habit" styleId="soft-clay" release="latch" keepMountedOnSuccess
        aria-label={`${item.checked ? 'Undo' : 'Complete'}: ${item.text}`} aria-pressed={item.checked} disabled={!current}
        onClick={() => {
          const key = `${item.kind}-${item.id}`;
          if (!item.checked && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
            setSettling(previous => [...previous, key]);
            window.setTimeout(() => setSettling(previous => previous.filter(value => value !== key)), 300);
          }
          if (item.kind === 'habit') toggleRoutineHabit(item.id, !item.checked);
          else changeTaskCompletion(item.id, !item.checked, item.linked ? 'week' : 'routine');
        }} />
      <InlineItem item={item} editable={selected >= dateKey && !item.checked} />
    </div>;
  }
  return <div className="os-today-dashboard" hidden={hidden} aria-label="Selected day">
    <DayRail selected={selected} today={dateKey} onSelect={onSelect} onWeek={button => onOpen('week', button)} />
    {!ready ? <p role="status">Opening your day…</p> : <>
      <section className="os-day-section os-content-glass" aria-label="Tasks and habits">
        <div className="os-day-section-title"><h2><button type="button" onClick={event => onOpen('routine', event.currentTarget)}>Tasks & habits</button></h2></div>
        {open.length ? (all ? open : open.slice(0, 5)).map(row) : <p className="os-day-empty">{done.length ? 'All done for this day.' : 'Nothing planned.'}</p>}
        {open.length > 5 && <button type="button" onClick={() => setAll(!all)}>{all ? 'Show less' : `Show all ${open.length}`}</button>}
        {done.length > 0 && <details className="os-day-done"><summary>Done · {done.length}</summary>{done.map(row)}</details>}
        {selected >= dateKey && <button type="button" onClick={() => setCapture('task')}>+ Add task</button>}
        {capture === 'task' && <DayCapture kind="task" day={selected} onClose={() => setCapture(null)} />}
      </section>
      <section className="os-day-section os-content-glass" aria-label="Note">
        <div className="os-day-section-title"><h2><button type="button" onClick={event => onOpen('note', event.currentTarget)}>Note</button></h2></div>
        {note ? <NoteActions entryId={note.id} disabled={writing?.status !== 'ready'} onOpen={button => onNote(note.id, button)}>
          <button type="button" className="os-day-note-preview" onClick={event => onNote(note.id, event.currentTarget)} disabled={writing?.status !== 'ready'}>
            {note.content.title.trim() && <strong>{note.content.title}</strong>}<span>{note.content.body}</span>
            <small>{note.id === pinned ? 'Pinned · ' : ''}{dayLabel(note.attribution.day, { month: 'short', day: 'numeric', year: 'numeric' })}</small>
          </button>
        </NoteActions> : writing?.status === 'error' ? <div role="alert"><p>Couldn’t open your notes.</p><button type="button" onClick={() => void writing.refresh()}>Try again</button></div> : <p className="os-day-empty">{writing?.status === 'loading' || writing?.status === 'refreshing' ? 'Opening your notes…' : 'Write something to remember.'}</p>}
        {writing ? <button type="button" disabled={writing.status !== 'ready'} onClick={() => setCapture('note')}>+ New note</button> : <button type="button" onClick={event => onOpen('note', event.currentTarget)}>Open Notes</button>}
        {capture === 'note' && <DayCapture kind="note" day={selected} onClose={() => setCapture(null)} />}
      </section>
      {selected <= dateKey && <section className="os-day-section os-content-glass" aria-label="Log">
        <div className="os-day-section-title"><h2><button type="button" onClick={event => onLog(selected, event.currentTarget)}>Log</button></h2></div>
        {hours.length ? hours.map(time => {
          const block = blocks.find(item => item.start === time);
          const isNow = current && Number(time.slice(0, 2)) === hour;
          return <div className="os-day-hour" key={time}><time aria-current={isNow ? 'time' : undefined}>{time}</time>
            {block ? <button type="button" onClick={event => onLog(selected, event.currentTarget)}>{block.title || block.activity || block.moments?.find(text => text.trim()) || block.note}</button> : <span>—</span>}</div>;
        }) : <p className="os-day-empty">Nothing recorded in Log.</p>}
        {current && <button type="button" onClick={() => setCapture('log')}>+ Add activity</button>}
        {capture === 'log' && <DayCapture kind="log" day={selected} hour={hour} onClose={() => setCapture(null)} />}
      </section>}
    </>}
    {!capture && <ToolShortcuts onOpen={(tool, button) => tool === 'log' ? onLog(selected, button) : onOpen(tool, button)} />}
  </div>;
}
