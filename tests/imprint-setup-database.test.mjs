import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { A, B, asAccount, database } from "./helpers/writing-cloud.mjs";

test("setup acknowledges exact revisions, preserves competing answers and protects the completed habit", async () => {
  const db = await database();
  try {
    await db.exec(await readFile(new URL("../supabase/migrations/20261129120000_imprint_setup.sql", import.meta.url), "utf8"));
    const rpc = (operation, account = A, owner = account) => asAccount(db, account, async tx =>
      (await tx.query("select public.circle_imprint_setup($1,$2) as result", [owner, operation])).rows[0].result);
    const make = (kind, baseRevision, fields) => ({ id: crypto.randomUUID(), baseRevision, kind, ...fields });
    const confirmed = { action: "Read one page", cue: "Before bed" };
    const draft = { name: "Maya", habit: { confirmed }, feeling: 0, feelingSaved: true,
      feelingAttribution: { day: "2026-11-28", timeZone: "Asia/Bangkok", at: "2026-11-28T22:15:00Z" },
      imprintRecipe: { version: 1 }, imprintFinished: false };
    const write = make("draft", 0, { draft });
    assert.deepEqual(await rpc(write), { status: "accepted", revision: 1 });
    assert.deepEqual(await rpc(write), { status: "accepted", revision: 1 });
    await assert.rejects(rpc({ ...write, draft: { ...draft, name: "Changed" } }), /reused/);
    const conflict = await rpc(make("draft", 0, { draft: { ...draft, name: "Another draft" } }));
    assert.equal(conflict.status, "conflict");
    assert.equal(conflict.head.draft.name, "Maya");
    const artwork = { bone: "data:image/webp;base64,AAAA", coordinates: "AAAA", groups: {} };
    await assert.rejects(rpc(make("complete", 1, { draft })), /incomplete/);
    await assert.rejects(rpc(make("complete", 1, {
      draft: { ...draft, feelingAttribution: { ...draft.feelingAttribution, day: "2026-11-29" } },
      artwork,
    })), /Invalid feeling Circle day/);
    const finish = make("complete", 1, { draft, artwork });
    assert.deepEqual(await rpc(finish), { status: "accepted", revision: 2 });
    assert.deepEqual(await rpc(finish), { status: "accepted", revision: 2 });
    assert.deepEqual(await rpc({ kind: "artwork" }), artwork);
    assert.equal((await rpc(null)).head.draft.feeling, 0);
    assert.equal((await rpc(make("draft", 2, { draft }))).status, "conflict");
    assert.equal((await rpc(make("habit", 2, { habit: { ...confirmed, status: "archived" } }))).revision, 3);
    assert.equal((await rpc(make("habit", 3, { habit: { ...confirmed, status: "active" } }))).status, "conflict");
    assert.equal((await rpc(null)).head.habit.status, "archived");
    assert.equal((await rpc(null, B)).head, null);
    await assert.rejects(rpc(null, B, A), /Invalid setup owner/);
    await assert.rejects(rpc({ kind: "artwork" }, B, A), /Invalid setup owner/);
    await db.query("delete from auth.users where id=$1", [A]);
    await assert.rejects(rpc(finish), /authenticated account/i);
    assert.equal((await db.query("select count(*)::int as count from circle_private.imprint_setup")).rows[0].count, 0);
  } finally { await db.close(); }
});
