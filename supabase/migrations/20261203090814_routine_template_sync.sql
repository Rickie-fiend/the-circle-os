create table circle_private.routine_template_adoptions (
  owner_id uuid not null references auth.users(id) on delete cascade,
  operation_id uuid not null,
  source_id text not null,
  record jsonb not null,
  primary key (owner_id, operation_id)
);
create index routine_template_adoptions_source on circle_private.routine_template_adoptions(owner_id, source_id);
alter table circle_private.routine_template_adoptions enable row level security;
revoke all on circle_private.routine_template_adoptions from public, anon, authenticated, service_role;

create function circle_private.routine_template_exchange(owner uuid, operation jsonb)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  caller uuid := circle_private.writing_account();
  candidate jsonb := operation->'record';
  snapshot jsonb := candidate->'group';
  op_id uuid;
  source text := snapshot->>'id';
  circle_day date;
  digest bytea;
  receipt circle_private.shared_task_receipts;
  winner jsonb;
  item jsonb;
  ref jsonb;
  definition jsonb;
  kind text;
  item_id text;
  ordinal integer := 0;
begin
  if owner is distinct from caller then
    raise exception 'Invalid Routine template owner' using errcode = '42501';
  end if;
  if operation is null then
    return coalesce((select jsonb_agg(jsonb_build_object('record', a.record, 'revision', 1) order by a.operation_id)
      from circle_private.routine_template_adoptions a where a.owner_id = caller), '[]'::jsonb);
  end if;

  op_id := (operation->>'id')::uuid;
  if op_id is null or snapshot->>'operationId' is distinct from op_id::text
     or operation->>'baseRevision' is distinct from '0' or octet_length(operation::text) > 2000000
     or coalesce(length(btrim(source)), 0) not between 1 and 200
     or coalesce(snapshot->>'version', '') !~ '^[1-9][0-9]*$'
     or coalesce(length(btrim(snapshot->>'title')), 0) = 0 or coalesce(snapshot->>'adoptedAt','') = ''
     or jsonb_typeof(snapshot->'items') is distinct from 'array'
     or jsonb_typeof(snapshot->'answers') is distinct from 'array'
     or jsonb_typeof(snapshot->'records') is distinct from 'array'
     or jsonb_typeof(candidate->'items') is distinct from 'array'
     or coalesce(snapshot#>>'{schedule,start}', '') !~ '^\d{4}-\d{2}-\d{2}$'
     or coalesce(snapshot#>>'{schedule,mode}', '') not in ('daily', 'ongoing') then
    raise exception 'Invalid Routine template adoption' using errcode = '22023';
  end if;
  circle_day := (snapshot#>>'{schedule,start}')::date;
  if jsonb_array_length(candidate->'items') = 0
     or jsonb_array_length(candidate->'items') <> jsonb_array_length(snapshot->'records')
     or jsonb_array_length(candidate->'items') <> jsonb_array_length(snapshot->'items')
     or (snapshot#>>'{schedule,mode}' = 'daily' and (
       snapshot#>>'{schedule,days}' is distinct from '21'
       or snapshot#>>'{schedule,end}' is distinct from (circle_day + 20)::text)) then
    raise exception 'Invalid Routine template items' using errcode = '22023';
  end if;

  perform pg_advisory_xact_lock(hashtextextended('shared-task-sync:' || caller::text, 0));
  digest := sha256(convert_to(operation::text, 'UTF8'));
  select * into receipt from circle_private.shared_task_receipts
    where owner_id = caller and operation_id = op_id;
  if found then
    if receipt.request_hash <> digest then
      raise exception 'Routine template operation ID reused' using errcode = '22023';
    end if;
    return jsonb_build_object('status', 'accepted', 'operationId', op_id, 'revision', receipt.revision);
  end if;

  select a.record into winner from circle_private.routine_template_adoptions a
    where a.owner_id = caller and a.source_id = source and exists (
      select 1 from jsonb_array_elements(a.record#>'{group,records}') as r(ref)
      left join circle_private.routine_habit_heads h
        on r.ref->>'kind' = 'habit' and h.owner_id = caller and h.record_key = 'habit:' || (r.ref->>'id')
      left join circle_private.shared_task_heads t
        on r.ref->>'kind' = 'task' and t.owner_id = caller and t.task_id = r.ref->>'id'
      cross join lateral (select coalesce(h.record->'habit', t.record->'task') as value) current_item
      where current_item.value->>'status' in ('active', 'open')
        and coalesce((current_item.value#>>'{schedule,end}')::date, circle_day) >= circle_day
        and (current_item.value#>>'{schedule,mode}' is distinct from 'once' or not exists (
          select 1 from circle_private.routine_habit_heads c where c.owner_id = caller
            and c.record#>>'{habitCheck,habitId}' = r.ref->>'id'
            and c.record#>>'{habitCheck,completed}' = 'true'
            and c.record#>>'{habitCheck,dateKey}' >= current_item.value#>>'{schedule,start}'
          union all
          select 1 from circle_private.shared_task_heads c where c.owner_id = caller
            and c.record#>>'{completion,taskId}' = r.ref->>'id'
            and c.record#>>'{completion,completed}' = 'true'
            and c.record#>>'{completion,dateKey}' >= current_item.value#>>'{schedule,start}'
        ))
    ) order by a.operation_id limit 1;
  if winner is not null then
    return jsonb_build_object('status', 'duplicate', 'head', jsonb_build_object('record', winner, 'revision', 1));
  end if;

  for item in select value from jsonb_array_elements(candidate->'items') loop
    ref := snapshot->'records'->ordinal;
    kind := ref->>'kind';
    definition := item->kind;
    item_id := 'routine-' || op_id::text || '-item-' || (ordinal + 1)::text;
    if coalesce(kind, '') not in ('habit', 'task') or item - kind <> '{}'::jsonb
       or definition->>'id' is distinct from item_id or ref->>'id' is distinct from item_id
       or snapshot->'items'->ordinal->>'kind' is distinct from kind
       or definition->'schedule' is distinct from snapshot->'schedule'
       or definition->>'status' is distinct from (case kind when 'habit' then 'active' else 'open' end)
       or definition ?| array['templateAdoptionId', 'sharedTaskRevision', 'sharedHabitRevision', 'setupRunId']
       or coalesce(length(btrim(definition->>'text')), 0) = 0 then
      raise exception 'Invalid Routine template definition' using errcode = '22023';
    end if;
    if kind = 'habit' then
      insert into circle_private.routine_habit_heads values (caller, 'habit:' || item_id, 1, item);
    else
      insert into circle_private.shared_task_heads values (caller, item_id, null, 1, item);
    end if;
    ordinal := ordinal + 1;
  end loop;
  insert into circle_private.routine_template_adoptions values (caller, op_id, source, candidate);
  insert into circle_private.shared_task_receipts values (caller, op_id, digest, 1);
  return jsonb_build_object('status', 'accepted', 'operationId', op_id, 'revision', 1);
end;
$$;

revoke all on function circle_private.routine_template_exchange(uuid, jsonb) from public, anon, authenticated, service_role;
grant execute on function circle_private.routine_template_exchange(uuid, jsonb) to authenticated;

create or replace function public.circle_shared_task_sync(owner uuid, operation jsonb default null)
returns jsonb language sql security invoker set search_path = '' as $$
  select case
    when operation is null then circle_private.shared_task_exchange(owner, null)
      || circle_private.routine_habit_exchange(owner, null) || circle_private.routine_template_exchange(owner, null)
    when (operation->'record') ? 'group' then circle_private.routine_template_exchange(owner, operation)
    when (operation->'record') ?| array['habit', 'habitCheck'] then circle_private.routine_habit_exchange(owner, operation)
    else circle_private.shared_task_exchange(owner, operation)
  end;
$$;
