'use client';

import {useId, useRef, useState} from 'react';
import {PageLayout} from './app-session';
import {CreativeButton} from './button-engine';
import {useCircleState} from './circle-os-shell';
import {CreationPanel} from './creation-panel';
import {RoutineHeaderButton, RoutineSwipeCue} from './routine-controls';
import {RoutinePlanEditor, TimetableConflicts, type Row} from './routine-day-view';
import {dayItems, shiftDay} from './today/day-model';
import {DayRail, dayLabel} from './today/day-rail';
import {planMinute, planVersionForDay, validPlanDay} from './timetable-model';
import {WeekArrow} from './week-date-controls';
import './today/today.css';
import './timetable-page.css';

function displayTime(value: string) {
  const [hour, minute] = value.split(':').map(Number);
  return `${hour % 12 || 12}:${String(minute).padStart(2, '0')} ${hour < 12 ? 'AM' : 'PM'}`;
}

function TimetableEntries({day, preview = false, onSaved}: {day: string; preview?: boolean; onSaved?: (day: string) => void}) {
  const {state, dateKey, setOccurrenceCompletion} = useCircleState();
  const [editing, setEditing] = useState<Row | null | undefined>();
  const [more, setMore] = useState(false);
  const [error, setError] = useState('');
  const opener = useRef<HTMLElement | null>(null);
  const rows: Row[] = dayItems(state, day, dateKey)
    .filter(item => item.kind === 'task' && Boolean(item.plannedStart))
    .map(item => ({...item, day, start: item.plannedStart!, end: item.plannedEnd ?? null}))
    .sort((a, b) => planMinute(a.start!) - planMinute(b.start!) || a.text.localeCompare(b.text));
  const visible = preview && !more ? rows.slice(0, 3) : rows;
  const hours = new Map<string, Row[]>();
  for (const row of visible) {
    const hour = row.start!.slice(0, 2);
    hours.set(hour, [...(hours.get(hour) || []), row]);
  }
  function edit(item: Row | null, button: HTMLElement) {
    opener.current = button;
    setEditing(item);
  }
  function close() {
    setEditing(undefined);
    requestAnimationFrame(() => {
      const target = opener.current?.isConnected ? opener.current : document.querySelector<HTMLElement>(preview ? '.os-today-dashboard .os-timetable-add' : '.os-timetable-page .os-timetable-add');
      target?.focus({preventScroll: true});
    });
  }
  async function check(item: Row) {
    setError('');
    try {
      await setOccurrenceCompletion({kind: 'task', itemId: item.id, day, planId: item.planId}, !item.checked, item.linked ? 'week' : 'routine');
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not save. Try again.');
    }
  }
  function entry(item: Row) {
    return <div className="os-plan-row os-timetable-entry" key={item.id}>
      <button type="button" className="os-plan-copy" disabled={item.checked || (!item.planId && day < dateKey)} onClick={event => edit(item, event.currentTarget)}>
        <time>{displayTime(item.start!)}{item.end ? ` – ${displayTime(item.end)}` : ''}</time>
        <span>{item.text}</span>
      </button>
      <CreativeButton type="button" className="os-row-tick os-row-tick-task" role="habit" styleId="soft-clay" release="latch" keepMountedOnSuccess
        aria-label={`${item.checked ? 'Undo' : 'Complete'}: ${item.text}`} aria-pressed={item.checked} disabled={day !== dateKey} onClick={() => void check(item)}/>
    </div>;
  }
  return <div className={`os-timetable-agenda${preview ? ' os-timetable-preview' : ''}`}>
    {!preview && <TimetableConflicts/>}
    <div className="os-timetable-entries">
      {preview ? visible.map(entry) : [...hours].map(([hour, items]) => items.length === 1 ? entry(items[0]) :
        <details className="os-timetable-hour" key={hour}>
          <summary><time>{displayTime(`${hour}:00`)}</time><span>{items.length} tasks</span><span aria-hidden="true">+</span></summary>
          {items.map(entry)}
        </details>)}
      {!rows.length && <p className="os-day-empty">Nothing scheduled.</p>}
      {!preview && state.routinePlans?.filter(plan => plan.kind === 'task' && plan.exceptions[day]?.movedTo).map(plan =>
        <p className="os-timetable-receipt" key={plan.id}>{plan.exceptions[day].action || planVersionForDay(plan, day)?.action} · Moved to {dayLabel(plan.exceptions[day].movedTo!, {month: 'short', day: 'numeric'})}</p>)}
    </div>
    {preview && rows.length > 3 && <button type="button" className="os-plan-disclosure" aria-expanded={more} onClick={() => setMore(!more)}>{more ? 'Show less' : `More · ${rows.length - 3}`}</button>}
    {error && <p role="alert">{error}</p>}
    {day >= dateKey && <button type="button" className="os-day-add os-timetable-add" aria-label="Add timed task" onClick={event => edit(null, event.currentTarget)}><span aria-hidden="true">+</span></button>}
    {editing !== undefined && <RoutinePlanEditor day={day} item={editing} taskOnly requireTime onClose={close} onSaved={onSaved}/>}
  </div>;
}

