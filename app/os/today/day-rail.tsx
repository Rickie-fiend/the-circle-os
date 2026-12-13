"use client";

import { weekStartKey } from '../week-app-model.js';
import { shiftDay } from './day-model.js';
import { useLayoutEffect, useRef } from 'react';

export const dayLabel = (day: string, options: Intl.DateTimeFormatOptions = { weekday: 'long', month: 'long', day: 'numeric' }) => new Date(`${day}T12:00:00Z`).toLocaleDateString('en-US', { ...options, timeZone: 'UTC' });

export function DayRail({ selected, today, onSelect, onWeek }: { selected: string; today: string; onSelect: (day: string) => void; onWeek: (button: HTMLButtonElement) => void }) {
  const monday = weekStartKey(selected);
  const rail = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const strip = rail.current;
    const chosen = strip?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (strip && chosen) strip.scrollLeft = chosen.offsetLeft - strip.offsetLeft - (strip.clientWidth - chosen.offsetWidth) / 2;
  }, [selected]);
  return <div className="os-day-navigation">
    <div className="os-day-week-controls"><button type="button" aria-label="Previous week" onClick={() => onSelect(shiftDay(selected, -7))}><svg aria-hidden="true" width="8" height="16" viewBox="0 0 8 16"><path d="M7 1 .75 8 7 15" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /></svg></button>
      <div className="os-day-range-group"><button type="button" className="os-day-range" aria-label="Open Week" onClick={event => onWeek(event.currentTarget)}>{dayLabel(monday, { month: 'short', day: 'numeric' })} – {dayLabel(shiftDay(monday, 6), { month: 'short', day: 'numeric', year: 'numeric' })}</button>
      {monday !== weekStartKey(today) && <button className="os-day-return-inline" type="button" aria-label="Return to today" onClick={() => onSelect(today)}><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M7 2v6m10-6v6M3 11h18" /><circle cx="12" cy="16" r="1.5" fill="currentColor" /></svg></button>}
      </div>
      <button type="button" aria-label="Next week" onClick={() => onSelect(shiftDay(selected, 7))}><svg aria-hidden="true" width="8" height="16" viewBox="0 0 8 16"><path d="M1 1 7.25 8 1 15" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /></svg></button></div>
    <div ref={rail} className="os-day-rail" role="group" aria-label="Select a day">
      {Array.from({ length: 7 }, (_, index) => shiftDay(monday, index)).map(day => <button key={day} type="button" aria-label={dayLabel(day)} aria-pressed={day === selected} aria-current={day === today ? 'date' : undefined}
        onClick={() => onSelect(day)}><span>{dayLabel(day, { weekday: 'short' })}</span><strong>{Number(day.slice(-2))}</strong><i aria-hidden="true" /></button>)}
    </div>
  </div>;
}
