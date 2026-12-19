"use client";
import { useLayoutEffect, useRef, useState, type MouseEvent } from 'react';
import { useCircleState } from '../circle-os-shell';
import { dayItems, shiftDay } from './day-model.js';
import { dayLabel } from './day-rail';
import { weekStartKey } from '../week-app-model.js';
import { useDevicePreference } from './device-preferences';
import { WeekTaskPanel } from './week-task-panel';
import { CreativeButton } from '../button-engine';
import { VisibilityIcon } from '../visibility-icon';
export type WeekPlannerProps = { weekKey: string; onWeek: (key: string) => void; onDay: (day: string) => void; onPreviousGoals: () => void; menuOpen?: boolean; onMenuClose?: () => void; onHistory?: (event: MouseEvent<HTMLButtonElement>) => void };

export function WeekPlanner({ weekKey, onWeek, onDay, onPreviousGoals, menuOpen, onMenuClose, onHistory }: WeekPlannerProps) {
  const { state, dateKey } = useCircleState();
  const [expanded, setExpanded] = useState<string[]>([]);
  const [panel, setPanel] = useState<{ day: string; id?: string } | null>(null);
  const [filterRaw, saveFilters] = useDevicePreference('circle-os-week-visibility-v1');
  const defaults = { tasks: true, habits: false, unfinished: true, completed: false };
  let filters = defaults;
  try { const saved = JSON.parse(filterRaw); filters = Object.fromEntries(Object.entries(defaults).map(([key, value]) => [key, typeof saved?.[key] === 'boolean' ? saved[key] : value])) as typeof defaults; } catch { /* First visit. */ }
  const [error, setError] = useState('');
  const menu = useRef<HTMLDivElement>(null);
  const menuTrigger = useRef<HTMLButtonElement | null>(null);
  useLayoutEffect(() => {
    const popup = menu.current;
    if (!menuOpen || !popup) return;
    const frame = popup.closest('.os-week-overview')!;
    menuTrigger.current = frame.querySelector('button[aria-label="Week display options"]');
    function position() {
      const rect = frame.getBoundingClientRect();
      popup!.style.right = `${Math.max(8, innerWidth - rect.right + 24)}px`;
      popup!.style.top = `${Math.max(8, Math.min(rect.top + 68, innerHeight - popup!.getBoundingClientRect().height - 8))}px`;
    }
    popup.showPopover(); position();
    window.addEventListener('resize', position);
    window.addEventListener('scroll', position, true);
    return () => { window.removeEventListener('resize', position); window.removeEventListener('scroll', position, true); if (popup.matches(':popover-open')) popup.hidePopover(); };
  }, [menuOpen]);
  function show(next: typeof defaults) { try { saveFilters(JSON.stringify(next)); } catch { setError('Could not keep these display settings. Try again.'); } }
  const days = Array.from({ length: 7 }, (_, index) => shiftDay(weekKey, index));
  function changeWeek(key: string) { setExpanded([]); onWeek(key); onMenuClose?.(); }
  function toggle(day: string) { setExpanded(current => current.includes(day) ? current.filter(key => key !== day) : [...current, day]); }
  return <div className="os-week-planner">
    <div className="os-day-week-controls"><button type="button" aria-label="Previous planning week" onClick={() => changeWeek(shiftDay(weekKey, -7))}>‹</button><span>{dayLabel(weekKey, { month: 'short', day: 'numeric' })}–{dayLabel(days[6], { month: 'short', day: 'numeric' })}</span><button type="button" aria-label="Next planning week" onClick={() => changeWeek(shiftDay(weekKey, 7))}>›</button></div>
    {menuOpen && <div ref={menu} popover="auto" className="os-week-options os-content-glass os-content-glass-window" role="group" aria-label="Week display options" onToggle={event => { if (!event.currentTarget.matches(':popover-open')) onMenuClose?.(); }} onKeyDown={event => { if (event.key === 'Escape') { onMenuClose?.(); menuTrigger.current?.focus({ preventScroll: true }); } }}>
      <button className="os-week-menu-action" type="button" onClick={event => { onMenuClose?.(); onHistory?.(event); }}>History</button>
      {weekKey !== weekStartKey(dateKey) && <button className="os-week-menu-action" type="button" aria-label="Return to this week" onClick={() => changeWeek(weekStartKey(dateKey))}>This week</button>}
      <hr />
      <div className="os-week-filter-group"><button className="os-week-menu-action" type="button" onClick={() => show({ tasks: true, habits: true, unfinished: true, completed: true })}>Show all</button>
      {(['tasks', 'habits', 'unfinished', 'completed'] as const).map(key => <button key={key} type="button" aria-pressed={filters[key]} onClick={() => show({ ...filters, [key]: !filters[key] })}><span aria-hidden="true"><VisibilityIcon visible={filters[key]} /></span> {key[0].toUpperCase() + key.slice(1)}</button>)}
      </div>
    </div>}
    {days.some(day => dayItems(state, day, dateKey).length > 0) && !days.some(day => dayItems(state, day, dateKey).some(item => filters[item.kind === 'task' ? 'tasks' : 'habits'] && filters[item.checked ? 'completed' : 'unfinished'])) && <div className="os-week-filter-empty">Nothing matches these filters. <button type="button" onClick={() => show({ tasks: true, habits: true, unfinished: true, completed: true })}>Show all</button></div>}
    <div aria-label="Week overview">{days.map(day => {
      const items = dayItems(state, day, dateKey).filter(item => !item.overdue || item.plannedDay === day);
      const visible = items.filter(item => filters[item.kind === 'task' ? 'tasks' : 'habits'] && filters[item.checked ? 'completed' : 'unfinished']).sort((a, b) => Number(a.checked) - Number(b.checked));
      const full = expanded.includes(day);
      return <section className="os-week-plan-day" key={day} aria-label={dayLabel(day, { weekday: 'long', month: 'long', day: 'numeric' })}>
        <button className="os-week-day-heading" type="button" aria-current={day === dateKey ? 'date' : undefined} aria-label={'Open ' + day + ' in Today'} onClick={() => onDay(day)}>{dayLabel(day, { weekday: 'short' })} {Number(day.slice(-2))}</button>
        <div className="os-week-plan-items">{(full ? visible : visible.slice(0, 3)).map(item => <div key={item.kind + '-' + item.id} className={item.kind === 'habit' ? 'os-week-plan-habit' : ''}>
          {item.kind === 'task' && !item.checked && day >= dateKey ? <button type="button" onClick={() => { if (item.linked) onPreviousGoals(); else setPanel({ id: item.id, day: item.plannedDay || day }); }}>{item.text}</button> : <span>{item.checked ? '✓ ' : ''}{item.text}</span>}
        </div>)}
        {!full && visible.length > 3 && <button className="os-week-more" type="button" aria-label={'Show all items for ' + day} onClick={() => toggle(day)}>+{visible.length - 3} more</button>}
        </div>
      </section>;
    })}</div>
    <CreativeButton className="os-week-create" styleId="default" sizing="content" keepMountedOnSuccess type="button" onClick={() => setPanel({ day: dateKey >= weekKey && dateKey <= days[6] ? dateKey : weekKey < dateKey ? dateKey : weekKey })}>+ Add task</CreativeButton>
    {panel && <WeekTaskPanel key={panel.id || 'new'} initialDay={panel.day} taskId={panel.id} onClose={() => setPanel(null)} onSaved={day => { show({ ...filters, tasks: true, unfinished: true }); onWeek(weekStartKey(day)); setExpanded(current => [...new Set([...current, day])]); }} />}
    {error && <p role="alert">{error}</p>}
  </div>;
}