function MonthCalendar({selected, onSelect, onClose}: {selected: string; onSelect: (day: string) => void; onClose: () => void}) {
  const titleId = useId();
  const [month, setMonth] = useState(selected.slice(0, 7) + '-01');
  const [closing, setClosing] = useState(false);
  const chosen = useRef<string | null>(null);
  const first = shiftDay(month, -new Date(`${month}T12:00:00Z`).getUTCDay());
  const nextMonth = new Date(`${month}T12:00:00Z`);
  nextMonth.setUTCMonth(nextMonth.getUTCMonth() + 1);
  const days = Math.ceil((new Date(nextMonth.getTime() - 86400000).getUTCDate() +
    new Date(`${month}T12:00:00Z`).getUTCDay()) / 7) * 7;
  function move(offset: number) {
    const date = new Date(`${month}T12:00:00Z`);
    date.setUTCMonth(date.getUTCMonth() + offset);
    setMonth(date.toISOString().slice(0, 10));
  }
  return <CreationPanel labelledBy={titleId} closing={closing} onDismiss={() => setClosing(true)} onClose={() => {if (chosen.current) onSelect(chosen.current); onClose();}}>
    <div className="os-timetable-calendar">
      <header><h2 id={titleId}>{dayLabel(month, {month: 'long', year: 'numeric'})}</h2><button type="button" aria-label="Close calendar" onClick={() => setClosing(true)}>×</button></header>
      <div className="os-timetable-month-controls"><button type="button" aria-label="Previous month" onClick={() => move(-1)}><WeekArrow/></button><button type="button" aria-label="Next month" onClick={() => move(1)}><WeekArrow next/></button></div>
      <div className="os-timetable-month-grid" role="group" aria-label="Choose a date">
        {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(name => <span key={name}>{name}</span>)}
        {Array.from({length: days}, (_, index) => shiftDay(first, index)).map(day => <button type="button" key={day} aria-label={dayLabel(day, {weekday: 'long', month: 'long', day: 'numeric', year: 'numeric'})} aria-pressed={day === selected} data-other-month={day.slice(0, 7) !== month.slice(0, 7)} onClick={() => {chosen.current = day; setClosing(true);}}>{Number(day.slice(-2))}</button>)}
      </div>
    </div>
  </CreationPanel>;
}

export function TimetablePreview({day, onDay}: {day: string; onDay: (day: string) => void}) {
  return <TimetableEntries key={day} day={day} preview onSaved={onDay}/>;
}

export function TimetablePage({day: requestedDay, onDay, onBack, onWeek}: {day: string; onDay: (day: string) => void; onBack: () => void; onWeek: () => void}) {
  const {dateKey} = useCircleState();
  const day = validPlanDay(requestedDay) ? requestedDay : dateKey;
  const [calendar, setCalendar] = useState(false);
  const rangeOpener = useRef<HTMLButtonElement | null>(null);
  return <PageLayout className="os-timetable-page" headerLeft={<RoutineHeaderButton className="os-card-label" onClick={onBack}>Back</RoutineHeaderButton>} placement="content-flow" theme="dark" footer={<RoutineSwipeCue label="Week" onClick={onWeek}/> }>
    <DayRail selected={day} today={dateKey} onSelect={onDay} rangeLabel="Open calendar" onWeek={button => {rangeOpener.current = button; setCalendar(true);}}/>
    <TimetableEntries key={day} day={day} onSaved={onDay}/>
    {calendar && <MonthCalendar selected={day} onSelect={onDay} onClose={() => {setCalendar(false); requestAnimationFrame(() => rangeOpener.current?.focus({preventScroll: true}));}}/>}
  </PageLayout>;
}
