import { catalogAccount } from "../catalog/server";
import { isHostedImprintOnboardingPilot, isVerifiedImprintPilot } from "../imprint-onboarding-pilot";

export async function POST(request: Request) {
  if (isHostedImprintOnboardingPilot() || !isVerifiedImprintPilot()) return new Response(null, { status: 404 });
  let connection;
  try {
    connection = await catalogAccount(request);
  } catch {
    return new Response(null, { status: 401 });
  }
  try {
    const body = await request.text();
    if (Buffer.byteLength(body) > 10_100_000) return new Response(null, { status: 413 });
    const response = await fetch(connection.url + "/rest/v1/rpc/circle_imprint_setup", {
      method: "POST", headers: connection.headers, body, cache: "no-store", redirect: "error",
      signal: AbortSignal.any([request.signal, AbortSignal.timeout(20000)]),
    });
    if (!response.ok) return new Response(null, { status: response.status });
    return new Response(response.body, { headers: {
      "Content-Type": "application/json", "Cache-Control": "private, no-store",
    } });
  } catch {
    return new Response(null, { status: 503 });
  }
}
