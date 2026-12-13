import type { CircleState } from '../circle-os-shell';
import type { WritingHistoryEntry } from '../writing-model.js';
export type DayItem = { id: string; kind: 'habit' | 'task'; text: string; cue: string; checked: boolean; overdue: boolean; plannedDay?: string; linked?: boolean };
export function shiftDay(day: string, offset: number): string;
export function dayItems(state: CircleState, day: string, today: string): DayItem[];
export function selectDayNote(history: WritingHistoryEntry[], day: string, pinnedId?: string): WritingHistoryEntry | undefined;
