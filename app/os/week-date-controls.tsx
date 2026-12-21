export const dayLabel = (day: string, options: Intl.DateTimeFormatOptions = { weekday: 'long', month: 'long', day: 'numeric' }) => new Date(`${day}T12:00:00Z`).toLocaleDateString('en-US', { ...options, timeZone: 'UTC' });
export const weekRangeLabel = (start:string,end:string) => `${dayLabel(start,{month:'short',day:'numeric'})} – ${dayLabel(end,{month:'short',day:'numeric',year:'numeric'})}`;
export function WeekArrow({next=false}:{next?:boolean}) {
  return <svg aria-hidden="true" width="8" height="16" viewBox="0 0 8 16"><path d={next?'M1 1 7.25 8 1 15':'M7 1 .75 8 7 15'} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/></svg>;
}
export function CurrentWeekIcon() {
  return <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 2v6m10-6v6M3 11h18"/><circle cx="12" cy="16" r="1.5" fill="currentColor"/></svg>;
}
