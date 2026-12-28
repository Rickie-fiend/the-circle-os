import { routineOccurrence, timetableWindow, planDayRows, circleClock } from './timetable-model.js';
import { taskIsUnderDoneGoal } from './goal-model.js';

export function occurrenceForCheck(state, plans, target, now = new Date(), allowRecorded = false) {
  const plan = plans.find(p => p.kind === target.kind && p.itemId === target.itemId);
  let occurrence = plan && routineOccurrence(plan, target.day);
  const prior=target.kind==='habit'?state.habits.completions[`${target.day}:${target.itemId}`]:state.tasks.completions?.[`${target.day}:${target.itemId}`];
  if(!occurrence&&allowRecorded&&prior?.completed&&prior.planned?.planId===plan?.id) occurrence={...prior.planned,kind:target.kind,itemId:target.itemId,planId:plan.id,id:`${target.kind}:${target.itemId}:${target.day}`};
  if (!occurrence || (target.planId && plan.id !== target.planId)) throw Error('This plan changed. Reopen it to continue.');
  const source = target.kind === 'habit' ? state.habits.definitions[target.itemId] : state.tasks.items[target.itemId];
  if (!source || source.status === 'archived') throw Error('This item is no longer available.');
  if(target.kind==='task'&&taskIsUnderDoneGoal(state,target.itemId))throw Error('Reopen the goal before checking this task.');
  const clock = circleClock(now);
  if (target.day !== clock.day) {
    const previous = new Date(clock.day + 'T12:00:00Z'); previous.setUTCDate(previous.getUTCDate()-1);
    const rows = planDayRows(plans,target.day);
    const range = timetableWindow(occurrence,rows);
    if (previous.toISOString().slice(0,10) !== target.day || !range || range.end <= 1440 || clock.minute >= range.end-1440) throw Error('Only today or an active overnight item can be checked.');
  }
  return occurrence;
}

export function setOccurrenceCompletion(state, plans, target, completed, action) {
  if (typeof completed !== 'boolean' || !action?.id || !Number.isFinite(Date.parse(action.at)) || !action.timeZone) throw Error('Invalid check-off action.');
  const row = occurrenceForCheck(state,plans,target,new Date(action.at),!completed);
  const key = `${row.day}:${row.itemId}`;
  const previous = row.kind === 'habit' ? state.habits.completions[key] : state.tasks.completions?.[key];
  if (Boolean(previous?.completed) === completed) return state;
  const snapshot = { planId:row.planId, day:row.day, action:row.action, cue:row.cue || '', identity:row.identity || '', start:row.start ?? null,end:row.end ?? null };
  const common = { ...previous,id:key,dateKey:row.day,completed,completedAt:completed?action.at:null,updatedAt:action.at,
    ...(completed?{planned:snapshot}:{}), timeZone:action.timeZone };
  if(row.kind==='habit') {
    const record = {...common,habitId:row.itemId,imprintOperation:action.id,
      ...(completed?{snapshot:{text:row.action,action:row.action,cue:row.cue||'',identity:row.identity||''},
        ...(!previous?.imprintFirstUse?{imprintFirstUse:{at:action.at,timeZone:action.timeZone}}:{})}:{})};
    return {...state,habits:{...state.habits,completions:{...state.habits.completions,[key]:record}}};
  }
  const firstUses=previous?.imprint?.firstUses ?? [];
  const origin=action.origin || 'routine';
  const imprint={...previous?.imprint,operation:action.id,origin,day:row.day,at:action.at,timeZone:action.timeZone,
    firstUses:completed&&!firstUses.some(use=>use.origin===origin&&use.day===row.day)?[...firstUses,{origin,day:row.day,at:action.at,timeZone:action.timeZone}]:firstUses};
  return {...state,tasks:{...state.tasks,completions:{...state.tasks.completions,[key]:{...common,taskId:row.itemId,text:completed?row.action:previous.text,imprint}}}};
}

export function plannedDayItems(state,day,today) {
 const plans=state.routinePlans || [];
 const rows=planDayRows(plans,day);
 for(const plan of plans) {
  const check=plan.kind==='habit'?state.habits.completions[`${day}:${plan.itemId}`]:state.tasks.completions?.[`${day}:${plan.itemId}`];
  if(check?.completed&&check.planned?.planId===plan.id&&!rows.some(row=>row.kind===plan.kind&&row.itemId===plan.itemId))rows.push({...check.planned,kind:plan.kind,itemId:plan.itemId,planId:plan.id,day});
 }
 return rows.flatMap(row=>{
  const source=row.kind==='habit'?state.habits.definitions[row.itemId]:state.tasks.items[row.itemId];
  const key=`${day}:${row.itemId}`;
  const check=row.kind==='habit'?state.habits.completions[key]:state.tasks.completions?.[key];
  if((!source||source.status==='archived'||(row.kind==='task'&&taskIsUnderDoneGoal(state,row.itemId)))&&!check?.completed)return [];
  const saved=check?.completed?check.planned:null;
  return [{id:row.itemId,kind:row.kind,text:check?.completed?(check.planned?.action||check.snapshot?.action||check.text||row.action):row.action,
    cue:saved?.cue??row.cue??'',checked:Boolean(check?.completed),overdue:false,plannedDay:day,plannedStart:saved?(saved.start??null):(row.start??null),plannedEnd:saved?(saved.end??null):(row.end??null),
    planId:row.planId,linked:Object.values(state.goals.steps).some(step=>step.taskId===row.itemId),editable:day===today}];
 });
}
