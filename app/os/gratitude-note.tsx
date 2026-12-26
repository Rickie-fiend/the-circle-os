"use client";
import {useLayoutEffect,useRef,useState} from 'react';
import {getAccountScope} from './account-scope';
import {changeGratitudeDraft,saveGratitudeNote,type GratitudeLedger} from './gratitude-model.js';
import {gratitudeTransaction} from './gratitude-store';
import {PageLayout} from './app-session';
import {RoutineHeaderButton} from './routine-controls';
import {CreativeButton} from './button-engine';
import {sizeTextAreaToContent} from './text-area-size';

export function GratitudeNote({id,ledger,onBack,onSaved}:{id:string;ledger:GratitudeLedger;onBack:()=>void;onSaved:(ledger:GratitudeLedger)=>void}) {
  const [scope]=useState(getAccountScope),[text,setText]=useState(ledger.drafts?.[id]?.text || ''),[error,setError]=useState(''),[busy,setBusy]=useState(false);
  const revision=useRef(ledger.drafts?.[id]?.revision || 0),queue=useRef(Promise.resolve()),blocked=useRef(false),field=useRef<HTMLTextAreaElement>(null);
  useLayoutEffect(()=>{if(field.current)sizeTextAreaToContent(field.current);},[text]);
  useLayoutEffect(()=>{
    const element=field.current;if(!element)return;
    let width=0;
    const observer=new ResizeObserver(([entry])=>{if(entry.contentRect.width!==width){width=entry.contentRect.width;sizeTextAreaToContent(element);}});
    observer.observe(element);return()=>observer.disconnect();
  },[]);
  function edit(value:string) {
    setText(value);
    queue.current=queue.current.then(async()=>{
      if(blocked.current)return;
      try {const next=await gratitudeTransaction(scope,state=>changeGratitudeDraft(state,id,revision.current,value));revision.current=next.drafts![id].revision;}
      catch {blocked.current=true;setError('Couldn’t keep your draft. Try again or use the saved draft.');}
    });
  }
  async function save() {
    if(busy)return;setBusy(true);setError('');
    await queue.current;
    if(blocked.current){setError('Couldn’t keep your draft. Try again or use the saved draft.');setBusy(false);return;}
    try {const next=await gratitudeTransaction(scope,state=>saveGratitudeNote(state,id,revision.current,text,new Date().toISOString()));onSaved(next);}
    catch {setError('Couldn’t save your note. Try again.');}
    finally {setBusy(false);}
  }
  const moment=ledger.moments[id];
  return <PageLayout className="os-gratitude-note" theme="dark" placement="content-flow" headerLeft={<RoutineHeaderButton disabled={busy} onClick={()=>{void queue.current.then(()=>{if(!blocked.current)onBack();});}}>Back</RoutineHeaderButton>} footerNavigation={<CreativeButton key={error?'retry':'save'} keepMountedOnSuccess type="button" styleId="default" sizing="content" className="os-page-primary-action" disabled={busy || !text.trim()} onClick={()=>void save()}>Save</CreativeButton>}>
    <div className="os-page-main"><p className="os-gratitude-note-date">{new Intl.DateTimeFormat('en',{timeZone:moment.timeZone,dateStyle:'medium',timeStyle:'short'}).format(new Date(moment.at))}</p><textarea ref={field} aria-label="Gratitude note" value={text} disabled={busy} onChange={event=>edit(event.target.value)}/></div>
    {error&&<div className="os-page-sub" role="alert"><p>{error}</p><button type="button" disabled={busy} onClick={()=>{if(!blocked.current){void save();return;}blocked.current=false;setError('');edit(text);}}>Try again</button><button type="button" disabled={busy} onClick={()=>{void gratitudeTransaction(scope).then(next=>{if(next.notes?.[id]){onSaved(next);return;}revision.current=next.drafts?.[id]?.revision||0;setText(next.drafts?.[id]?.text||'');blocked.current=false;setError('');}).catch(()=>setError('Couldn’t open the saved draft. Try again.'));}}>Use saved draft</button></div>}
  </PageLayout>;
}
