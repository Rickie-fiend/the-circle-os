import assert from "node:assert/strict";
import { createRequire } from "node:module";
import test from "node:test";

const require = createRequire(import.meta.url);
// Run after a local Next build with the reviewed production sync flags.
test("compiled production sync routes keep host, account and RPC boundaries", {
  skip: process.env.CIRCLE_TEST_PRODUCTION_SYNC_BUILD !== "1",
}, async t => {
  const originalFetch = globalThis.fetch;
  t.after(() => { globalThis.fetch = originalFetch; });
  const host = "the-circle-os-ashen.vercel.app";
  const owner = "11111111-1111-4111-8111-111111111111";
  const requests = [];
  let denyOwner = false;
  globalThis.fetch = async (url, init) => {
    requests.push({ url, init });
    assert.equal(new URL(url).origin, "https://gcqmblrkpfvjnewzdycj.supabase.co");
    assert.equal(init.headers.Authorization, "Bearer synthetic-token");
    assert.equal(init.cache, "no-store");
    if (url.endsWith("/auth/v1/user")) return Response.json({ id: owner, email_confirmed_at: "2026-12-09" });
    assert.equal(init.method, "POST");
    return denyOwner ? new Response("private upstream detail", { status: 403 }) : Response.json([]);
  };
  for (const [path, rpc] of [
    ["catalog/chapter-sync", "circle_chapter_sync"],
    ["log-sync", "circle_log_sync"],
    ["shared-task-sync", "circle_shared_task_sync"],
  ]) {
    const { POST } = require(`../.next/server/app/os/${path}/route.js`).routeModule.userland;
    const request = (hostname, payload = { owner }, signedIn = true) => new Request(`https://${hostname}/os/${path}`, {
      method: "POST", headers: signedIn ? { Authorization: "Bearer synthetic-token" } : {}, body: JSON.stringify(payload),
    });
    requests.length = 0;
    assert.equal((await POST(request(`${host}.example.com`))).status, 404);
    assert.equal((await POST(request("other-deployment.vercel.app"))).status, 404);
    assert.equal(requests.length, 0);
    assert.equal((await POST(request(host, { owner }, false))).status, 503);
    assert.equal(requests.length, 0, "signed-out requests never reach Supabase");
    let response = await POST(request(host));
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), []);
    assert.equal(requests.length, 2);
    assert.ok(requests[1].url.endsWith(`/rest/v1/rpc/${rpc}`));
    assert.deepEqual(JSON.parse(requests[1].init.body), { owner });
    denyOwner = true;
    response = await POST(request(host, { owner: "another-owner" }));
    assert.equal(response.status, 403);
    assert.equal(await response.text(), "", "upstream errors do not disclose response bodies");
    denyOwner = false;
    if (path === "shared-task-sync") {
      response = await POST(request(host, { owner, weekGoalInventory: true }));
      assert.equal(response.status, 200);
      assert.ok(requests.at(-1).url.endsWith("/rest/v1/rpc/circle_week_goal_sync"));
      assert.deepEqual(JSON.parse(requests.at(-1).init.body), { owner });
      requests.length = 0;
      assert.equal((await POST(request(host, { owner, protocolHistoryPlan: true }))).status, 404);
      assert.equal(requests.length, 1, "legacy history import never reaches an RPC in production");
    }
  }
});
