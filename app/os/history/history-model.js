import { getDateKey, habitHistoryRecord, protocolPhaseRecords } from '../circle-os-model.js';
import { weekActivityHistory, weekHistory } from '../week-history.js';
import { buildAthenaReading } from '../athena-memory-model.js';

export function validHistoryDay(value) {
  return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && Number.isFinite(Date.parse(value+'T12:00:00Z')) && new Date(value+'T12:00:00Z').toISOString().slice(0,10) === value;
}
const dayAt = at => Number.isFinite(Date.parse(at)) ? getDateKey(new Date(at)) : '';
/** A read projection only: never normalize, create a day, or write evidence. */
export function historyRecords(state, writing = []) {
  const rows = new Map();
  const add = row => rows.set(row.id, { body:'', at:'', day:'', ...row, day:validHistoryDay(row.day) ? row.day : '' });
  for (const entry of writing) add({ id:'writing:'+entry.id, type:entry.kind==='note'?'Notes':entry.kind==='reading-answer'?'Reading replies':entry.kind==='thought'?'Thoughts':'Deep Thoughts', title:entry.content.title || entry.source?.question || (entry.kind==='note'?'Untitled':'Deep Thought'), body:entry.content.body, day:entry.attribution.day, at:entry.startedAt || entry.createdAt, writingId:entry.id });
  const days = new Set([...Object.keys(state.days || {}), ...Object.values(state.habits?.completions || {}).map(r=>r.dateKey), ...Object.values(state.tasks?.completions || {}).map(r=>r.dateKey), ...Object.values(state.tasks?.items || {}).filter(r=>r.status==='completed').map(r=>r.completionSnapshot?.dateKey || dayAt(r.completedAt))]);
  for(const day of days) {
    if(!validHistoryDay(day)) continue;
    const record=habitHistoryRecord(state,day);
    for(const habit of record.habits) {const completion=Object.values(state.habits.completions).find(c=>c.habitId===habit.id&&c.dateKey===day&&c.completed);add({id:`habit:${habit.id}:${day}`,type:'Routine',title:habit.wordingSource==='snapshot'?(habit.parts?.action || habit.text):'Habit completion',body:[habit.wordingSource!=='snapshot'?'Past wording not recorded. Current name: '+habit.text:'',habit.wordingSource==='snapshot'?habit.parts?.cue:'',habit.wordingSource==='snapshot'?habit.parts?.identity:''].filter(Boolean).join('\n'),day,at:completion?.completedAt || ''});}
    for(const task of record.tasks) {
      const item=state.tasks.items[task.id],dated=Object.values(state.tasks.completions || {}).find(r=>r.taskId===task.id&&r.dateKey===day&&r.completed);
      const known=typeof item?.completionSnapshot?.text==='string'||typeof dated?.text==='string';
      add({id:`task:${task.id}:${day}`,type:'Routine',title:known?task.text:'Task completion',body:known?'':'Past wording not recorded. Current name: '+(task.text || 'Unavailable'),day:item?.completionSnapshot?.dateKey || dated?.dateKey || '',at:dated?.completedAt || item?.completedAt || ''});
    }
    const logDay=state.days?.[day];
    const blocks=(logDay?.timeBlocks || []).filter(block=>[block.title || block.activity || '',...(block.moments?.length?block.moments:block.note?[block.note]:[])].some(text=>text.trim()));
    if(logDay?.title?.trim()&&!blocks.length)add({id:`log-day:${day}`,type:'Log',title:logDay.title,day});
    for(const block of blocks) {const words=[block.title || block.activity || '',...(block.moments?.length?block.moments:block.note?[block.note]:[])].filter(Boolean);add({id:`log:${day}:${block.id}`,type:'Log',title:words[0],body:words.slice(1).join('\n'),day,at:block.createdAt || '',time:block.start});}
  }
  for(const row of weekActivityHistory(state)) {const day=row.dateKey || dayAt(row.at);if(row.kind==='task' && rows.has(`task:${row.id.replace(/^task-/,'')}:${day}`))continue;add({id:'week:'+row.id,type:'Week',title:row.text,day,at:row.at,body:row.goalText&&row.goalText!==row.text?row.goalText:'',legacyGoal:row.kind==='goal'});}
  for(const week of weekHistory(state)) {
    for(const goal of week.goals) if(!rows.has('week:goal-'+goal.id))add({id:'week:goal-'+goal.id,type:'Week',title:goal.text || 'Previous goal',day:week.weekKey,body:goal.steps.map(step=>`${step.dateKey || 'Date not recorded'} · ${step.text}`).join('\n'),legacyGoal:true});
    if(week.review) add({id:'review:'+week.weekKey,type:'Week',title:'Week of '+week.weekKey,day:week.weekKey,at:week.review.reviewedAt || '',body:[['Did it happen?',week.review.kept===true?'Yes':week.review.kept===false?'No':'Not recorded'],['What moved?',week.review.moved],['What got in the way?',week.review.blocked],['What will you keep?',week.review.keep]].filter(([,v])=>v).map(([k,v])=>k+'\n'+v).join('\n\n')});
  }
  for(const goal of Object.values(state.goals?.items || {})) if(goal.scope==='week'&&goal.text?.trim()&&!rows.has('week:goal-'+goal.id))add({id:'week:goal-'+goal.id,type:'Week',title:goal.text,body:Object.values(state.goals.steps || {}).filter(step=>step.goalId===goal.id).map(step=>state.tasks.items[step.taskId]?.text || 'Task unavailable').join('\n'),day:goal.dateKey,legacyGoal:true});
  for(const phase of protocolPhaseRecords(state)) add({id:'phase:'+phase.id,type:'Protocol',title:phase.name || 'Protocol',day:phase.endDateKey || '',at:phase.endedAt || '',body:[phase.endedEarly?'Ended early':'Finished',phase.startDateKey&&phase.endDateKey?`${phase.startDateKey} — ${phase.endDateKey}`:'Dates unavailable',...phase.terms.map(t=>[t.text || t.action || '',(!phase.importedHistory||Number.isInteger(t.applicableDays))?`${t.keptDays}/${t.applicableDays ?? phase.days}`:'',t.wordingSource==='current'?'Earlier wording unavailable':''].filter(Boolean).join(' · '))].filter(Boolean).join('\n')});
  for(const edition of buildAthenaReading(state.athenaMemory).editions) {const body=Object.values(edition.pages || {}).flat().flatMap(p=>p.paragraphs?.length?p.paragraphs:p.text?[p.text]:[]).join('\n\n');if(edition.cover || body)add({id:'reading:'+edition.id,type:'Athena',title:edition.cover || 'Athena’s reading',body,at:edition.publishedAt || '',day:dayAt(edition.publishedAt)});}
  // Dated Timetable snapshots own the words and planned time, including after
  // a source rename, schedule change or archive. They share the existing ID.
  for(const [kind,completions] of [['habit',state.habits?.completions],['task',state.tasks?.completions]]) {
    for(const check of Object.values(completions||{})) {
      if(!check.completed||!check.planned)continue;
      const saved=check.planned,id=kind==='habit'?check.habitId:check.taskId;
      add({id:`${kind}:${id}:${saved.day}`,type:'Routine',title:saved.action,day:saved.day,at:check.completedAt||'',time:saved.start||'',body:[saved.cue,saved.identity,saved.start?`Planned: ${saved.start}${saved.end?'–'+saved.end:''}`:''].filter(Boolean).join('\n')});
    }
  }
  return [...rows.values()];
}
export function filterHistory(rows, {type='All types',query='',sort='recent',start='',end=''}={}) {
  const term=query.trim().toLocaleLowerCase();
  if(sort==='date' && (!validHistoryDay(start)||!validHistoryDay(end)||start>end)) return {error:'Choose a valid start and end date.',days:[]};
  const selected=rows.filter(r=>(type==='All types'||r.type===type)&&(!term||[r.title,r.body,r.type,r.day].join(' ').toLocaleLowerCase().includes(term))&&(sort!=='date'||r.day&&r.day>=start&&r.day<=end));
  const direction=sort==='oldest'?1:-1;
  selected.sort((a,b)=>!a.day?(!b.day?a.id.localeCompare(b.id):1):!b.day?-1:direction*(a.day.localeCompare(b.day)||a.at.localeCompare(b.at))||a.id.localeCompare(b.id));
  const groups=new Map();for(const row of selected){if(!groups.has(row.day))groups.set(row.day,[]);groups.get(row.day).push(row);}
  return {error:'',days:[...groups].map(([day,records])=>({day,records}))};
}
