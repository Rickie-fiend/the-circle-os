"use client";

import { useRef, useState } from 'react';
import { useCircleState } from '../circle-os-shell';
import { activeProtocolRun, getDateKey, toggleProtocolRecordItem } from '../circle-os-model.js';
import { ProtocolBlock } from '../protocol-page';
import { dayProtocol } from './day-model.js';
import { TodaySectionTitle } from './section-title';

export function TodayProtocol({day,onOpen,onStart}:{day:string;onOpen:(button:HTMLButtonElement)=>void;onStart:(button:HTMLButtonElement)=>void}) {
  const {state,dateKey,saveProtocolChange} = useCircleState();
  const view = dayProtocol(state,day,dateKey);
  const active = activeProtocolRun(state);
  const [pending,setPending] = useState(false);
  const [error,setError] = useState('');
  const saving = useRef(false);
  async function toggle(id:string) {
    if (!view?.editable || saving.current) return;
    saving.current = true; setPending(true); setError('');
    try {
      const accepted = await saveProtocolChange(view.run.id, latest => {
        const current = dayProtocol(latest,day,getDateKey());
        if (!current?.editable || current.run.id !== view.run.id) return latest;
        return toggleProtocolRecordItem(latest,view.run.id,id,day);
      });
      if (!accepted) setError('Couldn’t save. Tap the checkbox to try again.');
    } catch { setError('Couldn’t save. Tap the checkbox to try again.'); }
    finally { saving.current=false;setPending(false); }
  }
  return <section className="os-day-group" aria-label="Protocol">
    <TodaySectionTitle title="Protocol" onOpen={onOpen} />
    <div className="os-day-section os-content-glass os-day-protocol">
      {view ? <>
        <h3 className="os-day-protocol-name">{view.run.name}</h3>
        {(['non-negotiable','negotiable'] as const).map(kind=>{
          const terms = view.terms.filter(item=>item.kind===kind);
          return terms.length ? <section className="os-day-protocol-group" key={kind} aria-label={kind==='negotiable'?'Negotiable':'Non-negotiable'}>
            <h4>{kind==='negotiable'?'Negotiable':'Non-negotiable'}</h4>
            <div className="os-day-protocol-terms">{terms.map(item=><ProtocolBlock key={item.id} item={item} disabled={!view.editable || pending} onToggle={id=>void toggle(id)} />)}</div>
          </section> : null;
        })}
        {view.missingWording && <p className="os-day-empty">Earlier wording unavailable.</p>}
        <div className="os-day-protocol-footer"><span>Day {view.day} of {view.run.days}</span>{view.sealed && <span>Day sealed</span>}</div>
        {error && <p className="os-day-protocol-error" role="alert">{error}</p>}
      </> : <><p className="os-day-empty">No Protocol for this day.</p><button type="button" className={!active?'os-day-add':undefined} aria-label={!active?'Start a phase':undefined} onClick={event=>(active ? onOpen : onStart)(event.currentTarget)}>{active?.status==='draft'?'Continue setup':active?'Open Protocol':<span aria-hidden="true">+</span>}</button></>}
    </div>
  </section>;
}
