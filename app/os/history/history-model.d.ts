import type { CircleState } from '../circle-os-shell';
import type { WritingHistoryEntry } from '../writing-model.js';
export type HistoryRow={id:string;type:string;title:string;body:string;day:string;at:string;time?:string;writingId?:string;legacyGoal?:boolean};
export function validHistoryDay(value:unknown):boolean;
export function historyRecords(state:CircleState,writing?:WritingHistoryEntry[]):HistoryRow[];
export function filterHistory(rows:HistoryRow[],filters?:{type?:string;query?:string;sort?:string;start?:string;end?:string}):{error:string;days:{day:string;records:HistoryRow[]}[]};
