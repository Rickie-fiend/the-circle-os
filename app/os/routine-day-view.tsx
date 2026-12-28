'use client';
import {useId,useLayoutEffect,useRef,useState} from 'react';
import {sizeTextAreaToContent} from './text-area-size';
import {useRoutineClock} from './use-routine-clock';
import {useCircleState} from './circle-os-shell';
import {CreationPanel} from './creation-panel';
import {CreativeButton} from './button-engine';
import {TimePicker} from './time-picker';
import {dayItems,shiftDay,type DayItem} from './today/day-model';
import {circleClock,createRoutinePlan,editRoutineOccurrence,changeTimetableSeries,todayTimetable,validPlanDay,routineOccurrence,planVersionForDay,type RoutinePlan,type PlanRow} from './timetable-model';
import {createEmptyState,addTask,updateTask,addHabitDefinition,updateHabitDefinitionParts} from './circle-os-model.js';
import {useDevicePreference} from './today/device-preferences';
import './routine-day-view.css';
import type { TimetableLedger, TimetableRecord } from './timetable-sync-store';

function reviewFields(record:TimetableRecord,day:string){
 const plan=record.routinePlan,fields:Record<string,string>={};
 function version(prefix:string,v:Partial<import('./timetable-model').PlanVersion>){
  fields[prefix+'Action']=v.action||'Not set';fields[prefix+'Cue']=v.cue||'Not set';
  fields[prefix+'Who this makes you']=v.identity||'Not set';
  fields[prefix+'Time']=v.start?time(v.start)+(v.end?'–'+time(v.end):''):'Untimed';
  fields[prefix+'Repeat']=v.repeat==='weekly'?(v.weekdays||[]).map(d=>['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][d]).join(', '):'Once';
  fields[prefix+'Last date']=v.until||'Not set';
 }
 const current=planVersionForDay(plan,day);if(current)version('From today · ',current);
 for(const v of plan.versions.filter(v=>v.from>day))version('From '+v.from+' · ',v);
 for(const [date,e] of Object.entries(plan.exceptions).sort(([a],[b])=>a.localeCompare(b))){
  if(date<day&&!(e.movedTo&&e.movedTo>=day))continue;
  const prefix=date+' · ';
  for(const [key,label] of [['action','Action'],['cue','Cue'],['identity','Who this makes you'],['start','Start time'],['end','End time'],['until','Last date'],['movedFrom','Moved from'],['movedTo','Moved to']] as const){
   if(key in e)fields[prefix+label]=e[key]||'Not set';
  }
  if(e.removed)fields[prefix+'Plan']=e.movedTo?'Moved':'Removed';
  if(e.added)fields[prefix+'Plan']='Added for this date';
 }
 return fields;
}
export function TimetableConflicts(){
 const {timetableCopies,resolveTimetableCopy}=useCircleState(),titleId=useId();
 const [review,setReview]=useState<{key:string;entry:TimetableLedger[string]}|null>(null);
 const [error,setError]=useState(''),[busy,setBusy]=useState(false),[closing,setClosing]=useState(false);
 async function choose(record:TimetableRecord|null){
  if(!review||busy||closing)return;setBusy(true);
  try{await resolveTimetableCopy(review.key,review.entry,record);setError('');setClosing(true);}
  catch(cause){setError(cause instanceof Error?cause.message:'Could not save. Try again.');}
  finally{setBusy(false);}
 }
 const records=review?[...(review.entry.head?[review.entry.head.record]:[]),...(review.entry.competing||[])]:[];
 const fields=records.map(record=>reviewFields(record,circleClock().day));
 const keys=[...new Set(fields.flatMap(row=>Object.keys(row)))].filter(key=>new Set(fields.map(row=>row[key]||'Not set')).size>1);
 function copy(record:TimetableRecord,index:number){
  return <><dl>{keys.map(key=><div key={key}><dt>{key}</dt><dd>{fields[index][key]||'Not set'}</dd></div>)}</dl>
   {record.routinePlan.versions.some(v=>v.from<circleClock().day)&&<details><summary>Earlier plans</summary>{record.routinePlan.versions.filter(v=>v.from<circleClock().day).map(v=><p key={v.from}>{v.from} · {v.action}{v.cue?' · '+v.cue:''}{v.identity?' · '+v.identity:''}{v.start?' · '+time(v.start):''}{v.end?'–'+time(v.end):''}</p>)}</details>}</>;
 }
 return <>{Object.entries(timetableCopies).filter(([,entry])=>entry.competing?.length).map(([key,entry])=><button type="button" className="os-plan-disclosure" key={key} onClick={()=>{setReview({key,entry});setClosing(false);setError('');}}>Review different copies: {entry.head?.record.routinePlan.versions.at(-1)?.action}</button>)}
  {review&&<CreationPanel labelledBy={titleId} closing={closing} onClose={()=>setReview(null)} onDismiss={()=>{if(!busy)setClosing(true);}}>
   <div className="os-plan-editor os-plan-copy-review"><header><h2 id={titleId}>Choose a plan</h2><button type="button" disabled={busy||closing} aria-label="Close comparison" onClick={()=>setClosing(true)}>×</button></header>
    <p>Your earlier records stay unchanged. This choice applies from today.</p>
    {!keys.length&&<p>No differences in upcoming plans.</p>}
    {review.entry.head&&<section><h3>Saved copy</h3>{copy(review.entry.head.record,0)}<CreativeButton styleId="default" disabled={busy||closing} onClick={()=>void choose(null)}>Use saved copy</CreativeButton></section>}
    {review.entry.competing?.map((record,index)=><section key={index}><h3>This phone’s copy{review.entry.competing!.length>1?' '+(index+1):''}</h3>{copy(record,index+(review.entry.head?1:0))}<CreativeButton styleId="default" disabled={busy||closing} onClick={()=>void choose(record)}>Keep this phone’s copy</CreativeButton></section>)}
    {error&&<p role="alert">{error} Close and review the copies again.</p>}
   </div>
  </CreationPanel>}
 </>;
}

export type Row=DayItem & {day:string;start:string|null;end:string|null};
function time(value:string){const [h,m]=value.split(':').map(Number);return `${h%12||12}${m?':'+String(m).padStart(2,'0'):''} ${h<12?'AM':'PM'}`;}
export function RoutineDayView({day:requestedDay,mode='preview',itemKey}:{day:string;mode?:'preview'|'full'|'now';itemKey?:string}){
 const {state,dateKey,setOccurrenceCompletion,toggleRoutineHabit,changeTaskCompletion}=useCircleState();
 const day=validPlanDay(requestedDay)?requestedDay:dateKey;
 const now=useRoutineClock();
 const [later,setLater]=useState(false),[review,setReview]=useState(false),[editing,setEditing]=useState<Row|null|undefined>(),[error,setError]=useState('');
 const rows=(date:string):Row[]=>dayItems(state,date,dateKey).filter(item=>!itemKey||`${item.kind}:${item.id}`===itemKey).map(item=>({...item,day:date,start:item.plannedStart??null,end:item.plannedEnd??null}));
 const all=rows(day),clock=circleClock(now);
 const groups=todayTimetable(all as unknown as PlanRow[],clock.minute,rows(shiftDay(day,-1)) as unknown as PlanRow[]);
 const isCurrent=day===clock.day;
 const active=isCurrent?groups.now as unknown as Row[]:[];
 const future=isCurrent?groups.next as unknown as Row[]:all.filter(r=>r.start);
 const rest=isCurrent?groups.later as unknown as Row[]:future.slice(2);
 const untimed=all.filter(r=>r.start===null&&!r.checked);
 const previous=isCurrent?[...groups.earlier,...groups.done] as unknown as Row[]:all.filter(r=>r.checked&&r.start===null);
 async function check(row:Row){setError('');try{if(row.planId)await setOccurrenceCompletion({kind:row.kind,itemId:row.id,day:row.day,planId:row.planId},!row.checked,row.linked?'week':'routine');else if(row.kind==='habit')toggleRoutineHabit(row.id,!row.checked);else changeTaskCompletion(row.id,!row.checked,row.linked?'week':'routine');}catch(cause){setError(cause instanceof Error?cause.message:'Could not save. Try again.');}}
 function row(item:Row){const current=active.some(r=>r.id===item.id&&r.kind===item.kind);return <div className="os-plan-row" key={`${item.kind}:${item.id}:${item.day}`}>
  <button type="button" className="os-plan-copy" disabled={item.checked||(!item.planId&&day<dateKey)} onClick={()=>setEditing(item)}>
   {item.start&&<time className={current?'is-current':undefined}>{current?'Now · ':''}{time(item.start)}{item.end?'–'+time(item.end):''}</time>}
   <span>{item.text}</span>
  </button>
  <CreativeButton type="button" className={`os-row-tick os-row-tick-${item.kind}`} role="habit" styleId="soft-clay" release="latch" keepMountedOnSuccess aria-label={`${item.checked?'Undo':'Complete'}: ${item.text}`} aria-pressed={item.checked} disabled={!isCurrent} onClick={()=>void check(item)}/>
 </div>;}
 const shown=mode==='full'?all.filter(r=>r.start!==null):mode==='now'?active:[...active,...future.slice(0,2)];
 return <div className="os-routine-day-view">
  {!itemKey&&mode!=='now'&&<TimetableConflicts/>}
  {shown.map(row)}
  {mode!=='now'&&mode!=='full'&&rest.length>0&&<><button type="button" className="os-plan-disclosure" aria-expanded={later} onClick={()=>setLater(!later)}>{later?'Show less':`${rest.length} more ›`}</button>{later&&rest.map(row)}</>}
  {mode!=='now'&&untimed.length>0&&<div className={`os-plan-untimed${shown.length?' has-timed':''}`}>{untimed.map(row)}</div>}
  {mode==='full'&&all.filter(r=>r.start===null&&r.checked).map(row)}
  {mode==='full'&&state.routinePlans?.flatMap(plan=>{const moved=plan.exceptions[day]?.movedTo;const original=planVersionForDay(plan,day);return moved&&original&&(!itemKey||`${plan.kind}:${plan.itemId}`===itemKey)?[<p key={plan.id}>{plan.exceptions[day]?.action||original.action} · Moved to {moved}</p>]:[];})}
  {mode==='preview'&&previous.length>0&&<><button type="button" className="os-plan-disclosure" aria-expanded={review} onClick={()=>setReview(!review)}>Earlier & done · {previous.length} {review?'⌄':'›'}</button>{review&&previous.map(row)}</>}
  {!all.length&&mode!=='now'&&!itemKey&&<p className="os-plan-empty">Nothing planned.</p>}
  {error&&<p role="alert">{error}</p>}
  {mode!=='now'&&day>=dateKey&&!itemKey&&editing!==null&&<button type="button" className="os-plan-add" aria-label="Add habit or task" onClick={()=>setEditing(null)}>+</button>}
  {editing!==undefined&&<RoutinePlanEditor day={day} item={editing} inline={mode==='preview'&&editing===null} requireTime={mode==='full'&&editing===null} onClose={()=>setEditing(undefined)}/>}
 </div>;
}

export function RoutinePlanEditor({day,item,onClose,requireTime,initialText='',onSaved,inline=false,taskOnly=false,onRemove}:{
 day:string;item:Row|null;onClose:()=>void;requireTime:boolean;initialText?:string;onSaved?:(day:string)=>void;inline?:boolean;taskOnly?:boolean;onRemove?:()=>Promise<void>;
}){
 const {state,saveRoutinePlan,dateKey}=useCircleState();
 const timetableEditor=taskOnly||Boolean(item?.kind==='task'&&item.start);
 const titleId=useId(),actionField=useRef<HTMLTextAreaElement>(null),timeDetails=useRef<HTMLDetailsElement>(null),endDetails=useRef<HTMLDetailsElement>(null);
 const pending=useRef(false),acceptedDay=useRef<string|null>(null);
 const [closing,setClosing]=useState(false),[busy,setBusy]=useState(false),[error,setError]=useState('');
 const [timeOpen,setTimeOpen]=useState(timetableEditor);
 const [detailsOpen,setDetailsOpen]=useState(false);
 const inlineEntry=inline&&!detailsOpen;
 const [plan]=useState(()=>state.routinePlans?.find(p=>p.itemId===item?.id&&p.kind===item?.kind));
 const source=item?.kind==='habit'?state.habits.definitions[item.id]:item?state.tasks.items[item.id]:null;
 const effective=plan?routineOccurrence(plan,day):null;
 const [raw,persist]=useDevicePreference('circle-timetable-draft:'+day+':'+(item?.kind||(taskOnly?'timetable':'new'))+':'+(item?.id||'new'));
 const [legacyRaw,clearLegacy]=useDevicePreference('circle-timetable-draft:'+day+':new:new');
 const [legacyRecovered]=useState(()=>{
  if(!taskOnly||item||raw)return false;
  try{return JSON.parse(legacyRaw||'{}').kind==='task';}catch{return false;}
 });
 const originalWeekdays=effective?.weekdays||(source?.schedule&&source.schedule.mode!=='once'?[0,1,2,3,4,5,6]:[]);
 const originalUntil=effective?effective.until||'':source?.schedule?.end||'';
 const [draft,setDraft]=useState(()=>{
  const initial={id:item?.id||'routine-'+crypto.randomUUID(),kind:item?.kind||'task' as 'task'|'habit',
   action:item?.text||initialText,start:item?.start||'',end:item?.end||'',weekdays:originalWeekdays,
   until:originalUntil,cue:item?.cue||'',identity:effective?.identity||(source&&'identity'in source?source.identity||'':''),
   scope:'date' as 'date'|'onward',moveTo:''};
  try {const recovered=JSON.parse(raw||(legacyRecovered?legacyRaw:'')||'{}');return {...initial,...recovered,id:item?.id||recovered.id||initial.id,
   kind:item?.kind||(taskOnly?'task':recovered.kind==='habit'?'habit':'task')} as typeof initial;}catch{return initial;}
 });
 useLayoutEffect(()=>sizeTextAreaToContent(actionField.current),[draft.action]);
 useLayoutEffect(()=>{
  if(!inlineEntry)return;
  const frame=requestAnimationFrame(()=>actionField.current?.closest('form')?.querySelector('.os-plan-quick-actions')?.scrollIntoView({block:'nearest'}));
  return()=>cancelAnimationFrame(frame);
 },[inlineEntry,draft.id]);
 const past=day<dateKey,moving=!timetableEditor&&Boolean(draft.moveTo&&draft.moveTo!==day);
 const repeatChanged=JSON.stringify([...draft.weekdays].sort())!==JSON.stringify([...originalWeekdays].sort())||draft.until!==originalUntil;
 const hasSeries=effective?.repeat==='weekly'||draft.weekdays.length>0;
 const configured=Boolean(draft.start||draft.end||draft.weekdays.length||draft.until||draft.cue||draft.identity);
 function closeInline(){onClose();requestAnimationFrame(()=>document.querySelector<HTMLButtonElement>('.os-today-dashboard .os-plan-add')?.focus({preventScroll:true}));}
 function change(changes:Partial<typeof draft>){
  const next={...draft,...changes,...(changes.kind==='habit'&&!draft.weekdays.length?{weekdays:[0,1,2,3,4,5,6]}:{})};
  setDraft(next);
  try {persist(JSON.stringify(next));setError('');}catch{setError('Could not keep this draft. Try again.');}
 }
 function close(){if(!pending.current)setClosing(true);}
 function finish(){if(acceptedDay.current)onSaved?.(acceptedDay.current);onClose();}
 async function save(kind=draft.kind){
  if(pending.current||closing)return;
  pending.current=true;setBusy(true);setError('');
  try{
   if(timetableEditor&&past)throw Error('Past plans stay unchanged.');
   const savingDraft={...draft,kind,weekdays:kind!==draft.kind?(kind==='habit'?[0,1,2,3,4,5,6]:[]):draft.weekdays};
   const version={from:day,action:savingDraft.action.trim(),cue:draft.cue,identity:draft.identity,
    repeat:savingDraft.weekdays.length?'weekly' as const:'once' as const,weekdays:savingDraft.weekdays,
    until:draft.until||null,start:draft.start||null,end:draft.end||null};
   if(requireTime&&!version.start){
    if(timeDetails.current){timeDetails.current.open=true;timeDetails.current.querySelector<HTMLElement>('[role="listbox"]')?.focus();}
    throw Error('Choose a start time.');
   }
   if(moving&&repeatChanged)throw Error('Save repeat changes before moving this occurrence.');
   if(!timetableEditor&&plan&&repeatChanged&&draft.scope==='date'&&!moving)throw Error('Choose this date onward to change repeat settings.');
   let next:RoutinePlan;
   if(plan){
    const checks=plan.kind==='habit'?state.habits.completions:state.tasks.completions;
    if(item?.checked||checks?.[day+':'+plan.itemId]?.completed)throw Error('Completed items cannot move or change.');
    const occurrenceChanges={action:version.action,cue:version.cue,identity:version.identity,start:version.start,end:version.end};
    const changes=moving||draft.scope==='date'?occurrenceChanges:{...occurrenceChanges,repeat:version.repeat,weekdays:version.weekdays,until:version.until};
    next=timetableEditor&&effective?.repeat==='weekly'
     ?changeTimetableSeries(plan,{today:circleClock().day,changes:{...occurrenceChanges,repeat:version.repeat,weekdays:version.weekdays,until:version.until}})
     :editRoutineOccurrence(plan,{day,today:circleClock().day,scope:timetableEditor?'onward':draft.scope,changes:timetableEditor?{...occurrenceChanges,repeat:version.repeat,weekdays:version.weekdays,until:version.until}:changes,moveTo:timetableEditor?undefined:draft.moveTo});
   }else{
    if(day<circleClock().day)throw Error('Choose today or a future date.');
    next=createRoutinePlan({id:'plan-'+kind+'-'+draft.id,kind,itemId:draft.id,version,at:new Date().toISOString()});
   }
   let creation;
   if(!item){
    let initial=createEmptyState() as unknown as import('./circle-os-shell').CircleState;
    if(kind==='task'){
     initial=updateTask(addTask(initial,draft.id).state,draft.id,version.action) as typeof initial;
     creation={id:crypto.randomUUID(),baseRevision:0,record:{task:initial.tasks.items[draft.id]}};
    }else{
     initial=updateHabitDefinitionParts(addHabitDefinition(initial,draft.id,{draft:true}).state,draft.id,{action:version.action,cue:version.cue,identity:version.identity}) as typeof initial;
     creation={id:crypto.randomUUID(),baseRevision:0,record:{habit:initial.habits.definitions[draft.id]}};
    }
    const schedule={mode:version.weekdays.length?'ongoing':'once',start:day,end:version.until,days:null};
    if('task'in creation.record&&creation.record.task)creation.record.task.schedule=schedule;
    else if('habit'in creation.record&&creation.record.habit)creation.record.habit.schedule=schedule;
   }
   await saveRoutinePlan(next,creation,plan);
   try{persist('');if(legacyRecovered)clearLegacy('');}catch{/* Local acceptance is independent of draft cleanup. */}
   if(inline){
    setDraft({...draft,id:'routine-'+crypto.randomUUID(),action:'',kind:'task',start:'',end:'',weekdays:[],until:'',cue:'',identity:'',moveTo:''});
    setDetailsOpen(false);
    requestAnimationFrame(()=>actionField.current?.focus({preventScroll:true}));
   }else{acceptedDay.current=moving?draft.moveTo:day;setClosing(true);}
  }catch(cause){setError(cause instanceof Error?cause.message:'Could not save. Try again.');}
  finally{pending.current=false;setBusy(false);}
 }
 const form=<form className={`os-plan-editor${inlineEntry?' os-plan-inline':''}${timetableEditor?' os-timetable-editor':''}`} aria-label={inlineEntry?'Quick routine':undefined} aria-busy={busy} onKeyDown={event=>{if(inlineEntry&&event.key==='Escape'){event.stopPropagation();closeInline();}}} onSubmit={event=>{event.preventDefault();if(!inlineEntry||!configured)void save();}}>
   <header><h2 id={titleId} className={!item&&!taskOnly?'os-visually-hidden':undefined}>{timetableEditor?(item?'Edit':'Add'):item?'Edit item':'Add item'}</h2><button type="button" disabled={busy||closing} aria-label="Close editor" onClick={()=>inlineEntry?closeInline():close()}>{timetableEditor?<svg aria-hidden="true" width="8" height="8" viewBox="0 0 8 8" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="m1 1 6 6M7 1 1 7"/></svg>:'×'}</button></header>
   {!item&&!inlineEntry&&!taskOnly&&<div className="os-plan-kinds" role="group" aria-label="Type">{(['task','habit'] as const).map(kind=><button key={kind} type="button" disabled={busy||closing} aria-pressed={draft.kind===kind} onClick={()=>change({kind})}>{kind==='task'?'Task':'Habit'}</button>)}</div>}
   <fieldset disabled={busy||closing||past}>
    <textarea ref={actionField} autoFocus={inlineEntry} data-os-padded-editor data-creation-focus aria-label="Action" placeholder="What would you like to do?" rows={1} maxLength={240} value={draft.action} onChange={event=>change({action:event.target.value})} onKeyDown={event=>{if(inlineEntry&&event.key==='Enter'&&!event.shiftKey&&!event.nativeEvent.isComposing){event.preventDefault();if(draft.action.trim()){if(configured)setDetailsOpen(true);else void save();}}}}/>
    {inlineEntry?<><button type="button" onClick={()=>setDetailsOpen(true)}>Plan details</button>{configured&&<p>{draft.start?time(draft.start)+' · ':''}{draft.weekdays.length===7?'Every day':draft.weekdays.length?draft.weekdays.length+' days a week':'Once'}{draft.until?' · Until '+draft.until:''}{draft.cue?' · '+draft.cue:''}{draft.identity?' · '+draft.identity:''}</p>}</>:<>
    {plan&&hasSeries&&!moving&&!timetableEditor&&<label>Change<select aria-label="Dates to change" value={draft.scope} onChange={event=>change({scope:event.target.value as 'date'|'onward'})}><option value="date">This date</option><option value="onward">This date onward</option></select></label>}
    <div className={timetableEditor?'os-timetable-settings':'os-plan-settings'}>
    <details name={!item?'routine-setting-'+titleId:undefined} ref={timeDetails} open={timeOpen} onToggle={event=>setTimeOpen(event.currentTarget.open)}><summary>{draft.start?time(draft.start)+(!timetableEditor&&draft.end?'–'+time(draft.end):''):requireTime?'Set start time':'Add time'}</summary>
     <TimePicker compact={timetableEditor} label="Start time" value={draft.start} onChange={start=>change({start})}/>
     <details ref={endDetails}><summary>{draft.end?'Ends '+time(draft.end):'Add end time'}</summary><TimePicker compact={timetableEditor} label="End time" value={draft.end} onChange={end=>change({end})}/>{draft.end&&<button type="button" onClick={()=>{change({end:''});if(timetableEditor&&endDetails.current){endDetails.current.open=false;endDetails.current.querySelector('summary')?.focus();}}}>Remove end time</button>}</details>
     {draft.start&&!requireTime&&<button type="button" onClick={()=>change({start:'',end:''})}>Remove time</button>}
    </details>
    {!item?.linked&&!moving&&<details name={!item?'routine-setting-'+titleId:undefined}><summary>Repeat · {draft.weekdays.length===7?'Every day':draft.weekdays.length?draft.weekdays.length+' days a week':'Once'}{draft.until?' · Until '+draft.until:''}</summary>
     <div className="os-plan-weekdays">{['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map((name,index)=><button key={name} type="button" aria-pressed={draft.weekdays.includes(index)} onClick={()=>change({weekdays:draft.weekdays.includes(index)?draft.weekdays.filter(d=>d!==index):[...draft.weekdays,index],scope:plan?'onward':draft.scope})}>{name}</button>)}{timetableEditor&&<button type="button" aria-pressed={draft.weekdays.length===7} onClick={()=>change({weekdays:[0,1,2,3,4,5,6],scope:plan?'onward':draft.scope})}>All</button>}</div>
     {!timetableEditor&&draft.weekdays.length>0&&<details><summary>{draft.until?'Until '+draft.until:'Add last date'}</summary><input type="date" aria-label="Last date" min={day} value={draft.until} onChange={event=>change({until:event.target.value,scope:plan?'onward':draft.scope})}/></details>}
    </details>}
    </div>
    {!taskOnly&&draft.kind==='habit'&&<details name={!item?'routine-setting-'+titleId:undefined}><summary>Habit details</summary><label>Cue<input value={draft.cue} maxLength={120} onChange={event=>change({cue:event.target.value})}/></label><label>Who this makes you<input value={draft.identity} maxLength={120} onChange={event=>change({identity:event.target.value})}/></label></details>}
    </>}
   </fieldset>
   {plan&&!timetableEditor&&<details open={draft.moveTo?true:undefined}><summary>Move this occurrence</summary><label>New date<input type="date" aria-label="Move to date" min={dateKey} value={draft.moveTo} disabled={busy||closing} onChange={event=>change({moveTo:event.target.value})}/></label>{moving&&<p>Move changes only this occurrence.</p>}</details>}
   {error&&<p role="alert">{error}</p>}
   {onRemove && <button type="button" disabled={busy||closing} onClick={async()=>{if(pending.current)return;pending.current=true;setBusy(true);try{await onRemove();setClosing(true);}catch(cause){setError(cause instanceof Error?cause.message:'Could not remove. Try again.');}finally{pending.current=false;setBusy(false);}}}>Remove</button>}
   {inlineEntry?configured?<CreativeButton type="button" styleId="default" onClick={()=>setDetailsOpen(true)}>Continue plan</CreativeButton>:<div className="os-plan-quick-actions">{(['task','habit'] as const).map(kind=><CreativeButton key={kind} type="button" styleId="default" disabled={busy||!draft.action.trim()} keepMountedOnSuccess onClick={()=>void save(kind)}>Add {kind}</CreativeButton>)}</div>:<CreativeButton type="submit" styleId="default" sizing="content" disabled={busy||closing||!draft.action.trim()||(timetableEditor&&past)} keepMountedOnSuccess>{item?'Save':'Add'}</CreativeButton>}
  </form>;
 return inlineEntry?form:<CreationPanel labelledBy={titleId} closing={closing} onClose={inline?()=>{setClosing(false);setDetailsOpen(false);}:finish} onDismiss={close}>{form}</CreationPanel>;
}
