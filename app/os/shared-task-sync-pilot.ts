export function isSharedTaskSyncPilot(hostname: string) {
  if (hostname && hostname === process.env.CIRCLE_COMBINED_SYNC_PRODUCTION_HOST) return true;
  if (hostname && hostname === process.env.CIRCLE_COMBINED_SYNC_PREVIEW_HOST) return true;
  if (!["localhost", "127.0.0.1"].includes(hostname)) return false;
  const origin = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
  switch (process.env.NEXT_PUBLIC_CIRCLE_SHARED_TASK_SYNC) {
    case "pilot":
      return /^http:\/\/(?:localhost|127\.0\.0\.1)(?::\d+)?$/.test(origin);
    case "hosted-test":
      return /^https:\/\/[a-z0-9]{20}\.supabase\.co$/.test(origin);
    default:
      return false;
  }
}

export function isProtocolHistoryImportPilot(hostname: string) {
  return ["localhost", "127.0.0.1"].includes(hostname) &&
    process.env.NEXT_PUBLIC_CIRCLE_PROTOCOL_HISTORY_IMPORT === "1" &&
    process.env.NEXT_PUBLIC_CIRCLE_SHARED_TASK_SYNC === "pilot" && isSharedTaskSyncPilot(hostname);
}
