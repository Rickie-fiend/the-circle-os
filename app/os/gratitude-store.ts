import { scopedTransaction, type AccountScope } from './account-scope';
import { emptyGratitude, type GratitudeLedger } from './gratitude-model.js';
import {announceReflect} from './reflect-sync-events';
export function gratitudeTransaction(scope:AccountScope,update?:(state:GratitudeLedger)=>GratitudeLedger):Promise<GratitudeLedger> {
  return scopedTransaction<GratitudeLedger>(scope,'circle-gratitude-v1','gratitude',update?'readwrite':'readonly',db=>db.createObjectStore('gratitude'),(store,result,fail)=>{
    const request=store.get('ledger');
    request.onsuccess=()=>{try{const old=request.result || emptyGratitude(),next=update?update(old):old;if(next!==old)store.put(next,'ledger');result(next);}catch(error){fail(error instanceof Error?error:Error('Couldn’t save your moment.'));}};
  }).then(next=>{if(update)announceReflect(scope);return next;});
}
