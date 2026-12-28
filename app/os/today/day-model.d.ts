import type { CircleState } from '../circle-os-shell';
import type { WritingHistoryEntry } from '../writing-model.js';
import type { ProtocolItemView } from '../protocol-page';
export type DayItem = { id: string; kind: 'habit' | 'task'; text: string; cue: string; checked: boolean; overdue: boolean; plannedDay?: string; linked?: boolean; planId?: string; plannedStart?: string | null; plannedEnd?: string | null };
export function shiftDay(day: string, offset: number): string;
export function dayProtocol(state: CircleState, day: string, today: string): {
  run: {id: string; name: string; days: number; status: string}; day: number; sealed: boolean;
  terms: (ProtocolItemView & {wordingSource?: string})[]; editable: boolean; missingWording: boolean;
} | null;
export function dayItems(state: CircleState, day: string, today: string): DayItem[];
export function routineDayItems(state: CircleState, day: string, today: string, now: Date): DayItem[];
export function selectDayNote(history: WritingHistoryEntry[], day: string, pinnedId?: string): WritingHistoryEntry | undefined;
