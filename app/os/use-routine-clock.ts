'use client';
import {useSyncExternalStore} from 'react';
const listeners=new Set<()=>void>();
let timer:ReturnType<typeof setTimeout>|undefined;
const snapshot=()=>Math.floor(Date.now()/60000);
function tick(){for(const listener of listeners)listener();clearTimeout(timer);timer=setTimeout(tick,60000-Date.now()%60000+5);}
function subscribe(listener:()=>void){listeners.add(listener);if(listeners.size===1){tick();window.addEventListener('focus',tick);document.addEventListener('visibilitychange',tick);}return()=>{listeners.delete(listener);if(!listeners.size){clearTimeout(timer);window.removeEventListener('focus',tick);document.removeEventListener('visibilitychange',tick);}};}
export function useRoutineClock(){return new Date(useSyncExternalStore(subscribe,snapshot,()=>0)*60000);}
