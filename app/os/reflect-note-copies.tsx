"use client";
import {useState} from 'react';
import {getAccountScope} from './account-scope';
import {gratitudeTransaction} from './gratitude-store';
import {prepareReflectChoice,queueReflectChoice,type ReflectCloud} from './reflect-sync-model.js';
import {canonicalWriting} from './writing-cloud-model.js';
export function ReflectNoteCopies({id,entry,text}:{id:string;entry:ReflectCloud[string];text:string}){
 const [review,setReview]=useState<ReflectCloud[string]|null>(null),[error,setError]=useState(''),[busy,setBusy]=useState(false);
 if(!review)return <><p>{text}</p><button type="button" onClick={()=>setReview(structuredClone(entry))}>Review copies</button></>;
 const changed=canonicalWriting(review.head)!==canonicalWriting(entry.head),pending=!!entry.choice;
 async function choose(noteId:string){
  if(busy||changed||pending)return;setBusy(true);setError('');
  try{
   const scope=getAccountScope(),ledger=await gratitudeTransaction(scope);
   if(canonicalWriting(ledger.cloud?.[id]?.head)!==canonicalWriting(review!.head))throw Error('These copies changed. Review them again.');
   const request=await prepareReflectChoice(ledger,id,noteId,new Date().toISOString());
   await gratitudeTransaction(scope,s=>queueReflectChoice(s,request));
  }catch(cause){setError(cause instanceof Error?cause.message:'Couldn’t save your choice.');}finally{setBusy(false);}
 }
 return <div className="os-writing-review os-writing-sync">{review.head.notes.map(note=><button key={note.id} type="button" className="os-sync-copy" aria-label={entry.head.main===note.id?'Keep this note':'Use this note'} disabled={busy||changed||pending||process.env.NEXT_PUBLIC_CIRCLE_REFLECT_SYNC!=='enabled'} onClick={()=>void choose(note.id)}><span className="os-sync-source">{entry.head.main===note.id?'Main note':'Other copy'}</span><p>{note.text}</p></button>)}
 {changed&&<button type="button" onClick={()=>{setReview(structuredClone(entry));setError('');}}>Review updated copies</button>}
 {pending&&<p>Waiting to sync your choice.</p>}{error&&<p role="alert">{error}</p>}<button type="button" onClick={()=>setReview(null)}>Close</button></div>;
}
