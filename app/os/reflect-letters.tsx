"use client";
import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from 'react';
import { useRouter } from 'next/navigation';
import { PageLayout, SwipeSession } from './app-session';
import { useAppBack } from './app-back';
import { CreativeButton } from './button-engine';
import { RoutineHeaderButton } from './routine-controls';
import { Feedback } from './feedback-bar';
import { useLetters } from './letters-provider';
import { futureLetterDate, hasLetterWords, letterDue, localDate, newLetterDraft, openLetter, pendingLetter, sealLetter, writeLetterDraft, type LetterDraft, type LetterLedger } from './letter-model.js';
import { sizeTextAreaToContent } from './text-area-size';
import './reflect-letters.css';

const dateLabel=(day:string)=>new Date(day+'T12:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});
function LetterAction({label,onClick,disabled=false}:{label:string;onClick:(event:MouseEvent<HTMLButtonElement>)=>void;disabled?:boolean}) {
  return <CreativeButton type="button" styleId="default" sizing="content" keepMountedOnSuccess className="os-page-primary-action os-reflect-action" disabled={disabled} onClick={onClick}>{label}</CreativeButton>;
}
export function ReflectLetters({onActiveChange}:{onActiveChange:(active:boolean)=>void}) {
  const letters=useLetters();
  return letters?<LetterPages key="letters" {...letters} onActiveChange={onActiveChange}/>:null;
}
function LetterPages({ledger,now,error:loadError,run,onActiveChange}:{ledger:LetterLedger|null;now:Date|null;error:string;run:(update?:(state:LetterLedger)=>LetterLedger)=>Promise<LetterLedger>;onActiveChange:(active:boolean)=>void}) {
  const [active,setActive]=useState(false),[draft,setDraft]=useState<LetterDraft|null>(null),[selected,setSelected]=useState<string|null>(null);
  const [busy,setBusy]=useState(false),[error,setError]=useState(''),[dateOpen,setDateOpen]=useState(false);
  const [draftFailed,setDraftFailed]=useState(false);
  const [readingFromCollection,setReadingFromCollection]=useState(false);
  const [failedOpen,setFailedOpen]=useState<string|null>(null);
  const back=useAppBack<'writing'|'confirm'|'collection'|'reading'>('writing');
  const queue=useRef<Promise<void>>(Promise.resolve()),base=useRef<LetterLedger|null>(null),failed=useRef(false),saving=useRef(false),alive=useRef(true);
  const title=useRef<HTMLTextAreaElement>(null),body=useRef<HTMLTextAreaElement>(null),trigger=useRef<HTMLButtonElement|null>(null),scroll=useRef(0),detailBack=useRef<HTMLDivElement>(null);
  const section=useRef<HTMLElement>(null);
  const router=useRouter();
  useEffect(()=>{alive.current=true;return()=>{alive.current=false;};},[]);
  useLayoutEffect(()=>{if(title.current)sizeTextAreaToContent(title.current);if(body.current)sizeTextAreaToContent(body.current);},[draft,active,back.side]);
  const pending=ledger && pendingLetter(ledger),received=Object.values(ledger?.letters||{}).filter(l=>l.openedAt).sort((a,b)=>b.startedAt.localeCompare(a.startedAt));
  const ready=!!(pending && now && letterDue(pending,now));
  function activate(side:typeof back.side,source?:HTMLButtonElement) {
    if(source && !active){trigger.current=source;scroll.current=window.scrollY;}
    back.reset(side);setActive(true);onActiveChange(true);setError('');setDateOpen(false);
  }
  useLayoutEffect(()=>{
    if(active){window.scrollTo({top:0,behavior:'instant'});if(back.side==='writing')body.current?.focus({preventScroll:true});else detailBack.current?.querySelector('button')?.focus({preventScroll:true});}
  },[active,back.side]);
  function edit(next:LetterDraft) {
    setDraft(next);
    queue.current=queue.current.then(async()=>{
      if(failed.current || !base.current)throw Error('Your draft could not be saved. Try again before leaving.');
      const result=await run(state=>writeLetterDraft(state,base.current!.revision,next,new Date().toISOString()));
      base.current=result;
      if(alive.current)setError('');
    }).catch(problem=>{failed.current=true;if(alive.current){setDraftFailed(true);setError(problem instanceof Error?problem.message:'Couldn’t save your draft.');}});
  }
  async function finish(){
    await queue.current;if(!alive.current || failed.current || saving.current)return;
    setActive(false);onActiveChange(false);setDateOpen(false);
    requestAnimationFrame(()=>{const target=trigger.current?.isConnected?trigger.current:section.current?.querySelector<HTMLButtonElement>('.os-letters-entry button') || document.querySelector<HTMLButtonElement>('.os-mirror .os-reflect-row');target?.focus({preventScroll:true});window.scrollTo({top:scroll.current,behavior:'instant'});});
  }
  async function retry(){
    if(!draft)return;
    await queue.current;failed.current=false;setDraftFailed(false);edit(draft);
  }
  async function chooseSaved(){
    try{const result=await run();base.current=result;failed.current=false;setDraftFailed(false);setDraft(result.draft||newLetterDraft(crypto.randomUUID()));setError('');}catch{/* Shared error stays actionable. */}
  }
  async function confirm(event:MouseEvent<HTMLButtonElement>){
    const source=event.currentTarget;
    if(!draft || saving.current)return;
    await queue.current;if(failed.current || !alive.current)return;
    if(draft.date<=localDate()){setError('Choose a future date.');return;}
    back.flip('confirm',undefined,source);
  }
  async function seal(){
    if(!draft || saving.current)return;saving.current=true;setBusy(true);
    try{await queue.current;if(failed.current)throw Error('Save your draft before sealing.');await run(state=>sealLetter(state,draft));if(alive.current){setDraft(null);setError('');saving.current=false;await finish();}}
    catch(problem){if(alive.current)setError(problem instanceof Error?problem.message:'Couldn’t seal your letter. Try again.');}
    finally{saving.current=false;if(alive.current)setBusy(false);}
  }
  async function open(id:string,event?:MouseEvent<HTMLButtonElement>){
    const source=event?.currentTarget;
    if(saving.current || back.flipping)return;saving.current=true;setBusy(true);
    try{await run(state=>openLetter(state,id));if(alive.current){setFailedOpen(null);setError('');setReadingFromCollection(active && back.side==='collection');if(active && back.side!=='reading'){back.flip('reading',()=>setSelected(id),source);}else{setSelected(id);if(!active)activate('reading',source);}}}
    catch(problem){if(alive.current){setFailedOpen(id);setError(problem instanceof Error?problem.message:'Couldn’t open your letter. Try again.');}}
    finally{saving.current=false;if(alive.current)setBusy(false);}
  }
  const openRef=useRef(open);
  useEffect(()=>{openRef.current=open;});
  const requested=useRef<string|null>(null);
  useEffect(()=>{
    const request=(event:Event)=>{const id=(event as CustomEvent<string>).detail;if(id)void openRef.current(id);};
    window.addEventListener('circle-letter-open',request);
    const id=new URLSearchParams(window.location.search).get('letter');
    if(ledger && id && ledger.letters[id] && requested.current!==id){requested.current=id;void openRef.current(id);router.replace('/os/mirror',{scroll:false});}
    return()=>window.removeEventListener('circle-letter-open',request);
  },[ledger,router]);
  const shown=selected && ledger?.letters[selected];
  const message=error || loadError;
  if(!active && ledger && pending && !ready && !received.length)return null;
  return <section ref={section} className={`os-reflect-section os-letters-section${active?' is-detail':''}`} aria-label="Letters through time">
    {!active && <h2>Letters through time</h2>}
    {active && <div className="os-reflect-back" ref={detailBack}><RoutineHeaderButton disabled={busy} onClick={()=>{
      if(back.side==='confirm'){back.flip('writing',undefined,section.current?.querySelector('.os-letters-session'));setError('');}
      else if(back.side==='reading' && readingFromCollection){back.flip('collection',undefined,section.current?.querySelector('.os-letters-session'));}
      else void finish();
    }}>Back</RoutineHeaderButton></div>}
    {!active ? <div className="os-content-glass os-content-glass-window os-letters-entry">
      {!ledger ? <>{loadError?<p>Couldn’t load your letters.</p>:null}{loadError && <RoutineHeaderButton onClick={()=>{void run().catch(()=>{});}}>Try again</RoutineHeaderButton>}</> : <>
        {ready && pending ? <><p>A letter from your past self</p><LetterAction label="Open letter" disabled={busy} onClick={event=>{void open(pending.id,event);}}/></> : !pending && <button type="button" disabled={busy} onClick={event=>{base.current=ledger;failed.current=false;setDraftFailed(false);setDraft(ledger.draft||newLetterDraft(crypto.randomUUID()));activate('writing',event.currentTarget);}}>{ledger.draft?'Continue letter':'Write a letter'}<span aria-hidden="true">›</span></button>}
        {!!received.length && <RoutineHeaderButton onClick={event=>activate('collection',event.currentTarget)}>Received letters</RoutineHeaderButton>}
      </>}
    </div> : <SwipeSession index={0} maxIndex={0} availableIndices={[0]} onIndexChange={()=>{}} className={`os-reflect-session os-letters-session ${back.className}`} label="Letter Pages">
      <PageLayout theme="dark" placement="content-flow" heading={back.side==='confirm'?<h2>Seal this letter until {draft && dateLabel(draft.date)}?</h2>:back.side==='collection'?<h2>Received letters</h2>:undefined}
        footerNavigation={back.side==='writing' && draft?<div className="os-letter-schedule">
          <button type="button" className="os-letter-date" disabled={busy} aria-expanded={dateOpen} onClick={()=>setDateOpen(!dateOpen)}><span className="os-letter-date-label">Open on · {dateLabel(draft.date)}</span><span aria-hidden="true">⌄</span></button>
          {error==='Choose a future date.' && <p className="os-letter-field-error" role="alert">{error}</p>}
          {dateOpen && <div className="os-letter-dates"><div>{[1,6,12].map(months=><button type="button" key={months} onClick={()=>{edit({...draft,date:futureLetterDate(new Date(),months)});setDateOpen(false);}}>{months===12?'1 year':`${months} month${months===1?'':'s'}`}</button>)}</div><label>Choose a date<input type="date" aria-label="Delivery date" value={draft.date} min={futureLetterDate()} onChange={event=>{if(event.target.value)edit({...draft,date:event.target.value});}}/></label></div>}
          <LetterAction label="Seal letter" disabled={busy||!hasLetterWords(draft)||draftFailed} onClick={event=>{void confirm(event);}}/>
        </div>:back.side==='confirm'?<div className="os-letters-actions"><LetterAction label="Seal letter" disabled={busy} onClick={()=>{void seal();}}/><RoutineHeaderButton disabled={busy} onClick={event=>back.flip('writing',undefined,event.currentTarget)}>Keep writing</RoutineHeaderButton></div>:undefined}>
        {back.side==='writing' && draft && <div className="os-page-main os-letter-writing" aria-busy={busy}>
          <textarea ref={title} aria-label="Title, optional" placeholder="Title (optional)" rows={1} value={draft.title} disabled={busy} onChange={event=>edit({...draft,title:event.target.value})}/>
          <textarea ref={body} aria-label="Letter" placeholder="Dear future me," rows={3} value={draft.body} disabled={busy} onChange={event=>edit({...draft,body:event.target.value})}/>
        </div>}
        {back.side==='confirm' && <p className="os-page-main">Until then, you won’t be able to read or change it.</p>}
        {back.side==='reading' && shown && shown.openedAt && <article className="os-page-main os-letter-reading">{shown.title && <h2>{shown.title}</h2>}<time dateTime={shown.writtenDay}>Written {dateLabel(shown.writtenDay)}</time>{shown.body && <p>{shown.body}</p>}</article>}
        {back.side==='collection' && <div className="os-page-main os-letter-collection">{received.map(letter=><button type="button" key={letter.id} onClick={event=>{void open(letter.id,event);}}><span><strong>{letter.title||`Letter from ${dateLabel(letter.writtenDay)}`}</strong><time dateTime={letter.writtenDay}>Written {dateLabel(letter.writtenDay)}</time></span><span aria-hidden="true">›</span></button>)}</div>}
      </PageLayout>
    </SwipeSession>}
    {message && !(back.side==='writing' && error==='Choose a future date.') && <Feedback message={message} action={{label:'Try again',run:()=>{if(failed.current)void retry();else if(failedOpen)void open(failedOpen);else if(back.side==='confirm' && active)void seal();else void run().catch(()=>{});}}}/>}
    {active && draftFailed && <RoutineHeaderButton onClick={()=>{void chooseSaved();}}>Use saved draft</RoutineHeaderButton>}
    {busy && <Feedback tone="progress" message={back.side==='confirm'?'Sealing your letter…':'Opening your letter…'}/>}
  </section>;
}
