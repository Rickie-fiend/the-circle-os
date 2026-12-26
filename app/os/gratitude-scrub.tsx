"use client";
import {useEffect,useRef,type CSSProperties,type PointerEvent} from 'react';
import {nearestMarkIndex,scrubIndex,type GratitudeMark} from './gratitude-history-model.js';

type Props={marks:GratitudeMark[];selected:GratitudeMark|null;active:boolean;label:string;rect:{left:number;top:number;width:number;height:number};valueText:(mark:GratitudeMark)=>string;onSelect:(mark:GratitudeMark|null)=>void;onCommit?:(mark:GratitudeMark|null)=>void};

/** The plot is one large selection control; tiny painted dots are not targets. */
export function GratitudeScrub({marks,selected,active,label,rect,valueText,onSelect,onCommit}:Props) {
  const drag=useRef<{id:number;x:number;y:number;start:number;last:number;base:GratitudeMark|null}|null>(null);
  useEffect(()=>{if(!active)drag.current=null;},[active]);
  if(!marks.length)return null;
  const index=Math.max(0,marks.findIndex(mark=>mark.id===selected?.id));
  function release(event:PointerEvent<HTMLButtonElement>,restore=false){
    const current=drag.current;if(!current||current.id!==event.pointerId)return;
    event.stopPropagation();drag.current=null;
    if(restore)onSelect(current.base);
    onCommit?.(restore?current.base:marks[current.last]);
    if(event.currentTarget.hasPointerCapture(event.pointerId))event.currentTarget.releasePointerCapture(event.pointerId);
  }
  return <button type="button" className="os-gratitude-scrub" role="slider" aria-label={label} aria-orientation="horizontal" aria-valuemin={0} aria-valuemax={marks.length-1} aria-valuenow={index} aria-valuetext={marks[index].id===selected?.id?valueText(marks[index]):'No moment selected'} disabled={!active} style={rect as CSSProperties}
    onPointerDown={event=>{
      if(event.button!==0||drag.current||!active)return;
      event.stopPropagation();
      const box=event.currentTarget.getBoundingClientRect(),start=nearestMarkIndex(marks,event.clientX-box.left+rect.left,event.clientY-box.top+rect.top);
      drag.current={id:event.pointerId,x:event.clientX,y:event.clientY,start,last:start,base:selected};onSelect(marks[start]);event.currentTarget.setPointerCapture(event.pointerId);
    }}
    onPointerMove={event=>{
      const current=drag.current;if(!current||current.id!==event.pointerId)return;
      event.stopPropagation();const dx=event.clientX-current.x,dy=event.clientY-current.y;
      if(Math.abs(dy)>8&&Math.abs(dy)>Math.abs(dx)){release(event,true);return;}
      const next=scrubIndex(current.start,dx,marks.length);
      if(next!==current.last){current.last=next;onSelect(marks[next]);}
    }}
    onPointerUp={event=>release(event)} onPointerCancel={event=>release(event,true)}
    onLostPointerCapture={event=>{if(drag.current?.id===event.pointerId){const base=drag.current.base;drag.current=null;onSelect(base);}}}
    onClick={event=>{event.stopPropagation();if(event.detail===0&&active){onSelect(marks[index]);onCommit?.(marks[index]);}}}
    onKeyDown={event=>{
      let next=index;
      if(event.key==='ArrowRight'||event.key==='ArrowUp')next++;else if(event.key==='ArrowLeft'||event.key==='ArrowDown')next--;else if(event.key==='Home')next=0;else if(event.key==='End')next=marks.length-1;else if(event.key!==' '&&event.key!=='Enter')return;
      event.stopPropagation();event.preventDefault();const mark=marks[Math.max(0,Math.min(marks.length-1,next))];onSelect(mark);onCommit?.(mark);
    }}/>;
}
