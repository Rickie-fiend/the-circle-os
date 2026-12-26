import { scopedTransaction, type AccountScope } from './account-scope';
import { emptyFeelings, type FeelingLedger } from './feeling-model.js';
import {announceReflect} from './reflect-sync-events';
export function feelingTransaction(scope:AccountScope, update?:(state:FeelingLedger)=>FeelingLedger):Promise<FeelingLedger> {
  return scopedTransaction<FeelingLedger>(scope,'circle-feelings-v1','feelings',update?'readwrite':'readonly',db=>db.createObjectStore('feelings'),(store,result,fail)=>{
    const request=store.get('ledger');
    request.onsuccess=()=>{try{const old=request.result || emptyFeelings(),next=update?update(old):old;if(next!==old)store.put(next,'ledger');result(next);}catch(error){fail(error instanceof Error?error:Error('Couldn’t save check-in.'));}};
  }).then(next=>{if(update)announceReflect(scope);return next;});
}
