import {assertAccountScope,type AccountScope} from './account-scope';
export function announceReflect(scope:AccountScope){assertAccountScope(scope);window.dispatchEvent(new CustomEvent('circle-reflect-changed',{detail:scope.accountId}));}
export function watchReflect(scope:AccountScope,callback:()=>void){const listener=(event:Event)=>{if((event as CustomEvent).detail===scope.accountId)callback();};window.addEventListener('circle-reflect-changed',listener);return()=>window.removeEventListener('circle-reflect-changed',listener);}
