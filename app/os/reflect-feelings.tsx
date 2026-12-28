"use client";
import { useContext, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { ImprintFeeling } from './imprint-setup-store';
import { getAccountScope } from './account-scope';
import { useCircleState } from './circle-os-shell';
import { savedSetupFeeling, weekStartKey, shiftDateKey, feelingDayMoments, feelingTimeLabel, type FeelingJournalMoment } from './feeling-history-model.js';
import { changeFeelingDraft, prepareFeeling, acceptFeeling, type FeelingLedger, type FeelingDraft } from './feeling-model.js';
import { sizeTextAreaToContent } from './text-area-size';
import { feelingTransaction } from './feeling-store';
import {watchReflect} from './reflect-sync-events';
import { PageLayout, SwipeSession } from './app-session';
import { RoutineHeaderButton } from './routine-controls';
import { CreativeButton } from './button-engine';
import { FeelingDial } from '../onboarding-preview/feeling-dial';
import '../onboarding-preview/onboarding-preview.css';
import './reflect-feelings.css';
import './day-cells.css';
import { weekRangeLabel, WeekArrow, CurrentWeekIcon } from './week-date-controls';

const dateLabel = (day: string) => new Date(day+'T12:00:00').toLocaleDateString('en',{day:'numeric',month:'short',year:'numeric'});
const blank = ():FeelingDraft => ({id:crypto.randomUUID(),value:null,note:''});
function JournalMoment({moment}:{moment:FeelingJournalMoment}) {
  return <article className="os-feelings-moment" aria-label={`Feeling ${moment.value} of 10, ${moment.day ? dateLabel(moment.day) : 'Date not recorded'}`}>
    <div className="os-feelings-moment-heading"><span className="os-feelings-score"><strong>{moment.value}</strong> / 10</span><span className="os-feelings-time">{feelingTimeLabel(moment)}</span></div>
    {moment.note && <p className="os-feelings-note">{moment.note}</p>}
    {!moment.day && <p className="os-feelings-undated">Date not recorded</p>}
  </article>;
}
export function ReflectFeelings() {
  const {dateKey}=useCircleState();
  return <FeelingWeek key={getAccountScope().epoch} today={dateKey}/>;
}
function FeelingWeek({today}:{today:string}) {
  const source=useContext(ImprintFeeling),scope=getAccountScope(),current=weekStartKey(today);
  const [page,setPage]=useState(0),[browsed,setBrowsed]=useState<string|null>(null),[selected,setSelected]=useState<string|null>(null);
  const [ledger,setLedger]=useState<FeelingLedger|null>(null),[draft,setDraft]=useState<FeelingDraft|null>(null),[noteOpen,setNoteOpen]=useState(false);
  const [error,setError]=useState(''),[busy,setBusy]=useState(false);
  const [draftFailed,setDraftFailed]=useState(false);
  const base=useRef<FeelingLedger|null>(null),queue=useRef<Promise<void>>(Promise.resolve()),blocked=useRef(false),saving=useRef(false),alive=useRef(true);
  const noteEditor=useRef<HTMLTextAreaElement>(null);
  const dayStrip=useRef<HTMLElement>(null);
  useEffect(()=>watchReflect(scope,()=>{void feelingTransaction(scope).then(next=>{if(alive.current)setLedger(next);}).catch(()=>{});}),[scope]);
  const dayDrag=useRef<{x:number;left:number;moved:boolean}|null>(null);
  useEffect(()=>{
    const strip=dayStrip.current;
    if(!strip)return;
    const reveal=()=>{const button=strip.querySelector<HTMLButtonElement>('[aria-pressed="true"]');if(button)strip.scrollLeft=button.offsetLeft-(strip.clientWidth-button.offsetWidth)/2;};
    reveal();const observer=new ResizeObserver(reveal);observer.observe(strip);
    return()=>observer.disconnect();
  },[selected,browsed,today,ledger,page,source.status]);
  useLayoutEffect(()=>{if(noteEditor.current)sizeTextAreaToContent(noteEditor.current);},[draft?.note,noteOpen,page]);
  useEffect(()=>{
    alive.current=true;
    feelingTransaction(scope).then(next=>{if(alive.current){base.current=next;setLedger(next);setDraft(next.draft || blank());setNoteOpen(!!next.draft?.note);}}).catch(()=>{if(alive.current)setError('Couldn’t load your check-ins.');});
    return()=>{alive.current=false;};
  },[scope]);
  async function reload() {
    try {const next=await feelingTransaction(scope);if(!alive.current)return;base.current=next;blocked.current=false;setDraftFailed(false);queue.current=Promise.resolve();setLedger(next);setDraft(next.draft || blank());setNoteOpen(!!next.draft?.note);setError('');} catch {if(alive.current)setError('Couldn’t load your check-ins.');}
  }
  function edit(value:number|null,note:string) {
    if(!draft || saving.current)return;
    const next:FeelingDraft={id:draft.pending?crypto.randomUUID():draft.id,value,note,pending:null};
    setDraft(next);
    queue.current=queue.current.then(async()=>{
      if(blocked.current || !base.current)throw Error('Draft could not be saved. Try again.');
      const accepted=await feelingTransaction(scope,state=>changeFeelingDraft(state,base.current!.revision,next));
      base.current=accepted;if(alive.current){setLedger(accepted);setError('');}
    }).catch(problem=>{blocked.current=true;if(alive.current){setDraftFailed(true);setError(problem instanceof Error?problem.message:'Draft could not be saved. Try again.');}});
  }
  async function retryDraft() {
    if(!draft || !base.current || saving.current)return;
    blocked.current=false;setDraftFailed(false);edit(draft.value,draft.note);
  }
  async function back() {
    await queue.current;
    if(!alive.current || blocked.current)return;
    setPage(0);
  }
  async function save() {
    if(saving.current || !draft || draft.value===null)return;
    saving.current=true;setBusy(true);setError('');
    try {
      await queue.current;if(blocked.current || !base.current)throw Error('Draft could not be saved. Try again.');
      const prepared=await feelingTransaction(scope,state=>prepareFeeling(state,base.current!.revision,new Date().toISOString(),Intl.DateTimeFormat().resolvedOptions().timeZone));
      base.current=prepared;
      if(alive.current){setLedger(prepared);setDraft(prepared.draft);}
      const moment=prepared.draft!.pending!;
      const accepted=await feelingTransaction(scope,state=>acceptFeeling(state,moment));
      base.current=accepted;
      if(alive.current){setLedger(accepted);setDraft(blank());setNoteOpen(false);setBrowsed(null);setSelected(moment.day>=current && moment.day<=shiftDateKey(current,6)?moment.day:null);setPage(0);}
    } catch(problem) {if(alive.current)setError(problem instanceof Error?problem.message:'Couldn’t save check-in. Try again.');}
    finally {saving.current=false;if(alive.current)setBusy(false);}
  }
  const week=browsed || current,end=shiftDateKey(week,6),setup=savedSetupFeeling(source.draft);
  const points:Array<{id:string;value:number;note:string;day:string|null;at:string|null;timeZone:string|null}>=[
    ...(setup?[{...setup,id:'onboarding',note:''}]:[]),...Object.values(ledger?.moments || {})
  ];
  const selectedDay=selected && selected>=week && selected<=end ? selected : (browsed?week:today),dayMoments=feelingDayMoments(points,selectedDay);
  function move(day:string|null){const next=day?shiftDateKey(selectedDay,day<week?-7:7):null;setBrowsed(day);setSelected(next && next>today?today:next);}
  const readError=!ledger && !!error;
  return <section className="os-reflect-section" aria-label="Feelings">
    <h2>Feelings</h2>
    <SwipeSession className="os-reflect-session os-reflect-panel os-feelings-session" label="Feelings Pages" index={page} maxIndex={1} availableIndices={[0,1]}
      onIndexChange={index=>{if(!busy && ledger){if(index===0)void back();else setPage(1);}}}>
      <PageLayout key="history" className="os-feelings-preview" theme="dark" placement="content-flow" footerNavigation={<RoutineHeaderButton disabled={!ledger || busy} onClick={()=>setPage(1)}>Check in</RoutineHeaderButton>}>
        <div className="os-page-main os-feelings">
          <nav className="os-feelings-period" aria-label="Feeling week">
            <button type="button" aria-label="Previous feeling week" onClick={()=>move(shiftDateKey(week,-7))}><WeekArrow/></button>
            <div className="os-feelings-range"><span>{weekRangeLabel(week,end)}</span>{week!==current && <button type="button" aria-label="This week" onClick={()=>move(null)}><CurrentWeekIcon/></button>}</div>
            <button type="button" aria-label="Next feeling week" disabled={week>=current} onClick={()=>move(shiftDateKey(week,7))}><WeekArrow next/></button>
          </nav>
          {readError || source.status==='error' ? <div role="alert"><p>Couldn’t load your check-ins.</p><button type="button" onClick={()=>{void reload();source.retry?.();}}>Try again</button></div> : !ledger || source.status==='loading' ? <p role="status">Loading check-ins…</p> : <>
            <nav ref={dayStrip} className="os-feelings-days" aria-label="Feeling day"
              onPointerDown={event=>{event.stopPropagation();if(event.button===0)dayDrag.current={x:event.clientX,left:event.currentTarget.scrollLeft,moved:false};}}
              onPointerMove={event=>{event.stopPropagation();const drag=dayDrag.current;if(drag&&event.buttons){const dx=event.clientX-drag.x;if(Math.abs(dx)>6){drag.moved=true;event.currentTarget.setPointerCapture(event.pointerId);event.currentTarget.scrollLeft=drag.left-dx;}}}}
              onPointerUp={event=>{event.stopPropagation();if(event.currentTarget.hasPointerCapture(event.pointerId))event.currentTarget.releasePointerCapture(event.pointerId);}}
              onPointerCancel={event=>{event.stopPropagation();dayDrag.current=null;}}
              onClickCapture={event=>{if(event.detail>0 && dayDrag.current?.moved){event.preventDefault();event.stopPropagation();}dayDrag.current=null;}}>
              {Array.from({length:7},(_,i)=>{
                const day=shiftDateKey(week,i),hasMoments=points.some(point=>point.day===day);
                return <button type="button" key={day} disabled={day>today} aria-label={dateLabel(day)} aria-pressed={selectedDay===day} aria-current={day===today?'date':undefined} onClick={()=>setSelected(day)}>
                  <span aria-hidden="true">{new Date(day+'T12:00:00Z').toLocaleDateString('en-US',{weekday:'short',timeZone:'UTC'})}</span><strong aria-hidden="true">{Number(day.slice(-2))}</strong><i aria-hidden="true"/>
                  {hasMoments && <span className="os-feelings-sr-only">Has check-ins</span>}
                </button>;
              })}
            </nav>
            <div className="os-feelings-journal" role="region" aria-label={`Check-ins for ${dateLabel(selectedDay)}`}>
              {dayMoments.length?dayMoments.map(moment=><JournalMoment key={moment.id} moment={moment}/>):<p className="os-feelings-empty">No check-ins</p>}
            </div>
            {feelingDayMoments(points,null).map(moment=><JournalMoment key={moment.id} moment={moment}/>)}
          </>}
        </div>
      </PageLayout>
      <PageLayout key="checkin" className="os-feelings-checkin" theme="dark" placement="content-flow" headerLeft={<RoutineHeaderButton disabled={busy} onClick={()=>void back()}>Back</RoutineHeaderButton>} heading={<h2>How do you feel right now?</h2>}
        footerNavigation={<CreativeButton type="button" styleId="default" sizing="content" keepMountedOnSuccess className="os-reflect-action os-page-primary-action" disabled={busy || !draft || draft.value===null || draftFailed} onClick={()=>void save()}>Save</CreativeButton>}>
        <div className="os-page-main os-feelings-composer" aria-busy={busy}>
          <fieldset disabled={busy || !draft}><FeelingDial value={draft?.value ?? null} onChange={value=>edit(value,draft?.note || '')} active={page===1} appearance="quiet-orbit"/></fieldset>
          </div>
          <div className="os-page-sub os-feelings-note-area">
            {!noteOpen ? <button type="button" disabled={busy || !draft} className="os-feelings-note-toggle" onClick={()=>{flushSync(()=>setNoteOpen(true));noteEditor.current?.focus();}}>Add a note</button> : <div className="os-feelings-note-field"><textarea aria-label="Note — optional" disabled={busy || !draft} ref={noteEditor} value={draft?.note || ''} onChange={event=>edit(draft?.value ?? null,event.target.value)}/></div>}
          {error && <div role="alert"><p>{error}</p>{draftFailed && <><button type="button" onClick={()=>void retryDraft()}>Try again</button><button type="button" onClick={()=>void reload()}>Use saved draft</button></>}</div>}
        </div>
      </PageLayout>
    </SwipeSession>
  </section>;
}
