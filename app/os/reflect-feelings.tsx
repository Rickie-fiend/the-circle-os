"use client";
import { useContext, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ImprintFeeling } from './imprint-setup-store';
import { getAccountScope } from './account-scope';
import { useCircleState } from './circle-os-shell';
import { savedSetupFeeling, weekStartKey, shiftDateKey } from './feeling-history-model.js';
import { changeFeelingDraft, prepareFeeling, acceptFeeling, type FeelingLedger, type FeelingDraft } from './feeling-model.js';
import { sizeTextAreaToContent } from './text-area-size';
import { feelingTransaction } from './feeling-store';
import { PageLayout, SwipeSession } from './app-session';
import { RoutineHeaderButton } from './routine-controls';
import { CreativeButton } from './button-engine';
import { FeelingDial } from '../onboarding-preview/feeling-dial';
import '../onboarding-preview/onboarding-preview.css';
import './reflect-feelings.css';
import { weekRangeLabel, WeekArrow, CurrentWeekIcon } from './week-date-controls';

const dateLabel = (day: string) => new Date(day+'T12:00:00').toLocaleDateString('en',{day:'numeric',month:'short',year:'numeric'});
const blank = ():FeelingDraft => ({id:crypto.randomUUID(),value:null,note:''});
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
      if(alive.current){setLedger(accepted);setDraft(blank());setNoteOpen(false);setBrowsed(null);setSelected(`${moment.day}:${moment.value}`);setPage(0);}
    } catch(problem) {if(alive.current)setError(problem instanceof Error?problem.message:'Couldn’t save check-in. Try again.');}
    finally {saving.current=false;if(alive.current)setBusy(false);}
  }
  const week=browsed || current,end=shiftDateKey(week,6),setup=savedSetupFeeling(source.draft);
  const points:Array<{id:string;value:number;note:string;day:string|null;at:string|null;timeZone:string|null}>=[
    ...(setup?[{...setup,id:'onboarding',note:''}]:[]),...Object.values(ledger?.moments || {})
  ];
  const visible=points.filter(point=>point.day && point.day>=week && point.day<=end);
  function move(day:string|null){setBrowsed(day);setSelected(null);}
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
            <div className="os-feelings-chart" aria-label="Feelings from 0 to 10">
              <div className="os-feelings-axis" aria-hidden="true"><span>10</span><span>5</span><span>0</span></div>
              {!visible.length && <p className="os-feelings-empty">No check-ins</p>}
                <div className="os-feelings-days">{Array.from({length:7},(_,i)=>{
                const day=shiftDateKey(week,i),dayPoints=visible.filter(p=>p.day===day),values=[...new Set(dayPoints.map(p=>p.value))];
                return <div className="os-feelings-day" key={day}><div className="os-feelings-track">{values.map(value=><button key={value} type="button" className="os-feelings-point" style={{bottom:value*10+'%'}} aria-label={'Feeling '+value+' of 10, '+dateLabel(day)} aria-pressed={selected===`${day}:${value}`} onClick={()=>setSelected(selected===`${day}:${value}`?null:`${day}:${value}`)}><span/>{selected===`${day}:${value}` && <output className="os-feelings-value" aria-live="polite">{value}</output>}</button>)}</div><span><span aria-label={new Date(day+'T12:00:00').toLocaleDateString('en',{weekday:'long'})}>{['M','T','W','T','F','S','S'][i]}</span></span></div>;
              })}</div>
            </div>
            {points.filter(point=>!point.day).map(point=><p key={point.id}>{point.value} / 10 · Date not recorded</p>)}
          </>}
        </div>
      </PageLayout>
      <PageLayout key="checkin" className="os-feelings-checkin" theme="dark" placement="content-flow" headerLeft={<RoutineHeaderButton disabled={busy} onClick={()=>void back()}>Back</RoutineHeaderButton>} heading={<h2>How do you feel right now?</h2>}
        footerNavigation={<CreativeButton type="button" styleId="default" sizing="content" keepMountedOnSuccess className="os-reflect-action os-page-primary-action" disabled={busy || !draft || draft.value===null || draftFailed} onClick={()=>void save()}>Save</CreativeButton>}>
        <div className="os-page-main os-feelings-composer" aria-busy={busy}>
          <fieldset disabled={busy || !draft}><FeelingDial value={draft?.value ?? null} onChange={value=>edit(value,draft?.note || '')} active={page===1} appearance="quiet-orbit"/></fieldset>
          </div>
          <div className="os-page-sub os-feelings-note-area">
            {!noteOpen ? <button type="button" disabled={busy || !draft} className="os-feelings-note-toggle" onClick={()=>setNoteOpen(true)}>Add a note</button> : <label className="os-feelings-note-field">Note — optional<textarea disabled={busy || !draft} ref={noteEditor} value={draft?.note || ''} onChange={event=>edit(draft?.value ?? null,event.target.value)}/></label>}
          {error && <div role="alert"><p>{error}</p>{draftFailed && <><button type="button" onClick={()=>void retryDraft()}>Try again</button><button type="button" onClick={()=>void reload()}>Use saved draft</button></>}</div>}
        </div>
      </PageLayout>
    </SwipeSession>
  </section>;
}
