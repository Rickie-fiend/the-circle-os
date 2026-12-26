"use client";
import { useEffect, useRef, useState, useSyncExternalStore, type MouseEvent } from 'react';
import { getAccountScope, getServerAccountScope, subscribeAccountScope } from './account-scope';
import { gratitudeMoment, prepareGratitude, acceptGratitude, type GratitudeMoment, type GratitudeLedger } from './gratitude-model.js';
import { GratitudeHistory } from './gratitude-history';
import { RoutineHeaderButton } from './routine-controls';
import { gratitudeTransaction } from './gratitude-store';
import { Feedback } from './feedback-bar';
import { PageLayout, SwipeSession } from './app-session';
import './reflect-gratitude.css';
import {flushSync} from 'react-dom';
import {GratitudeNote} from './gratitude-note';
import {watchReflect} from './reflect-sync-events';
const WAVE_MS=4500;

export function GratitudeSurface() {
  const scope=useSyncExternalStore(subscribeAccountScope,getAccountScope,getServerAccountScope);
  return <GratitudeRecorder key={scope.epoch}/>;
}
function GratitudeRecorder() {
  const scope=getAccountScope(),alive=useRef(true),saving=useRef(false),pending=useRef<GratitudeMoment|null>(null),historyFailed=useRef(false);
  const [ready,setReady]=useState(false),[busy,setBusy]=useState(false),[error,setError]=useState('');
  const [ledger,setLedger]=useState<GratitudeLedger|null>(null),[page,setPage]=useState(0),[edition,setEdition]=useState(0);
  const [latest,setLatest]=useState<string|null>(null),[noteId,setNoteId]=useState<string|null>(null);
  const noteHost=useRef<HTMLDivElement>(null);
  useEffect(()=>watchReflect(scope,()=>{void gratitudeTransaction(scope).then(next=>{if(alive.current)setLedger(next);}).catch(()=>{});}),[scope]);
  const offerTimer=useRef<ReturnType<typeof setTimeout>|null>(null);
  function openNote(id:string){if(offerTimer.current)clearTimeout(offerTimer.current);flushSync(()=>{setLatest(null);setNoteId(id);});noteHost.current?.querySelector('textarea')?.focus();}
  async function closeNote(){try{const next=await gratitudeTransaction(scope);if(alive.current){setLedger(next);setNoteId(null);}}catch{setError('Couldn’t open your moments. Try again.');}}
  const frame=useRef<HTMLDivElement>(null),until=useRef(0),sequence=useRef(0),timer=useRef<ReturnType<typeof setTimeout>|null>(null);
  const pointer=useRef<{x:number;y:number;moved:boolean}|null>(null);
  const [wave,setWave]=useState<{id:number;x:number;y:number;diameter:number}|null>(null);
  useEffect(()=>()=>{if(timer.current)clearTimeout(timer.current);if(offerTimer.current)clearTimeout(offerTimer.current);},[]);
  useEffect(()=>{
    alive.current=true;
    void recover();
    return()=>{alive.current=false;};
    // The keyed recorder owns one immutable account scope.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  },[]);
  async function recover() {
    if(saving.current)return;
    saving.current=true;setBusy(true);setError('');
    try {
      const next=await gratitudeTransaction(scope,state=>Object.values(state.pending).reduce(acceptGratitude,state));
      if(alive.current){setLedger(next);setReady(true);}
    } catch {if(alive.current)setError('Couldn’t open your moments. Try again.');}
    finally{saving.current=false;if(alive.current)setBusy(false);}
  }
  async function persist() {
    if(saving.current || !pending.current)return;
    saving.current=true;setBusy(true);setError('');
    const moment=pending.current;
    try {
      await gratitudeTransaction(scope,state=>prepareGratitude(state,moment));
      const next=await gratitudeTransaction(scope,state=>acceptGratitude(state,moment));
      if(alive.current){setLedger(next);setEdition(v=>v+1);setLatest(moment.id);}
      pending.current=null;
      return alive.current && !scope.signal.aborted;
    } catch {if(alive.current)setError('Couldn’t save your moment. Try again.');return false;}
    finally{saving.current=false;if(alive.current)setBusy(false);}
  }
  async function tap(event:MouseEvent<HTMLButtonElement>) {
    if(event.detail>0 && pointer.current?.moved){pointer.current=null;return;}
    pointer.current=null;
    const now=performance.now();if(now<until.current || !frame.current || !ready || saving.current || pending.current || error)return;
    const box=frame.current.getBoundingClientRect(),keyboard=event.detail===0;
    const x=keyboard?box.width/2:Math.max(0,Math.min(box.width,event.clientX-box.left));
    const y=keyboard?box.height/2:Math.max(0,Math.min(box.height,event.clientY-box.top));
    pending.current=gratitudeMoment(crypto.randomUUID(),new Date().toISOString(),Intl.DateTimeFormat().resolvedOptions().timeZone);
    if(!await persist())return;
    acknowledge(x,y);
  }
  function acknowledge(x:number,y:number) {
    if(!frame.current)return;
    const box=frame.current.getBoundingClientRect();
    until.current=performance.now()+WAVE_MS;
    if(timer.current)clearTimeout(timer.current);
    setWave({id:++sequence.current,x,y,diameter:Math.hypot(Math.max(x,box.width-x),Math.max(y,box.height-y))*2.2});
    timer.current=setTimeout(()=>setWave(null),WAVE_MS);
    if(offerTimer.current)clearTimeout(offerTimer.current);
    offerTimer.current=setTimeout(()=>setLatest(null),5000);
  }
  async function openHistory() {
    if(saving.current || !ready)return;
    saving.current=true;setBusy(true);
    try{const next=await gratitudeTransaction(scope);historyFailed.current=false;if(alive.current){setLedger(next);setError('');setPage(1);}}
    catch{historyFailed.current=true;if(alive.current)setError('Couldn’t open your moments. Try again.');}
    finally{saving.current=false;if(alive.current)setBusy(false);}
  }
  return <section className="os-reflect-section os-gratitude-section" aria-label="Gratitude">
    <h2>Gratitude</h2>
    <div className="os-gratitude-frame" ref={frame}>
      {noteId&&ledger&&<div ref={noteHost}><SwipeSession className="os-reflect-session os-reflect-panel os-gratitude-session" label="Gratitude note" index={0} maxIndex={0} availableIndices={[0]} onIndexChange={()=>{}}><GratitudeNote key={noteId} id={noteId} ledger={ledger} onBack={()=>void closeNote()} onSaved={next=>{setLedger(next);setNoteId(null);}}/></SwipeSession></div>}
      <div hidden={!!noteId}>
      <SwipeSession className="os-reflect-session os-reflect-panel os-gratitude-session" label="Gratitude" index={page} maxIndex={1} availableIndices={[0,1]} onIndexChange={index=>{if(index===1)void openHistory();else setPage(0);}}>
        <PageLayout key="touch" theme="dark" placement="content-flow" footerNavigation={<RoutineHeaderButton disabled={!ready||busy} onClick={()=>void openHistory()}>Your moments</RoutineHeaderButton>}>
          <button className="os-page-main os-gratitude-touch" type="button" aria-disabled={(!latest&&!!wave) || busy || !ready || !!error} onClick={event=>{if(event.detail>0&&pointer.current?.moved){pointer.current=null;return;}if(latest){openNote(latest);return;}void tap(event);}}
            onPointerDown={event=>{pointer.current={x:event.clientX,y:event.clientY,moved:false};}}
            onPointerMove={event=>{if(pointer.current && Math.hypot(event.clientX-pointer.current.x,event.clientY-pointer.current.y)>12)pointer.current.moved=true;}}
            onPointerCancel={()=>{if(pointer.current)pointer.current.moved=true;}}>
            <span>{latest?'Add a note':"Tap when you're grateful."}</span>
          </button>
        </PageLayout>
        <GratitudeHistory key={`history-${edition}`} ledger={ledger} active={page===1&&!noteId} onBack={()=>setPage(0)} onAddNote={openNote}/>
      </SwipeSession>
      </div>
      {wave && <span key={wave.id} data-wave-id={wave.id} className="os-gratitude-wave" aria-hidden="true" style={{left:wave.x,top:wave.y,width:wave.diameter,height:wave.diameter,visibility:page===0&&!noteId?'visible':'hidden'}}/>}
    </div>
    <Feedback message={error || (busy?'Opening your moments…':'')} tone={error?'error':'progress'} action={error?{label:'Try again',run:()=>{void (async()=>{if(pending.current){if(await persist()){const box=frame.current?.getBoundingClientRect();if(box)acknowledge(box.width/2,box.height/2);}}else if(historyFailed.current)await openHistory();else await recover();})();}}:undefined}/>
  </section>;
}
