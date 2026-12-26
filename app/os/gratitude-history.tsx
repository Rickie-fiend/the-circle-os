"use client";
import {useLayoutEffect,useRef,useState,useSyncExternalStore} from 'react';
import type {GratitudeLedger} from './gratitude-model.js';
import {periodDays,movePeriod,historyMarks,trailContours,trailPoint,type GratitudeScale,type GratitudeMark} from './gratitude-history-model.js';
import {GratitudeScrub} from './gratitude-scrub';
import {dayLabel,weekRangeLabel,WeekArrow,CurrentWeekIcon} from './week-date-controls';
import {getDateKey} from './circle-os-model.js';
import {RoutineHeaderButton} from './routine-controls';
import {PageLayout} from './app-session';
import {momentClock} from './gratitude-history-model.js';
import {gratitudeSavedNote} from './gratitude-model.js';
import {ReflectNoteCopies} from './reflect-note-copies';

const serverDay=()=>'';
const subscribeDay=(notify:()=>void)=>{const timer=setInterval(notify,30000);window.addEventListener('focus',notify);return()=>{clearInterval(timer);window.removeEventListener('focus',notify);};};

export function GratitudeHistory({ledger,active,onBack,onAddNote}:{ledger:GratitudeLedger|null;active:boolean;onBack:()=>void;onAddNote:(id:string)=>void}) {
  const today=useSyncExternalStore(subscribeDay,getDateKey,serverDay),[scale,setScale]=useState<GratitudeScale>('Week');
  const [anchors,setAnchors]=useState<Record<GratitudeScale,string|null>>({Month:null,Week:null,Day:null});
  const [selection,setSelected]=useState<GratitudeMark|null>(null),[width,setWidth]=useState(268);
  const drawing=useRef<HTMLDivElement>(null);
  const [reading,setReading]=useState<GratitudeMark|null>(null);
  useLayoutEffect(()=>{if(!drawing.current)return;const observer=new ResizeObserver(([entry])=>{if(entry.contentRect.width>0)setWidth(entry.contentRect.width);});observer.observe(drawing.current);return()=>observer.disconnect();},[today]);
  if(!today)return <PageLayout className="os-gratitude-history" theme="dark" placement="content-flow"><p className="os-page-main" role="status">Loading moments…</p></PageLayout>;
  const anchor=anchors[scale]||today,days=periodDays(scale,anchor),current=periodDays(scale,today)[0],marks=historyMarks(ledger?.moments||{},scale,anchor,width),selected=marks.find(mark=>mark.id===selection?.id)||null;
  function change(next:GratitudeScale){setScale(next);setSelected(null);setReading(null);}
  function move(direction:number){setAnchors(a=>({...a,[scale]:movePeriod(scale,anchor,direction)}));setSelected(null);setReading(null);}
  function openDay(day:string){setAnchors(a=>({...a,Day:day}));change('Day');}
  const title=scale==='Week'?weekRangeLabel(days[0],days[6]):dayLabel(scale==='Month'?days[0]:anchor,scale==='Month'?{month:'long',year:'numeric'}:{month:'short',day:'numeric',year:'numeric'});
  const readingMark=marks.find(mark=>mark.id===reading?.id);
  const entries=selected&&readingMark?Object.values(ledger?.moments||{}).filter(moment=>moment.day===readingMark.day&&(scale==='Month'?!!ledger&&!!gratitudeSavedNote(ledger,moment.id):momentClock(moment).label===readingMark.label)).sort((a,b)=>a.at.localeCompare(b.at)||a.id.localeCompare(b.id)):[];
  return <PageLayout className="os-gratitude-history" theme="dark" placement="content-flow" headerLeft={<RoutineHeaderButton aria-label="Back to gratitude" onClick={onBack}>Back</RoutineHeaderButton>}>
    <div className="os-page-main">
      <nav className="os-gratitude-period" aria-label="Gratitude period"><button type="button" aria-label="Previous gratitude period" onClick={()=>move(-1)}><WeekArrow/></button><div><span>{title}</span>{days[0]!==current&&<button type="button" aria-label="Current gratitude period" onClick={()=>{setAnchors(a=>({...a,[scale]:null}));setSelected(null);}}><CurrentWeekIcon/></button>}</div><button type="button" disabled={days[0]>=current} aria-label="Next gratitude period" onClick={()=>move(1)}><WeekArrow next/></button></nav>
      <nav className="os-gratitude-scales" aria-label="Gratitude time view">{(['Month','Week','Day'] as const).map(view=><button key={view} type="button" aria-pressed={scale===view} onClick={()=>change(view)}>{view}</button>)}</nav>
      {!!entries.length&&ledger&&<div className="os-gratitude-note-entries">{entries.map(moment=><article key={moment.id} aria-label="Gratitude moment">{(ledger.cloud?.[moment.id]?.head.notes.length||0)>1?<ReflectNoteCopies id={moment.id} entry={ledger.cloud![moment.id]} text={gratitudeSavedNote(ledger,moment.id)?.text||''}/>:gratitudeSavedNote(ledger,moment.id)?<p>{gratitudeSavedNote(ledger,moment.id)!.text}</p>:<button type="button" onClick={()=>onAddNote(moment.id)}>Add a note</button>}{!ledger.notes?.[moment.id]&&!!ledger.drafts?.[moment.id]?.text.trim()&&!!gratitudeSavedNote(ledger,moment.id)&&<button type="button" onClick={()=>onAddNote(moment.id)}>Continue note</button>}</article>)}</div>}
      <div ref={drawing} className={`os-gratitude-drawing is-${scale.toLowerCase()}`} aria-label={`${scale} gratitude moments`}>
        {scale==='Month'&&<><svg viewBox={`0 0 ${width} 308`} aria-hidden="true">{trailContours(width).map(c=><path key={c.level} d={c.path} fill="none" stroke="currentColor" opacity={c.level===0?.65:Math.abs(c.level)===1?.25:.1} strokeWidth={c.level===0?1:.75}/>)}</svg><span className="os-gratitude-end" style={{left:trailPoint(0,width).x,top:0}}>1</span><span className="os-gratitude-end" style={{left:trailPoint(1,width).x,bottom:0}}>{days.length}</span></>}
        {scale==='Week'&&days.map((day,i)=><div key={day} className="os-gratitude-lane"><button type="button" aria-label={`Open gratitude for ${dayLabel(day)}`} onClick={()=>openDay(day)}>{['M','T','W','T','F','S','S'][i]}</button><span/></div>)}
        {scale==='Day'&&<><svg viewBox={`0 0 ${width} 308`} aria-hidden="true"><circle cx={width/2} cy={154} r={Math.min(width,308)*.37} fill="none" stroke="currentColor" strokeWidth="1.5"/></svg><span className="os-gratitude-centre" role="status">{selected?.label}</span></>}
        {marks.map(mark=><i key={mark.id} data-gratitude-mark={mark.id} className={`os-gratitude-dot${selected?.id===mark.id?' is-selected':''}`} style={{left:mark.x,top:mark.y}} aria-hidden="true"/>)}
        {scale==='Week'?days.map((day,i)=><GratitudeScrub key={`Week:${day}`} marks={marks.filter(mark=>mark.day===day)} selected={selected} active={active} label={`Select gratitude time for ${dayLabel(day)}`} rect={{left:44,top:i*44,width:width-44,height:44}} valueText={mark=>mark.label} onSelect={setSelected} onCommit={setReading}/>):<GratitudeScrub key={`${scale}:${anchor}`} marks={marks} selected={selected} active={active} label={scale==='Month'?'Select gratitude date':'Select gratitude time'} rect={{left:0,top:0,width,height:308}} valueText={mark=>scale==='Month'?dayLabel(mark.day):mark.label} onSelect={setSelected} onCommit={setReading}/>}
        {scale==='Week'&&selected&&<span role="status" className="os-gratitude-time" style={{left:Math.max(34,Math.min(width-34,selected.x)),top:selected.y-27}}>{selected.label}</span>}
        {ledger&&!marks.length&&<span className="os-gratitude-no-moments">No moments</span>}
      </div>
      <div className="os-gratitude-selection">{scale==='Month'&&selected&&<button type="button" onClick={()=>openDay(selected.day)}>{dayLabel(selected.day,{month:'short',day:'numeric'})}<span aria-hidden="true"> ›</span></button>}</div>
    </div>
  </PageLayout>;
}
