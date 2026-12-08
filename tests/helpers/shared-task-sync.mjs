import { readFile } from "node:fs/promises";
import { asAccount, database } from "./writing-cloud.mjs";
import { createTemplateDraft, createTemplateItem, createTemplatePage } from "../../app/os/admin/template-model.js";

export function routineSyncFixture() {
  const { template } = createTemplateDraft();
  template.title = "A small daily routine";
  template.items[0].action = "Read one page";
  template.items.push({ ...createTemplateItem("task"), action: "Water the fern" });
  const question = { ...createTemplatePage("short-text"), purpose: "reflection", question: "Why choose this practice?" };
  template.pages.push(question);
  return { template, question, sourceId: "synthetic-sync-template" };
}

export function protocolSyncFixture() {
  const { template } = createTemplateDraft("protocol");
  template.title = "A quiet Protocol";
  template.items[0].action = "Read one page";
  const question = { ...createTemplatePage("short-text"), purpose: "reflection", question: "Why choose this practice?" };
  template.pages.push(question);
  return { template, question, sourceId: "synthetic-protocol-template" };
}

export async function sharedTaskDatabase({ rollback = false } = {}) {
  const db = await database();
  try {
    await db.exec(await readFile(new URL("../../supabase/migrations/20261129120000_imprint_setup.sql", import.meta.url), "utf8"));
    await db.exec(await readFile(new URL("../../supabase/migrations/20261203013238_shared_task_sync.sql", import.meta.url), "utf8"));
    await db.exec(await readFile(new URL("../../supabase/migrations/20261203063936_routine_task_sync.sql", import.meta.url), "utf8"));
    await db.exec(await readFile(new URL("../../supabase/migrations/20261203081256_routine_habit_sync.sql", import.meta.url), "utf8"));
    await db.exec(await readFile(new URL("../../supabase/migrations/20261203090814_routine_template_sync.sql", import.meta.url), "utf8"));
    await db.exec(await readFile(new URL("../../supabase/migrations/20261203092230_week_review_sync.sql", import.meta.url), "utf8"));
    await db.exec(await readFile(new URL("../../supabase/migrations/20261203093634_protocol_phase_sync.sql", import.meta.url), "utf8"));
    await db.exec(await readFile(new URL("../../supabase/migrations/20261203215243_protocol_template_sync.sql", import.meta.url), "utf8"));
    await db.exec(await readFile(new URL("../../supabase/migrations/20261204084416_week_protocol_sync.sql", import.meta.url), "utf8"));
    await db.exec(await readFile(new URL("../../supabase/migrations/20261204095032_protocol_history_import.sql", import.meta.url), "utf8"));
    if (rollback) await db.exec(await readFile(new URL("../../supabase/migrations/20261208044521_protocol_history_rollback.sql", import.meta.url), "utf8"));
    await db.exec(await readFile(new URL("../../supabase/migrations/20261208075745_week_goal_completion_sync.sql", import.meta.url), "utf8"));
    return db;
  } catch (error) {
    await db.close();
    throw error;
  }
}

export function exchangeWeekGoal(db, account, operation = null, owner = account, role = "authenticated") {
  return asAccount(db, account, async tx =>
    (await tx.query("select public.circle_week_goal_sync($1,$2) as result", [owner, operation])).rows[0].result, role);
}

export function exchangeSharedTask(db, account, operation = null, owner = account, role = "authenticated") {
  return asAccount(db, account, async tx =>
    (await tx.query("select public.circle_shared_task_sync($1,$2) as result", [owner, operation])).rows[0].result, role);
}
