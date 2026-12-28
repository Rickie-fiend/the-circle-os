"use client";

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useCircleState } from '../circle-os-shell';
import { useWriting } from '../writing-provider';
import { CreativeButton } from '../button-engine';
import type { TodayTool } from './today-previews';
import { dayItems, routineDayItems, selectDayNote } from './day-model.js';
import { useRoutineClock } from '../use-routine-clock';
import { DayRail, dayLabel } from './day-rail';
import { DayCapture } from './day-capture';
import { NoteActions } from './note-actions';
import { InlineItem } from './inline-item';
import { ToolShortcuts } from './tool-shortcuts';
import { TodayProtocol } from './today-protocol';
import { TodaySectionTitle } from './section-title';
import { NOTE_PIN_KEY, useDevicePreference } from './device-preferences';
import './today.css';
import {TimetablePreview} from '../timetable-page';

export function TodayDashboard({ selected, onSelect, hidden, onOpen, onNote, onLog, onStartProtocol }: {
  selected: string; onSelect: (day: string) => void; hidden: boolean;
  onOpen: (tool: TodayTool, button: HTMLButtonElement) => void;
  onNote: (id: string, button: HTMLButtonElement) => void;
  onLog: (day: string, button: HTMLButtonElement) => void;
  onStartProtocol: (button: HTMLButtonElement) => void;
}) {
  const { state, dateKey, ready, toggleRoutineHabit, changeTaskCompletion, setOccurrenceCompletion, timetableError, timetableEnabled } = useCircleState();
  const routineClock=useRoutineClock();
  const [checkError,setCheckError]=useState('');
  const writing = useWriting();
  const [pinned, setPinned] = useDevicePreference(NOTE_PIN_KEY);
  const [capture, setCapture] = useState<'task' | 'note' | 'log' | null>(null);
  const previousCapture = useRef(capture);
  const dashboard = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (!capture && previousCapture.current) {
      const name = previousCapture.current === 'task' ? '+ Add task' : previousCapture.current === 'note' ? '+ New note' : '+ Add activity';
      dashboard.current?.querySelector<HTMLButtonElement>('button[aria-label="' + name + '"]')?.focus({ preventScroll: true });
    }
    previousCapture.current = capture;
  }, [capture]);
  const [all, setAll] = useState(false);
  const [settling, setSettling] = useState<string[]>([]);
  const [now, setNow] = useState(() => new Date());
  useEffect(() => { const timer = setInterval(() => setNow(new Date()), 1000); return () => clearInterval(timer); }, []);
  useEffect(() => {
    if (pinned && writing?.status === 'ready' && writing.trash.some(entry => entry.id === pinned)) {
      try { setPinned(''); } catch { /* Keep the fallback readable if storage is unavailable. */ }
    }
  }, [pinned, writing, setPinned]);
  const items = ready ? (timetableEnabled?routineDayItems(state,selected,dateKey,routineClock):dayItems(state,selected,dateKey)) : [];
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
        onClick={async () => {
          setCheckError('');
          const key = `${item.kind}-${item.id}`;
          if (!item.checked && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
            setSettling(previous => [...previous, key]);
            window.setTimeout(() => setSettling(previous => previous.filter(value => value !== key)), 300);
          }
          try {
            if(item.planId)await setOccurrenceCompletion({kind:item.kind,itemId:item.id,planId:item.planId,day:item.plannedDay||selected},!item.checked,item.linked?'week':'routine');
            else if (item.kind === 'habit') toggleRoutineHabit(item.id, !item.checked);
            else changeTaskCompletion(item.id, !item.checked, item.linked ? 'week' : 'routine');
          }catch(cause){setCheckError(cause instanceof Error?cause.message:'Could not save. Try again.');}
        }} />
      <InlineItem item={item} editable={(item.planId?(item.plannedDay||selected):selected) >= dateKey && !item.checked} />
    </div>;
  }
  return <div ref={dashboard} className="os-today-dashboard" hidden={hidden} aria-label="Selected day">
    {(timetableError||checkError) && <p role="alert">{timetableError||checkError}</p>}
    <DayRail selected={selected} today={dateKey} onSelect={onSelect} onWeek={button => onOpen('week', button)} />
    {!ready ? <p role="status">Opening your day…</p> : <>
      <section className="os-day-group" aria-label="Tasks and habits">
        <TodaySectionTitle title={timetableEnabled?'Routine':'Tasks & habits'} onOpen={button => onOpen('routine',button)} />
        <div className="os-day-section os-content-glass">
        {open.length ? (all ? open : open.slice(0, 5)).map(row) : <p className="os-day-empty">{done.length ? 'All done for this day.' : 'Nothing planned.'}</p>}
        {open.length > 5 && <button type="button" onClick={() => setAll(!all)}>{all ? 'Show less' : `Show all ${open.length}`}</button>}
        {done.length > 0 && <details className="os-day-done"><summary>Done · {done.length}</summary>{done.map(row)}</details>}
        {selected >= dateKey && capture !== 'task' && <button className="os-day-add" type="button" aria-label="+ Add task" onClick={() => setCapture('task')}><span aria-hidden="true">+</span></button>}
        {capture === 'task' && <DayCapture key={writing?.owner || 'legacy'} kind="task" day={selected} onClose={() => setCapture(value => value === 'task' ? null : value)} />}
        </div>
      </section>
      {timetableEnabled && <section className="os-day-group" aria-label="Timetable">
        <TodaySectionTitle title="Timetable" onOpen={button => onLog(selected, button)}/>
        <div className="os-day-section os-content-glass"><TimetablePreview day={selected} onDay={onSelect}/></div>
      </section>}
      <TodayProtocol key={selected} day={selected} onOpen={button => onOpen('protocol',button)} onStart={onStartProtocol} />
      <section className="os-day-group" aria-label="Note">
        <TodaySectionTitle title="Note" onOpen={button => onOpen('note',button)} />
        <div className="os-day-section os-content-glass">
        {capture === 'note' ? null : note ? <NoteActions entryId={note.id} disabled={writing?.status !== 'ready'} onOpen={button => onNote(note.id, button)}>
          <button type="button" className="os-day-note-preview" onClick={event => onNote(note.id, event.currentTarget)} disabled={writing?.status !== 'ready'}>
            {note.content.title.trim() && <strong>{note.content.title}</strong>}<span>{note.content.body}</span>
            <small>{note.id === pinned ? 'Pinned · ' : ''}{dayLabel(note.attribution.day, { month: 'short', day: 'numeric', year: 'numeric' })}</small>
          </button>
        </NoteActions> : writing?.status === 'error' ? <div role="alert"><p>Couldn’t open your notes.</p><button type="button" onClick={() => void writing.refresh()}>Try again</button></div> : <p className="os-day-empty">{writing?.status === 'loading' || writing?.status === 'refreshing' ? 'Opening your notes…' : 'Write something to remember.'}</p>}
        {capture !== 'note' && (writing ? <button className="os-day-add" type="button" aria-label="+ New note" disabled={writing.status !== 'ready'} onClick={() => setCapture('note')}><span aria-hidden="true">+</span></button> : <button type="button" onClick={event => onOpen('note', event.currentTarget)}>Open Notes</button>)}
        {capture === 'note' && <DayCapture key={writing?.owner || 'legacy'} kind="note" day={selected} onClose={() => setCapture(value => value === 'note' ? null : value)} />}
        </div>
      </section>
      {!timetableEnabled && selected <= dateKey && <section className="os-day-group" aria-label="Log">
        <TodaySectionTitle title="Log" onOpen={button => onLog(selected,button)} />
        <div className="os-day-section os-content-glass">
        {hours.length ? hours.map(time => {
          const block = blocks.find(item => item.start === time);
          const isNow = current && Number(time.slice(0, 2)) === hour;
          return <div className="os-day-hour" key={time}><time aria-current={isNow ? 'time' : undefined}>{time}</time>
            {block ? <button type="button" onClick={event => onLog(selected, event.currentTarget)}>{block.title || block.activity || block.moments?.find(text => text.trim()) || block.note}</button> : <span>—</span>}</div>;
        }) : <p className="os-day-empty">Nothing recorded in Log.</p>}
        {current && capture !== 'log' && <button className="os-day-add" type="button" aria-label="+ Add activity" onClick={() => setCapture('log')}><span aria-hidden="true">+</span></button>}
        {capture === 'log' && <DayCapture key={writing?.owner || 'legacy'} kind="log" day={selected} hour={hour} onClose={() => setCapture(value => value === 'log' ? null : value)} />}
        </div>
      </section>}
    </>}
    {!capture && <ToolShortcuts onOpen={(tool, button) => tool === 'log' ? onLog(selected, button) : onOpen(tool, button)} />}
  </div>;
}
