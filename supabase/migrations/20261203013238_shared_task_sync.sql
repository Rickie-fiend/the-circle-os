create table circle_private.shared_task_heads (
  owner_id uuid not null references auth.users(id) on delete cascade,
  task_id text not null,
  step_id text not null,
  revision integer not null check (revision > 0),
  record jsonb not null,
  primary key (owner_id, task_id),
  unique (owner_id, step_id)
);

create table circle_private.shared_task_receipts (
  owner_id uuid not null references auth.users(id) on delete cascade,
  operation_id uuid not null,
  request_hash bytea not null,
  revision integer not null,
  primary key (owner_id, operation_id)
);

alter table circle_private.shared_task_heads enable row level security;
alter table circle_private.shared_task_receipts enable row level security;
revoke all on circle_private.shared_task_heads, circle_private.shared_task_receipts
  from public, anon, authenticated, service_role;

create function circle_private.shared_task_exchange(owner uuid, operation jsonb)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  caller uuid := circle_private.writing_account();
  candidate jsonb := operation->'record';
  task jsonb := candidate->'task';
  step jsonb := candidate->'step';
  goal jsonb := candidate->'goal';
  task_key text := task->>'id';
  step_key text := step->>'id';
  op_id uuid;
  base integer;
  next_revision integer;
  digest bytea;
  current_head circle_private.shared_task_heads;
  receipt circle_private.shared_task_receipts;
begin
  if owner is distinct from caller then
    raise exception 'Invalid shared task owner' using errcode = '42501';
  end if;
  if operation is null then
    return coalesce((select jsonb_agg(jsonb_build_object('record', h.record, 'revision', h.revision) order by h.task_id)
      from circle_private.shared_task_heads h where h.owner_id = caller), '[]'::jsonb);
  end if;

  op_id := (operation->>'id')::uuid;
  base := (operation->>'baseRevision')::integer;
  if op_id is null or base is null or base < 0 or octet_length(operation::text) > 65536
    or coalesce(length(task_key), 0) not between 1 and 128
    or coalesce(length(step_key), 0) not between 1 and 128
    or coalesce(length(goal->>'id'), 0) not between 1 and 128
    or coalesce(length(btrim(task->>'text')), 0) not between 1 and 240
    or coalesce(length(btrim(goal->>'text')), 0) not between 1 and 240
    or task ?| array['sharedTaskDraft', 'sharedTaskRevision']
    or coalesce(task#>>'{schedule,mode}', 'once') <> 'once'
    or coalesce(task->>'status', '') not in ('open', 'completed', 'archived')
    or step->>'taskId' is distinct from task_key or step->>'goalId' is distinct from goal->>'id'
    or goal->>'scope' is distinct from 'week'
    or coalesce(step->>'dateKey', '') !~ '^\d{4}-\d{2}-\d{2}$'
    or coalesce(goal->>'dateKey', '') !~ '^\d{4}-\d{2}-\d{2}$'
    or (task->>'status' = 'completed' and (coalesce(task->>'completedAt', '') = ''
      or coalesce(task#>>'{completionSnapshot,dateKey}', '') !~ '^\d{4}-\d{2}-\d{2}$'
      or jsonb_typeof(task#>'{completionSnapshot,text}') is distinct from 'string'))
  then
    raise exception 'Invalid shared task operation' using errcode = '22023';
  end if;

  perform pg_advisory_xact_lock(hashtextextended('shared-task-sync:' || caller::text, 0));
  digest := sha256(convert_to(operation::text, 'UTF8'));
  select * into receipt from circle_private.shared_task_receipts
    where owner_id = caller and operation_id = op_id;
  if found then
    if receipt.request_hash <> digest then
      raise exception 'Shared task operation ID reused' using errcode = '22023';
    end if;
    return jsonb_build_object('status', 'accepted', 'operationId', op_id, 'revision', receipt.revision);
  end if;

  select * into current_head from circle_private.shared_task_heads
    where owner_id = caller and task_id = task_key;
  if coalesce(current_head.revision, 0) <> base then
    return jsonb_build_object('status', 'conflict', 'head',
      case when current_head.revision is not null then jsonb_build_object('record', current_head.record, 'revision', current_head.revision) end);
  end if;
  if current_head.revision is not null and
    (current_head.step_id <> step_key or current_head.record#>>'{goal,id}' <> goal->>'id') then
    raise exception 'Shared task link changed' using errcode = '22023';
  end if;

  next_revision := base + 1;
  insert into circle_private.shared_task_heads values (caller, task_key, step_key, next_revision, candidate)
    on conflict (owner_id, task_id) do update set revision = excluded.revision, record = excluded.record;
  insert into circle_private.shared_task_receipts values (caller, op_id, digest, next_revision);
  return jsonb_build_object('status', 'accepted', 'operationId', op_id, 'revision', next_revision);
end;
$$;

create function public.circle_shared_task_sync(owner uuid, operation jsonb default null)
returns jsonb language sql security invoker set search_path = '' as $$
  select circle_private.shared_task_exchange(owner, operation);
$$;

revoke all on function circle_private.shared_task_exchange(uuid, jsonb),
  public.circle_shared_task_sync(uuid, jsonb) from public, anon, authenticated, service_role;
grant usage on schema circle_private to authenticated;
grant execute on function circle_private.shared_task_exchange(uuid, jsonb),
  public.circle_shared_task_sync(uuid, jsonb) to authenticated;
