"use client";
import { useEffect, useId, useLayoutEffect, useRef } from 'react';

const hours=Array.from({length:12},(_,i)=>String(i+1));
const minutes=Array.from({length:60},(_,i)=>String(i).padStart(2,'0'));
const periods=['AM','PM'];

export function Wheel({label,options,value,answered,onChoose,wrap=true,rowHeight=44}:{label:string;options:string[];value:string;answered:boolean;onChoose:(value:string)=>void;wrap?:boolean;rowHeight?:32|44}) {
  const id=useId(),frame=useRef<HTMLDivElement>(null);
  const timer=useRef<ReturnType<typeof setTimeout>|null>(null),interacted=useRef(false),choose=useRef(onChoose);
  const index=options.indexOf(value),offset=wrap?options.length:0,centre=offset+index;
  useEffect(()=>{choose.current=onChoose;},[onChoose]);
  useLayoutEffect(()=>{
    const element=frame.current;
    if(!element)return;
    const align=()=>{interacted.current=false;element.scrollTop=centre*rowHeight;};
    align();
    if(rowHeight!==32)return;
    // A compact optional-end wheel mounts inside closed details. Its initial
    // scroll position only takes effect after the disclosure becomes visible.
    let visible=element.clientHeight>0;
    const observer=new ResizeObserver(()=>{
      const next=element.clientHeight>0;
      if(next&&!visible)align();
      visible=next;
    });
    observer.observe(element);
    return()=>observer.disconnect();
  },[centre,rowHeight]);
  useEffect(()=>()=>{if(timer.current)clearTimeout(timer.current);},[]);
  function select(next:number) {
    if(timer.current)clearTimeout(timer.current);
    interacted.current=false;
    const wrapped=wrap?((next%options.length)+options.length)%options.length:Math.max(0,Math.min(options.length-1,next));
    if(frame.current)frame.current.scrollTop=(offset+wrapped)*rowHeight;
    choose.current(options[wrapped]);
  }
  return <div ref={frame} role="listbox" aria-label={label} aria-activedescendant={`${id}-${centre}`} tabIndex={0}
    onPointerDown={()=>{interacted.current=true;}} onWheel={()=>{interacted.current=true;}}
    onScroll={()=>{if(!interacted.current)return;if(timer.current)clearTimeout(timer.current);timer.current=setTimeout(()=>select(Math.round((frame.current?.scrollTop||0)/rowHeight)),150);}}
    onKeyDown={event=>{if(!['ArrowUp','ArrowDown','Enter',' '].includes(event.key))return;event.preventDefault();select(index+(event.key==='ArrowUp'?-1:event.key==='ArrowDown'?1:0));}}>
    {Array.from({length:options.length*(wrap?3:1)},(_,i)=><button id={`${id}-${i}`} tabIndex={-1} type="button" role="option" aria-label={options[i%options.length]} aria-selected={answered&&i===centre} className={i===centre?'is-centred':''} key={i} onClick={()=>select(i)}>{options[i%options.length]}</button>)}
  </div>;
}

export function TimePicker({value,onChange,label,compact=false}:{value:string;onChange:(value:string)=>void;label:string;compact?:boolean}) {
  const hour=value?Number(value.slice(0,2)):6,minute=value?Number(value.slice(3)):0;
  const update=(h:number,m:number)=>onChange(`${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}`);
  const rowHeight=compact?32:44;
  return <div className={`os-time-picker${compact?' os-time-picker-compact':''}`} role="group" aria-label={label}><div className="os-time-wheels">
    <Wheel rowHeight={rowHeight} label="Hour" options={hours} value={String(hour%12||12)} answered={Boolean(value)} onChoose={h=>update(Number(h)%12+(hour>=12?12:0),minute)}/>
    <Wheel rowHeight={rowHeight} label="Minute" options={minutes} value={String(minute).padStart(2,'0')} answered={Boolean(value)} onChoose={m=>update(hour,Number(m))}/>
    <Wheel rowHeight={rowHeight} label="AM/PM" wrap={false} options={periods} value={hour<12?'AM':'PM'} answered={Boolean(value)} onChoose={p=>update(hour%12+(p==='PM'?12:0),minute)}/>
  </div></div>;
}
