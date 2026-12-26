import type {SupabaseClient} from '@supabase/supabase-js';
import {assertAccountScope,type AccountScope} from './account-scope';
import {feelingTransaction} from './feeling-store';
import {gratitudeTransaction} from './gratitude-store';
import {reflectUploads,receiveReflectHeads,receiveReflectChoice,type ReflectHead,type ReflectChoice} from './reflect-sync-model.js';

export function reflectRemote(client:Pick<SupabaseClient,'auth'>,config:{url:string;key:string},scope:AccountScope){
 return async <T>(request:unknown):Promise<T>=>{
  assertAccountScope(scope);if(scope.kind!=='account')throw Error('Sign in to sync Reflect.');
  const {data,error}=await client.auth.getSession();assertAccountScope(scope);
  const session=data.session;if(error||!session||session.user.id!==scope.accountId)throw Error('Sign in again to sync Reflect.');
  const checked=await client.auth.getUser(session.access_token);assertAccountScope(scope);
  if(checked.error||checked.data.user?.id!==scope.accountId||!checked.data.user.email_confirmed_at)throw Error('Sign in again to sync Reflect.');
  const response=await fetch(`${config.url}/rest/v1/rpc/circle_reflect_sync`,{method:'POST',headers:{apikey:config.key,Authorization:`Bearer ${session.access_token}`,'Content-Type':'application/json'},body:JSON.stringify({request}),cache:'no-store',redirect:'error',signal:AbortSignal.any([scope.signal,AbortSignal.timeout(15000)])});
  assertAccountScope(scope);if(!response.ok)throw Error('Couldn’t sync Reflect. Saved records stay on this device.');
  const result=await response.json();assertAccountScope(scope);return result as T;
 };
}
type Remote=<T>(request:unknown)=>Promise<T>;
/** Scanning accepted records is the durable outbox, including approved earlier account records. */
export async function syncReflect(scope:AccountScope,rpc:Remote){
 assertAccountScope(scope);if(scope.kind!=='account')return;
 const merge=async(heads:ReflectHead[])=>{
  assertAccountScope(scope);
  await feelingTransaction(scope,s=>receiveReflectHeads(s,heads.filter(h=>h.kind==='feeling'),scope.accountId,'feeling'));
  await gratitudeTransaction(scope,s=>receiveReflectHeads(s,heads.filter(h=>h.kind==='gratitude'),scope.accountId,'gratitude'));
 };
 const gratitude=await gratitudeTransaction(scope);
 for(const entry of Object.values(gratitude.cloud||{}))if(entry.choice){
  const request=entry.choice;
  const reply=await rpc<{status:'resolved'|'changed';requestId:string;head:ReflectHead}>({...request,type:'choose'});
  await gratitudeTransaction(scope,s=>receiveReflectChoice(s,request,reply));
 }
 let cursor='';
 for(;;){
  const heads=await rpc<ReflectHead[]>({type:'inventory',after:cursor});
  if(!Array.isArray(heads)||heads.length>50)throw Error('Invalid reflection inventory.');
  if(!heads.length)break;
  const keys=heads.map(h=>`${h.kind}:${h.id}`);
  if(keys.some((key,index)=>key<=(index?keys[index-1]:cursor)))throw Error('Invalid reflection cursor.');
  await merge(heads);cursor=keys.at(-1)!;if(heads.length<50)break;
 }
 const feelings=await feelingTransaction(scope),saved=await gratitudeTransaction(scope);
 for(const [kind,ledger] of [['feeling',feelings],['gratitude',saved]] as const){
  for(const upload of await reflectUploads(kind,ledger)){
   const known=ledger.cloud?.[upload.id]?.head;
   if(upload.type==='moment'&&known)continue;
   if(upload.type==='note'&&known?.notes.some(note=>note.id===upload.note.id))continue;
   const head=await rpc<ReflectHead>(upload);await merge([head]);
  }
 }
}
export type {ReflectChoice};
