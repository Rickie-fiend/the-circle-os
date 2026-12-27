"use client";
import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import type { TodayTool } from './today-previews';
import {useCircleState} from '../circle-os-shell';
const tools: [TodayTool, string][] = [['note', 'Notes'], ['thoughts', 'Deep Thoughts'], ['routine', 'Routine'], ['protocol', 'Protocol'], ['log', 'Log'], ['week', 'Week']];
export function ToolShortcuts({ onOpen }: { onOpen: (tool: TodayTool, button: HTMLButtonElement) => void }) {
  const {timetableEnabled}=useCircleState();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    function outside(event: PointerEvent) { if (!root.current?.contains(event.target as Node)) setOpen(false); }
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, [open]);
  return <div ref={root} className="os-today-shortcuts" onKeyDown={event => { if (event.key === 'Escape') { setOpen(false); trigger.current?.focus(); } }}>
    <button ref={trigger} type="button" className="os-content-glass os-tools-trigger" aria-label="Open tools" aria-expanded={open} onClick={() => setOpen(!open)}><span aria-hidden="true">⋯</span></button>
    {open && <nav className="os-content-glass" aria-label="Tools">{tools.map(([tool, name]) => <button type="button" key={tool} onClick={() => { setOpen(false); if (trigger.current) onOpen(tool, trigger.current); }}>{tool==='log'&&timetableEnabled?'Timetable':name}</button>)}<button type="button" onClick={()=>{setOpen(false);router.push('/os/history');}}>History</button></nav>}
  </div>;
}
