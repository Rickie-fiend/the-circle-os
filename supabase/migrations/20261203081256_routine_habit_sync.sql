create table circle_private.routine_habit_heads (
  owner_id uuid not null references auth.users(id) on delete cascade,
  record_key text not null,
  revision integer not null check (revision > 0),
  record jsonb not null,
  primary key (owner_id, record_key)
);

alter table circle_private.routine_habit_heads enable row level security;
revoke all on circle_private.routine_habit_heads from public, anon, authenticated, service_role;

create function circle_private.routine_habit_exchange(owner uuid, operation jsonb)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  caller uuid := circle_private.writing_account();
  candidate jsonb := operation->'record';
  habit jsonb := candidate->'habit';
  tick jsonb := candidate->'habitCheck';
  habit_id text := coalesce(habit->>'id', tick->>'habitId');
  habit_key text := 'habit:' || habit_id;
  target_key text := habit_key;
  setup_id constant text := 'imprint-setup-habit-v1';
  mode text := coalesce(habit#>>'{schedule,mode}', 'ongoing');
  op_id uuid;
  base integer;
  digest bytea;
  head circle_private.routine_habit_heads;
  receipt circle_private.shared_task_receipts;
begin
  if owner is distinct from caller then
    raise exception 'Invalid Routine habit owner' using errcode = '42501';
  end if;
  if operation is null then
    return coalesce((select jsonb_agg(jsonb_build_object('record', h.record, 'revision', h.revision) order by h.record_key)
      from circle_private.routine_habit_heads h where h.owner_id = caller), '[]'::jsonb);
  end if;

  op_id := (operation->>'id')::uuid;
  base := (operation->>'baseRevision')::integer;
  if op_id is null or base is null or base < 0 or octet_length(operation::text) > 65536
     or coalesce(habit_id, '') !~ '^[a-zA-Z0-9_-]{1,128}$' then
    raise exception 'Invalid Routine habit operation' using errcode = '22023';
  end if;

  if candidate ? 'habitCheck' then
    if candidate - 'habitCheck' <> '{}'::jsonb or jsonb_typeof(tick) is distinct from 'object'
       or coalesce(tick->>'dateKey', '') !~ '^\d{4}-\d{2}-\d{2}$'
       or tick->>'id' is distinct from (tick->>'dateKey') || ':' || habit_id
       or jsonb_typeof(tick->'completed') is distinct from 'boolean'
       or coalesce(tick->>'updatedAt', '') = '' or tick ? 'sharedHabitRevision'
       or (tick->>'completed' = 'true' and (coalesce(tick->>'completedAt', '') = ''
           or coalesce(length(btrim(tick#>>'{snapshot,action}')), 0) not between 1 and 240))
       or (tick->>'completed' = 'false' and tick->>'completedAt' is not null)
       or (tick ? 'snapshot' and (jsonb_typeof(tick#>'{snapshot,text}') is distinct from 'string'
           or jsonb_typeof(tick#>'{snapshot,cue}') is distinct from 'string'
           or jsonb_typeof(tick#>'{snapshot,identity}') is distinct from 'string')) then
      raise exception 'Invalid Routine habit check' using errcode = '22023';
    end if;
    perform (tick->>'dateKey')::date;
    target_key := 'check:' || (tick->>'id');
  elsif candidate - 'habit' <> '{}'::jsonb or jsonb_typeof(habit) is distinct from 'object'
     or habit_id = setup_id or habit ?| array['sharedHabitRevision', 'sharedHabitDraft', 'templateAdoptionId', 'setupRunId']
     or coalesce(habit->>'status', '') not in ('active', 'archived')
     or coalesce(length(btrim(habit->>'action')), -1) not between (case when habit->>'status' = 'active' then 1 else 0 end) and 240
     or jsonb_typeof(habit->'text') is distinct from 'string'
     or coalesce(length(habit->>'cue'), 241) > 240 or coalesce(length(habit->>'identity'), 241) > 240
     or mode not in ('once', 'daily', 'ongoing')
     or (habit ? 'schedule' and coalesce(habit#>>'{schedule,start}', '') !~ '^\d{4}-\d{2}-\d{2}$')
     or (mode = 'daily' and (coalesce(habit#>>'{schedule,end}', '') !~ '^\d{4}-\d{2}-\d{2}$'
         or habit#>>'{schedule,end}' < habit#>>'{schedule,start}')) then
    raise exception 'Invalid Routine habit definition' using errcode = '22023';
  end if;

  perform pg_advisory_xact_lock(hashtextextended('shared-task-sync:' || caller::text, 0));
  digest := sha256(convert_to(operation::text, 'UTF8'));
  select * into receipt from circle_private.shared_task_receipts
    where owner_id = caller and operation_id = op_id;
  if found then
    if receipt.request_hash <> digest then
      raise exception 'Routine operation ID reused' using errcode = '22023';
    end if;
    return jsonb_build_object('status', 'accepted', 'operationId', op_id, 'revision', receipt.revision);
  end if;

  if tick is not null and not (
    exists (select 1 from circle_private.routine_habit_heads h where h.owner_id = caller and h.record_key = habit_key)
    or (habit_id = setup_id and exists (select 1 from circle_private.imprint_setup s
      where s.owner_id = caller and s.completed and jsonb_typeof(s.habit) = 'object'))
  ) then
    raise exception 'Missing Routine habit definition' using errcode = '22023';
  end if;

  select * into head from circle_private.routine_habit_heads h
    where h.owner_id = caller and h.record_key = target_key;
  if coalesce(head.revision, 0) <> base then
    return jsonb_build_object('status', 'conflict', 'head',
      case when head.revision is not null then jsonb_build_object('record', head.record, 'revision', head.revision) end);
  end if;
  if head.record#>>'{habit,status}' = 'archived' and habit->>'status' = 'active' then
    raise exception 'Routine habit is archived' using errcode = '22023';
  end if;

  insert into circle_private.routine_habit_heads values (caller, target_key, base + 1, candidate)
    on conflict on constraint routine_habit_heads_pkey do update set revision = excluded.revision, record = excluded.record;
  insert into circle_private.shared_task_receipts values (caller, op_id, digest, base + 1);
  return jsonb_build_object('status', 'accepted', 'operationId', op_id, 'revision', base + 1);
end;
$$;

revoke all on function circle_private.routine_habit_exchange(uuid, jsonb) from public, anon, authenticated, service_role;
grant execute on function circle_private.routine_habit_exchange(uuid, jsonb) to authenticated;

create or replace function public.circle_shared_task_sync(owner uuid, operation jsonb default null)
returns jsonb language sql security invoker set search_path = '' as $$
  select case
    when operation is null then circle_private.shared_task_exchange(owner, null) || circle_private.routine_habit_exchange(owner, null)
    when (operation->'record') ?| array['habit', 'habitCheck'] then circle_private.routine_habit_exchange(owner, operation)
    else circle_private.shared_task_exchange(owner, operation)
  end;
$$;
