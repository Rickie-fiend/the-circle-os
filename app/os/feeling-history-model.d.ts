import type { SetupDraft } from './imprint-setup-store';
export type FeelingPoint = { value: number; day: string | null; at: string | null; timeZone: string | null };
export function savedSetupFeeling(draft?: SetupDraft): FeelingPoint | null;
export function weekStartKey(day: string): string;
export function shiftDateKey(day: string, amount: number): string;
export type FeelingJournalMoment = FeelingPoint & { id: string; note: string };
export function feelingDayMoments(points: FeelingJournalMoment[], day: string | null): FeelingJournalMoment[];
export function feelingTimeLabel(point: FeelingPoint): string;
