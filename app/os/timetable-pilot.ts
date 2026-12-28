export function isTimetableEnabled(hostname: string) {
  if (hostname && hostname === process.env.CIRCLE_TIMETABLE_PRODUCTION_HOST) return true;
  return process.env.NEXT_PUBLIC_CIRCLE_TIMETABLE_REVIEW === 'enabled' &&
    ['localhost', '127.0.0.1'].includes(hostname);
}
