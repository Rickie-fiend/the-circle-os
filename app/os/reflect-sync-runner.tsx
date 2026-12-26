"use client";
import {useContext,useEffect,useState,useSyncExternalStore} from 'react';
import {SupabaseConnection} from './auth/supabase-context';
import {getAccountScope,getServerAccountScope,subscribeAccountScope,isAccountScopeCurrent} from './account-scope';
import {reflectRemote,syncReflect} from './reflect-sync';
import {watchReflect} from './reflect-sync-events';
import {Feedback} from './feedback-bar';
export function ReflectSyncRunner(){
 const scope=useSyncExternalStore(subscribeAccountScope,getAccountScope,getServerAccountScope),connection=useContext(SupabaseConnection);
 const [error,setError]=useState(''),[retry,setRetry]=useState(0);
 useEffect(()=>{
  if(process.env.NEXT_PUBLIC_CIRCLE_REFLECT_SYNC!=='enabled'||scope.kind!=='account'||!connection)return;
  let active=true,running=false,timer:ReturnType<typeof setTimeout>;
  const run=async()=>{if(!active||running||!navigator.onLine||!isAccountScopeCurrent(scope))return;running=true;
   try{await syncReflect(scope,reflectRemote(connection.client,connection.config,scope));if(active)setError('');}
   catch{if(active&&isAccountScopeCurrent(scope))setError(scope.epoch);}finally{running=false;}
  };
  const schedule=()=>{if(running)return;clearTimeout(timer);timer=setTimeout(()=>void run(),750);};
  const unwatch=watchReflect(scope,schedule),interval=setInterval(schedule,30000);
  window.addEventListener('online',schedule);window.addEventListener('focus',schedule);schedule();
  return()=>{active=false;clearTimeout(timer);clearInterval(interval);unwatch();window.removeEventListener('online',schedule);window.removeEventListener('focus',schedule);};
 },[scope,connection,retry]);
 return error===scope.epoch&&scope.kind==='account'?<Feedback message="Couldn’t sync Reflect. Saved records stay on this device." tone="error" action={{label:'Try again',run:()=>setRetry(value=>value+1)}}/>:null;
}
