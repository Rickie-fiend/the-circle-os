"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { getAccountScope, getServerAccountScope, isAccountScopeCurrent, subscribeAccountScope, type AccountScope } from './account-scope';
import { letterTransaction } from './letter-store';
import { dismissLetter, letterDue, pendingLetter, type LetterLedger } from './letter-model.js';
import { Feedback } from './feedback-bar';

type LettersContextValue = { ledger:LetterLedger|null; now:Date|null; error:string; run:(update?:(state:LetterLedger)=>LetterLedger)=>Promise<LetterLedger> };
const LettersContext=createContext<LettersContextValue|null>(null);
export const useLetters=()=>useContext(LettersContext);
export function LettersProvider({children}:{children:ReactNode}) {
  const scope=useSyncExternalStore(subscribeAccountScope,getAccountScope,getServerAccountScope);
  return <ScopedLetters key={scope.epoch} scope={scope}>{children}</ScopedLetters>;
}
function ScopedLetters({scope,children}:{scope:AccountScope;children:ReactNode}) {
  const [ledger,setLedger]=useState<LetterLedger|null>(null),[error,setError]=useState(''),[now,setNow]=useState<Date|null>(null);
  const [dismissFailure,setDismissFailure]=useState('');
  const alive=useRef(false),channel=useRef<BroadcastChannel|null>(null),serial=useRef(0);
  const router=useRouter();
  const run=useCallback(async (update?:(state:LetterLedger)=>LetterLedger) => {
    const ticket=++serial.current;
    try {
      const next=await letterTransaction(scope,update);
      if(alive.current && isAccountScopeCurrent(scope)){setLedger(old=>!old || next.revision>=old.revision?next:old);if(ticket===serial.current)setError('');}
      if(update)channel.current?.postMessage('changed');
      return next;
    }catch(problem){if(!update && alive.current && isAccountScopeCurrent(scope) && ticket===serial.current)setError(problem instanceof Error?problem.message:'Couldn’t load your letters.');throw problem;}
  },[scope]);
  useEffect(()=>{
    alive.current=true;
    let boundary:ReturnType<typeof setTimeout>;
    const refresh=()=>{
      const current=new Date(),next=new Date(current);next.setHours(6,0,0,0);if(next<=current)next.setDate(next.getDate()+1);
      clearTimeout(boundary);boundary=setTimeout(refresh,Math.max(1,+next-+current));
      setNow(current);if(scope.kind!=='signed-out')void run().catch(()=>{});
    };
    if(typeof BroadcastChannel!=='undefined'){
      channel.current=new BroadcastChannel(`circle-letters:${scope.kind}:${scope.accountId}`);
      channel.current.onmessage=refresh;
    }
    refresh();
    const timer=setInterval(refresh,15000);
    window.addEventListener('focus',refresh);document.addEventListener('visibilitychange',refresh);
    return()=>{alive.current=false;clearInterval(timer);clearTimeout(boundary);window.removeEventListener('focus',refresh);document.removeEventListener('visibilitychange',refresh);channel.current?.close();channel.current=null;};
  },[scope,run]);
  const pending=ledger && pendingLetter(ledger);
  const due=pending && now && letterDue(pending,now);
  const dismiss=()=>{if(pending)void run(state=>dismissLetter(state,pending.id)).then(()=>{if(alive.current)setDismissFailure('');}).catch(problem=>{if(alive.current && isAccountScopeCurrent(scope))setDismissFailure(problem instanceof Error?problem.message:'Couldn’t dismiss the notice.');});};
  return <LettersContext.Provider value={{ledger,now,error,run}}>
    {children}
    {due && !pending.dismissedAt && <Feedback tone="letter" message="A letter from your past self is ready."
      action={{label:'Open',run:()=>{router.push('/os/mirror?letter='+encodeURIComponent(pending.id));window.dispatchEvent(new CustomEvent('circle-letter-open',{detail:pending.id}));}}}
      onDismiss={dismiss} />}
    {dismissFailure && due && <Feedback message={dismissFailure} action={{label:'Try again',run:dismiss}}/>}
  </LettersContext.Provider>;
}
