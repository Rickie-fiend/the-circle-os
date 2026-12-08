create table circle_private.week_goal_completion_heads (
  owner_id uuid not null references auth.users(id) on delete cascade,
  goal_id text not null,
  revision integer not null check (revision > 0),
  record jsonb not null,
  primary key (owner_id, goal_id)
);
alter table circle_private.week_goal_completion_heads enable row level security;
revoke all on circle_private.week_goal_completion_heads from public, anon, authenticated, service_role;

-- Separate inventory keeps older shared-task clients compatible.
create function public.circle_week_goal_sync(owner uuid, operation jsonb default null)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  caller uuid := circle_private.writing_account();
  candidate jsonb := operation->'record';
  goal jsonb := candidate->'weekGoalCompletion';
  goal_key text := goal->>'id';
  op_id uuid;
  base integer;
  digest bytea;
  receipt circle_private.shared_task_receipts;
  current_head circle_private.week_goal_completion_heads;
begin
  if owner is distinct from caller then
    raise exception 'Invalid Week goal owner' using errcode = '42501';
  end if;
  if operation is null then
    return coalesce((select jsonb_agg(jsonb_build_object('record', h.record, 'revision', h.revision) order by h.goal_id)
      from circle_private.week_goal_completion_heads h where h.owner_id = caller), '[]'::jsonb);
  end if;
  if jsonb_typeof(operation) is distinct from 'object' or octet_length(operation::text) > 65536
    or operation - array['id','baseRevision','record'] <> '{}'::jsonb
    or not coalesce(pg_input_is_valid(operation->>'id', 'uuid'), false)
    or jsonb_typeof(operation->'baseRevision') is distinct from 'number'
    or coalesce(operation->>'baseRevision', '') !~ '^(0|[1-9][0-9]{0,8})$'
    or jsonb_typeof(candidate) is distinct from 'object' or candidate - 'weekGoalCompletion' <> '{}'::jsonb
    or jsonb_typeof(goal) is distinct from 'object' or coalesce(goal_key, '') !~ '^[a-zA-Z0-9_-]{1,80}$'
    or goal->>'scope' is distinct from 'week'
    or jsonb_typeof(goal->'text') is distinct from 'string' or length(btrim(goal->>'text')) not between 1 and 240
    or coalesce(goal->>'dateKey', '') !~ '^\d{4}-\d{2}-\d{2}$'
    or not pg_input_is_valid(goal->>'dateKey', 'date') or goal->>'removedAt' is not null
    or coalesce(goal->>'status', '') not in ('open','done')
    or (goal->>'status' = 'open' and goal->>'completedAt' is not null)
    or (goal->>'status' = 'done' and (coalesce(goal->>'completedAt', '') !~ '^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{3})?Z$'
      or not pg_input_is_valid(goal->>'completedAt', 'timestamp with time zone')))
  then
    raise exception 'Invalid Week goal completion' using errcode = '22023';
  end if;

  op_id := (operation->>'id')::uuid;
  base := (operation->>'baseRevision')::integer;
  perform pg_advisory_xact_lock(hashtextextended('shared-task-sync:' || caller::text, 0));
  digest := sha256(convert_to(operation::text, 'UTF8'));
  select * into receipt from circle_private.shared_task_receipts r where r.owner_id = caller and r.operation_id = op_id;
  if found then
    if receipt.request_hash <> digest then raise exception 'Week goal operation ID reused' using errcode = '22023'; end if;
    return jsonb_build_object('status', 'accepted', 'operationId', op_id, 'revision', receipt.revision);
  end if;
  select * into current_head from circle_private.week_goal_completion_heads h where h.owner_id = caller and h.goal_id = goal_key;
  if base <> coalesce(current_head.revision, 0) then
    return jsonb_build_object('status', 'conflict', 'head', case when current_head.revision is not null
      then jsonb_build_object('record', current_head.record, 'revision', current_head.revision) end);
  end if;
  insert into circle_private.week_goal_completion_heads values (caller, goal_key, base + 1, candidate)
    on conflict (owner_id, goal_id) do update set revision = excluded.revision, record = excluded.record;
  insert into circle_private.shared_task_receipts values (caller, op_id, digest, base + 1);
  return jsonb_build_object('status', 'accepted', 'operationId', op_id, 'revision', base + 1);
end $$;
revoke all on function public.circle_week_goal_sync(uuid, jsonb) from public, anon, authenticated, service_role;
grant execute on function public.circle_week_goal_sync(uuid, jsonb) to authenticated;
