import { scopedTransaction, type AccountScope } from './account-scope';
import { emptyLetters, type LetterLedger } from './letter-model.js';
export function letterTransaction(scope:AccountScope, update?:(state:LetterLedger)=>LetterLedger):Promise<LetterLedger> {
  return scopedTransaction<LetterLedger>(scope,'circle-letters-v1','letters',update?'readwrite':'readonly',db=>db.createObjectStore('letters'),(store,result,fail)=>{
    const request=store.get('ledger');
    request.onsuccess=()=>{try{const old=request.result || emptyLetters(),next=update?update(old):old;if(next!==old)store.put(next,'ledger');result(next);}catch(error){fail(error instanceof Error?error:Error('Couldn’t save your letter.'));}};
  });
}
