import type { CircleState } from './circle-os-shell';
import type { RoutinePlan, RoutineOccurrence } from './timetable-model';
import type { DayItem } from './today/day-model';
export type OccurrenceTarget={kind:'habit'|'task';itemId:string;day:string;planId?:string};
export function occurrenceForCheck(state:CircleState,plans:RoutinePlan[],target:OccurrenceTarget,now?:Date):RoutineOccurrence;
export function setOccurrenceCompletion(state:CircleState,plans:RoutinePlan[],target:OccurrenceTarget,completed:boolean,action:{id:string;at:string;timeZone:string;origin?:'routine'|'week'}):CircleState;
export function plannedDayItems(state:CircleState,day:string,today:string):DayItem[];
