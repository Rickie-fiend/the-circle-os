"use client";

import { weekStartKey } from '../week-app-model.js';
import { shiftDay } from './day-model.js';
import { useLayoutEffect, useRef } from 'react';

import { dayLabel, weekRangeLabel, WeekArrow, CurrentWeekIcon } from '../week-date-controls';
import './day-rail.css';
import '../day-cells.css';
export { dayLabel } from '../week-date-controls';

export function DayRail({ selected, today, onSelect, onWeek, rangeLabel = 'Open Week' }: { selected: string; today: string; onSelect: (day: string) => void; onWeek: (button: HTMLButtonElement) => void; rangeLabel?: string }) {
  const monday = weekStartKey(selected);
  const rail = useRef<HTMLDivElement>(null);
  const drag = useRef<{x:number;left:number;moved:boolean}|null>(null);
  useLayoutEffect(()=>{
    const strip=rail.current;
    if(!strip)return;
    function wheel(event:WheelEvent){
      event.stopPropagation();
      if(!strip||Math.abs(event.deltaX)<=Math.abs(event.deltaY))return;
      event.preventDefault();
      const unit=event.deltaMode===1?16:event.deltaMode===2?strip.clientWidth:1;
      strip.scrollLeft+=event.deltaX*unit;
    }
    strip.addEventListener('wheel',wheel,{passive:false});
    return()=>strip.removeEventListener('wheel',wheel);
  },[]);
  useLayoutEffect(() => {
    const strip = rail.current;
    const chosen = strip?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (strip && chosen) strip.scrollLeft = chosen.offsetLeft - strip.offsetLeft - (strip.clientWidth - chosen.offsetWidth) / 2;
  }, [selected]);
  return <div className="os-day-navigation">
    <div className="os-day-week-controls"><button type="button" aria-label="Previous week" onClick={() => onSelect(shiftDay(selected, -7))}><WeekArrow/></button>
      <div className="os-day-range-group"><button type="button" className="os-day-range" aria-label={rangeLabel} onClick={event => onWeek(event.currentTarget)}>{weekRangeLabel(monday,shiftDay(monday,6))}</button>
      {monday !== weekStartKey(today) && <button className="os-day-return-inline" type="button" aria-label="Return to today" onClick={() => onSelect(today)}><CurrentWeekIcon/></button>}
      </div>
      <button type="button" aria-label="Next week" onClick={() => onSelect(shiftDay(selected, 7))}><WeekArrow next/></button></div>
    <div ref={rail} className="os-day-rail" role="group" aria-label="Select a day"
      onPointerDown={event=>{event.stopPropagation();if(event.button===0)drag.current={x:event.clientX,left:event.currentTarget.scrollLeft,moved:false};}}
      onPointerMove={event=>{event.stopPropagation();const active=drag.current;if(!active||!event.buttons)return;const delta=event.clientX-active.x;if(Math.abs(delta)>6){active.moved=true;event.currentTarget.setPointerCapture(event.pointerId);event.currentTarget.scrollLeft=active.left-delta;}}}
      onPointerUp={event=>{event.stopPropagation();if(event.currentTarget.hasPointerCapture(event.pointerId))event.currentTarget.releasePointerCapture(event.pointerId);}}
      onPointerCancel={event=>{event.stopPropagation();drag.current=null;}}
      onClickCapture={event=>{if(event.detail>0&&drag.current?.moved){event.preventDefault();event.stopPropagation();}drag.current=null;}}>
      {Array.from({ length: 7 }, (_, index) => shiftDay(monday, index)).map(day => <button key={day} type="button" aria-label={dayLabel(day)} aria-pressed={day === selected} aria-current={day === today ? 'date' : undefined}
        onClick={() => onSelect(day)}><span>{dayLabel(day, { weekday: 'short' })}</span><strong>{Number(day.slice(-2))}</strong><i aria-hidden="true" /></button>)}
    </div>
  </div>;
}
