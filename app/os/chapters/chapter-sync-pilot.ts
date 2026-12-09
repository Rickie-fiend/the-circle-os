export function isChapterSyncPilot(host: string) {
  if (host && host === process.env.CIRCLE_COMBINED_SYNC_PRODUCTION_HOST) return true;
  if (host && host === process.env.CIRCLE_COMBINED_SYNC_PREVIEW_HOST) return true;
  if (!["localhost", "127.0.0.1"].includes(host)) return false;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
  switch (process.env.NEXT_PUBLIC_CIRCLE_CHAPTER_SYNC) {
    case "pilot":
      return /^https?:\/\/(?:localhost|127\.0\.0\.1)(?::[0-9]+)?$/.test(url);
    case "hosted-test":
      return /^https:\/\/[a-z0-9]{20}\.supabase\.co$/.test(url);
    default:
      return false;
  }
}
