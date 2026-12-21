"use client";

import { weekStartKey } from '../week-app-model.js';
import { shiftDay } from './day-model.js';
import { useLayoutEffect, useRef } from 'react';

import { dayLabel, weekRangeLabel, WeekArrow, CurrentWeekIcon } from '../week-date-controls';
export { dayLabel } from '../week-date-controls';

export function DayRail({ selected, today, onSelect, onWeek }: { selected: string; today: string; onSelect: (day: string) => void; onWeek: (button: HTMLButtonElement) => void }) {
  const monday = weekStartKey(selected);
  const rail = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const strip = rail.current;
    const chosen = strip?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (strip && chosen) strip.scrollLeft = chosen.offsetLeft - strip.offsetLeft - (strip.clientWidth - chosen.offsetWidth) / 2;
  }, [selected]);
  return <div className="os-day-navigation">
    <div className="os-day-week-controls"><button type="button" aria-label="Previous week" onClick={() => onSelect(shiftDay(selected, -7))}><WeekArrow/></button>
      <div className="os-day-range-group"><button type="button" className="os-day-range" aria-label="Open Week" onClick={event => onWeek(event.currentTarget)}>{weekRangeLabel(monday,shiftDay(monday,6))}</button>
      {monday !== weekStartKey(today) && <button className="os-day-return-inline" type="button" aria-label="Return to today" onClick={() => onSelect(today)}><CurrentWeekIcon/></button>}
      </div>
      <button type="button" aria-label="Next week" onClick={() => onSelect(shiftDay(selected, 7))}><WeekArrow next/></button></div>
    <div ref={rail} className="os-day-rail" role="group" aria-label="Select a day">
      {Array.from({ length: 7 }, (_, index) => shiftDay(monday, index)).map(day => <button key={day} type="button" aria-label={dayLabel(day)} aria-pressed={day === selected} aria-current={day === today ? 'date' : undefined}
        onClick={() => onSelect(day)}><span>{dayLabel(day, { weekday: 'short' })}</span><strong>{Number(day.slice(-2))}</strong><i aria-hidden="true" /></button>)}
    </div>
  </div>;
}
