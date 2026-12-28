'use client';
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { useCircleState } from '../circle-os-shell';
import { useWriting } from '../writing-provider';
import { AccountWritingPage } from '../writing-pages';
import type { WritingCommand } from '../writing-model.js';
import { animateFrameHeight } from '../app-session';
import { LogHistoryPage } from '../log-history-page';
import { correctLogEntry, logHistoryDays } from '../log-history.js';
import { filterHistory, historyRecords, type HistoryRow } from './history-model.js';
import { archiveProtocolRun, getDateKey } from '../circle-os-model.js';
import './history.css';
import { ProtocolHistoryImport } from '../protocol-page';
import { protocolHistoryImportIds } from '../shared-task-sync-store';
import { useAccountIdentity } from '../auth/account-context';

function Box({children,label}:{children:ReactNode;label:string}){
  const frame=useRef<HTMLDivElement>(null),body=useRef<HTMLDivElement>(null);
  useLayoutEffect(()=>{const outer=frame.current,inner=body.current;if(!outer||!inner)return;let previous=inner.getBoundingClientRect().height+2,animation:Animation|null=null;
    let pending=0;
    const observer=new ResizeObserver(()=>{cancelAnimationFrame(pending);pending=requestAnimationFrame(()=>{const height=inner.getBoundingClientRect().height+2;if(Math.abs(height-previous)<.5)return;if(!matchMedia('(prefers-reduced-motion: reduce)').matches)animation=animateFrameHeight(outer,previous,height,animation,{duration:600,easing:'cubic-bezier(0.42,0,0.28,1)'});else animation?.cancel();previous=height;});});observer.observe(inner);return()=>{observer.disconnect();cancelAnimationFrame(pending);animation?.cancel();};},[]);
  return <section ref={frame} className="os-history-box" aria-label={label}><div ref={body} className="os-history-box-content">{children}</div></section>;
}
function Icon({name}:{name:'find'|'trash'|'history'}){return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{name==='find'?<><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4.5 4.5"/></>:name==='trash'?<path d="M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7"/>:<><path d="M4 11a8 8 0 1 1 2 6M4 4v7h7m1-4v5l3 2"/></>}</svg>;}
function Picker({label,value,options,onChange}:{label:string;value:string;options:string[];onChange:(v:string)=>void}){
  const pop=useRef<HTMLDivElement>(null),button=useRef<HTMLButtonElement>(null);const [open,setOpen]=useState(false);
  return <div className="os-history-picker"><span>{label}</span><button ref={button} type="button" aria-haspopup="menu" aria-expanded={open} onClick={()=>{const menu=pop.current,trigger=button.current;if(!menu||!trigger)return;if(menu.matches(':popover-open')){menu.hidePopover();return;}menu.showPopover();const a=trigger.getBoundingClientRect(),b=menu.getBoundingClientRect();menu.style.left=Math.max(12,Math.min(a.left,innerWidth-b.width-12))+'px';menu.style.top=Math.max(12,Math.min(a.bottom+8,innerHeight-b.height-12))+'px';menu.querySelector<HTMLButtonElement>('[aria-checked=true]')?.focus();}}>{value}<span aria-hidden="true">⌄</span></button><div ref={pop} popover="auto" className={`os-history-options ${label==='Type'?'is-types':''}`} role="menu" aria-label={label} onToggle={e=>setOpen(e.newState==='open')} onKeyDown={e=>{const items=[...e.currentTarget.querySelectorAll<HTMLButtonElement>('button')],index=items.indexOf(document.activeElement as HTMLButtonElement);if(e.key==='Escape'){pop.current?.hidePopover();button.current?.focus();}if(['ArrowDown','ArrowUp','Home','End'].includes(e.key)){e.preventDefault();items[e.key==='Home'?0:e.key==='End'?items.length-1:(index+(e.key==='ArrowDown'?1:-1)+items.length)%items.length]?.focus();}}}>{options.map(option=><button type="button" role="menuitemradio" aria-checked={option===value} key={option} onClick={()=>{onChange(option);pop.current?.hidePopover();button.current?.focus();}}>{option}</button>)}</div></div>;
}
const defaults=()=>({query:'',type:'All types',sort:'Recent first',start:getDateKey(),end:getDateKey(),find:false});
export function HistoryScreen(){const writing=useWriting();return <ScopedHistory key={writing?.owner || 'legacy'} />;}
function ScopedHistory(){
  const identity=useAccountIdentity();
  const {protocolHistorySync,importProtocolHistory}=useCircleState();
  const {state,ready,dateKey,saveProtocolChange,saveLogChange,logConflicts,savedLogCopies,resolveLogCopy}=useCircleState(),writing=useWriting(),router=useRouter();
  const [mode,setMode]=useState<'history'|'trash'>('history'),[views,setViews]=useState({history:defaults(),trash:defaults()}),[selected,setSelected]=useState<HistoryRow|null>(null),[error,setError]=useState(''),[busy,setBusy]=useState(false),[confirm,setConfirm]=useState(false);
  const recordOpen=useRef(false);
  useLayoutEffect(()=>{recordOpen.current=!!selected;},[selected]);
  const scroll=useRef(0),source=useRef<HTMLButtonElement|null>(null),alive=useRef(true),retry=useRef<WritingCommand|null>(null);
  useEffect(()=>{alive.current=true;return()=>{alive.current=false;};},[]);
  const cacheKey='circle-history-view:'+ (writing?.owner || 'legacy'),cache=useRef({views,mode});
  useLayoutEffect(()=>{cache.current={views,mode};},[views,mode]);
  useLayoutEffect(()=>{
    let cancelled=false;
    queueMicrotask(()=>{ if(cancelled)return;
    try{
      const saved=JSON.parse(sessionStorage.getItem(cacheKey)||'null');
      if(saved?.views){const restore=(value:unknown)=>{const result=defaults();if(value&&typeof value==='object'){for(const key of ['query','type','sort','start','end'] as const){const field=(value as Record<string,unknown>)[key];if(typeof field==='string')result[key]=field;}result.find=!!(value as Record<string,unknown>).find;}return result;};setViews({history:restore(saved.views.history),trash:restore(saved.views.trash)});if(saved.mode==='trash')setMode('trash');if(Number.isFinite(saved.scroll)){scroll.current=saved.scroll;requestAnimationFrame(()=>window.scrollTo(0,saved.scroll));}}
      const requested=new URLSearchParams(window.location.search).get('mode');if(requested==='trash'||requested==='history')setMode(requested);
    }catch{}
    });
    const track=()=>{if(!recordOpen.current)scroll.current=window.scrollY;};
    window.addEventListener('scroll',track,{passive:true});
    return()=>{cancelled=true;window.removeEventListener('scroll',track);try{sessionStorage.setItem(cacheKey,JSON.stringify({...cache.current,scroll:scroll.current}));}catch{}};
  },[cacheKey]);
  const view=views[mode],update=(patch:Partial<ReturnType<typeof defaults>>)=>setViews(old=>({...old,[mode]:{...old[mode],...patch}}));
  const rows=useMemo(()=>historyRecords(state,mode==='trash'?writing?.trash || []:writing?.history || []).filter(row=>mode!=='trash'||row.writingId),[state,writing?.history,writing?.trash,mode]);
  const filtered=filterHistory(rows,{...view,sort:view.sort==='Date'?'date':view.sort==='Oldest first'?'oldest':'recent'});
  const current=selected?rows.find(r=>r.id===selected.id):null;
  function close(){const id=selected?.id;retry.current=null;setSelected(null);setConfirm(false);setError('');requestAnimationFrame(()=>{window.scrollTo(0,scroll.current);if(id)document.querySelector<HTMLButtonElement>(`[data-history-id="${CSS.escape(id)}"]`)?.focus({preventScroll:true});});}
  async function lifecycle(action:'restore'|'delete'){
    if(!writing||!current?.writingId||writing.status!=='ready'||busy)return;const entry=writing.trash.find(r=>r.id===current.writingId);if(!entry)return;
    const header={owner:writing.owner,operationId:crypto.randomUUID(),at:new Date().toISOString(),entryId:entry.id,expectedGeneration:entry.generation};
    if(!retry.current||retry.current.type!==action)retry.current=action==='delete'?{...header,type:'delete',confirmed:true}:{...header,type:'restore'};
    setBusy(true);setError('');try{await writing.commit(retry.current);if(alive.current)close();}catch(problem){if(alive.current)setError(problem instanceof Error?problem.message:'Could not save. Try again.');}finally{if(alive.current)setBusy(false);}
  }
  const activeWriting=current?.writingId&&['Notes','Deep Thoughts'].includes(current.type)&&mode==='history'?writing?.history.find(r=>r.id===current.writingId && (r.kind==='note'||r.kind==='deep-thought')):null;
  if(activeWriting)return <div className="os-global-history"><AccountWritingPage returnToGlobalHistory initialEntryId={activeWriting.id} kind={activeWriting.kind} source={activeWriting.source} onExit={close}/></div>;
  const loading=!ready||writing?.status==='loading';
  const olderIds=protocolHistorySync?protocolHistoryImportIds(state.protocol).filter(id=>protocolHistorySync.approved.includes(id)):[];
  if(current?.type==='Log'&&current.day<dateKey)return <div className="os-global-history"><LogHistoryPage days={logHistoryDays(state,dateKey)} selectedDay={current.day} sourceDay={state.days[current.day]} todayKey={dateKey} conflicts={logConflicts} savedCopies={savedLogCopies} onChooseCopy={resolveLogCopy} onBack={close} onSelect={()=>{}} onSave={request=>saveLogChange(request.dateKey,day=>{const result=correctLogEntry({...state,days:{...state.days,[request.dateKey]:day}},request,dateKey);if(result.error)throw new Error(result.error);return result.state.days[request.dateKey];})}/></div>;
  return <div className="os-global-history"><div className="os-history-title"><button type="button" className="os-history-back" disabled={busy} aria-label={selected?'Back to records':'Back to Today'} onClick={()=>selected?close():router.push('/os/today')}>‹</button><h1>{mode==='history'?'History':'Trash'}</h1>{!selected&&<div className="os-history-icon-pill"><button type="button" aria-label="Find records" aria-expanded={view.find} onClick={()=>update({find:!view.find,query:view.find?'':view.query})}><Icon name="find"/></button><button type="button" aria-label={mode==='history'?'Open Trash':'Open History'} onClick={()=>{setMode(mode==='history'?'trash':'history');setError('');}}><Icon name={mode==='history'?'trash':'history'}/></button></div>}</div>
  {!selected&&mode==='history'&&protocolHistorySync&&identity&&<ProtocolHistoryImport {...protocolHistorySync} account={identity.alias || 'Signed-in account'} eligible={olderIds.length} onConfirm={()=>importProtocolHistory(olderIds)}/>}
  {selected?<Box label="Saved record">{current?<><h2>{current.title}</h2><p className="os-history-meta">{current.day || 'Date not recorded'}{current.time?' · '+current.time:''}</p><p className="os-history-reading">{current.body}</p>{current.legacyGoal&&<button onClick={()=>router.push("/os/today?historyGoals=1#log")}>Manage previous goals</button>}{current.type==="Protocol"&&<button disabled={busy} onClick={async()=>{if(!confirm){setConfirm(true);return;}setBusy(true);try{const id=current.id.slice(6);const accepted=await saveProtocolChange(id,state=>archiveProtocolRun(state,id));if(accepted)close();else setError("Could not archive this phase. Try again.");}catch{setError("Could not archive this phase. Try again.");}finally{setBusy(false);}}}>{confirm?"Confirm archive":"Archive phase record"}</button>}{mode==='trash'&&<><button className="os-history-action" disabled={busy||writing?.status!=='ready'} onClick={()=>void lifecycle('restore')}>Restore</button>{confirm?<div role="alertdialog" aria-label="Confirm permanent deletion"><p>Delete this writing forever?</p><button className="os-history-action" disabled={busy} onClick={()=>void lifecycle('delete')}>Delete forever</button><button disabled={busy} onClick={()=>setConfirm(false)}>Keep in Trash</button></div>:<button disabled={busy} onClick={()=>setConfirm(true)}>Delete forever</button>}</>}{error&&<p role="alert">{error}</p>}</>:<p>This record is no longer available.</p>}</Box>:<>
    <Box label="History filters">{view.find&&<input type="search" autoFocus placeholder="Find a word or title" aria-label="Find saved records" value={view.query} onChange={e=>update({query:e.target.value})}/>}<div className="os-history-filter-row"><Picker label="Type" value={view.type} options={['All types',...new Set(rows.map(r=>r.type))]} onChange={type=>update({type})}/><Picker label="Sort by" value={view.sort} options={['Recent first','Oldest first','Date']} onChange={sort=>update({sort})}/></div>{view.sort==='Date'&&<details className="os-history-date-range"><summary aria-label="Choose date range">{view.start===view.end?view.start:`${view.start} — ${view.end}`}</summary><div className="os-history-date-fields"><label>From<input type="date" value={view.start} onChange={e=>update({start:e.target.value})}/></label><label>To<input type="date" value={view.end} onChange={e=>update({end:e.target.value})}/></label></div></details>}{filtered.error&&<p role="alert">{filtered.error}</p>}</Box>
    {writing?.status==='error'?<Box label="History unavailable"><p role="alert">Saved writing could not be loaded.</p><button onClick={()=>void writing.refresh()}>Try again</button></Box>:loading?<Box label="Loading history"><p role="status">Loading history…</p></Box>:filtered.days.length?filtered.days.map(group=><Box key={group.day || 'unknown'} label={group.day || 'Date not recorded'}><h2 className="os-history-day">{group.day?new Date(group.day+'T12:00:00').toLocaleDateString('en',{day:'numeric',month:'short',year:'numeric'}):'Date not recorded'}</h2>{group.records.map(row=><button type="button" className="os-history-record" data-history-id={row.id} key={row.id} onClick={e=>{scroll.current=window.scrollY;source.current=e.currentTarget;setSelected(row);}}><strong>{row.title}</strong>{row.body&&<span className="os-history-excerpt">{row.body}</span>}<span className="os-history-meta">{row.type}{row.time?' · '+row.time:''}</span></button>)}</Box>):!filtered.error&&<Box label="No records"><p>{view.query||view.type!=='All types'||view.sort==='Date'?'No records match these filters.':mode==='trash'?'Trash is empty.':'No saved history yet.'}</p></Box>}
  </>}</div>;
}
