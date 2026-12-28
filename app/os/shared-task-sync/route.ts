import { catalogAccount } from "../catalog/server";
import { isProtocolHistoryImportPilot, isSharedTaskSyncPilot } from "../shared-task-sync-pilot";
import { isTimetableEnabled } from "../timetable-pilot";

export async function POST(request: Request) {
  const { hostname } = new URL(request.url);
  if (!isSharedTaskSyncPilot(hostname)) return new Response(null, { status: 404 });
  if (process.env.NEXT_PUBLIC_CIRCLE_SHARED_TASK_SYNC === "hosted-test" &&
      process.env.CIRCLE_SHARED_TASK_SYNC_TEST_ORIGIN !== process.env.NEXT_PUBLIC_SUPABASE_URL) {
    return new Response(null, { status: 404 });
  }
  try {
    const { url, headers } = await catalogAccount(request);
    const body = await request.text();
    const bytes = Buffer.byteLength(body);
    if (bytes > 2_000_000) return new Response(null, { status: 413 });
    const payload = JSON.parse(body);
    const record = payload?.operation?.record;
    const historyPlan = payload?.protocolHistoryPlan === true;
    if (payload?.timetableInventory === true && !isTimetableEnabled(hostname)) return new Response(null, { status: 404 });
    if (payload?.timetableInventory === true && (historyPlan || payload?.weekGoalInventory === true)) return new Response(null, { status: 400 });
    if ((record?.protocolHistory || historyPlan) && !isProtocolHistoryImportPilot(hostname)) return new Response(null, { status: 404 });
    if (bytes > 65536 && !record?.group && !record?.protocolPhase && !record?.protocolChanges && !record?.protocolHistory) {
      return new Response(null, { status: 413 });
    }
    const weekGoals = payload?.weekGoalInventory === true || Boolean(record?.weekGoalCompletion);
    const rpc = payload?.timetableInventory === true ? "circle_timetable_sync" : weekGoals ? "circle_week_goal_sync" : historyPlan ? "circle_protocol_history_plan" : "circle_shared_task_sync";
    const rpcBody = payload?.timetableInventory === true
      ? JSON.stringify({ owner: payload.owner, operation: payload.operation ?? null })
      : historyPlan || payload?.weekGoalInventory === true ? JSON.stringify({ owner: payload.owner }) : body;
    const response = await fetch(`${url}/rest/v1/rpc/${rpc}`, {
      method: "POST", headers, body: rpcBody,
      cache: "no-store", redirect: "error",
      signal: AbortSignal.any([request.signal, AbortSignal.timeout(12000)]),
    });
    if (!response.ok) return new Response(null, { status: response.status });
    return Response.json(await response.json(), { headers: { "Cache-Control": "private, no-store" } });
  } catch {
    return new Response(null, { status: 503 });
  }
}
