alter table circle_private.shared_task_heads alter column step_id drop not null;

create or replace function circle_private.shared_task_exchange(owner uuid, operation jsonb)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  caller uuid := circle_private.writing_account();
  candidate jsonb := operation->'record';
  task jsonb := candidate->'task';
  step jsonb := candidate->'step';
  goal jsonb := candidate->'goal';
  completion jsonb := candidate->'completion';
  linked boolean := candidate ?| array['step', 'goal'];
  task_key text := coalesce(task->>'id', completion->>'taskId');
  step_key text := step->>'id';
  record_key text := task_key;
  mode text := coalesce(task#>>'{schedule,mode}', 'once');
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
    or task_key like 'routine-day:%'
  then
    raise exception 'Invalid shared task operation' using errcode = '22023';
  end if;

  if candidate ? 'completion' then
    if candidate ?| array['task', 'step', 'goal']
      or jsonb_typeof(completion) is distinct from 'object'
      or coalesce(completion->>'dateKey', '') !~ '^\d{4}-\d{2}-\d{2}$'
      or completion->>'id' is distinct from (completion->>'dateKey') || ':' || task_key
      or jsonb_typeof(completion->'completed') is distinct from 'boolean'
      or coalesce(length(btrim(completion->>'text')), 0) not between 1 and 240
      or coalesce(completion->>'updatedAt', '') = ''
      or completion ? 'sharedTaskRevision'
      or (completion->>'completed' = 'true' and coalesce(completion->>'completedAt', '') = '')
      or (completion->>'completed' = 'false' and completion->>'completedAt' is not null)
    then
      raise exception 'Invalid Routine completion' using errcode = '22023';
    end if;
    record_key := 'routine-day:' || (completion->>'id');
  elsif jsonb_typeof(task) is distinct from 'object'
    or coalesce(length(btrim(task->>'text')), 0) not between 1 and 240
    or task ?| array['sharedTaskDraft', 'sharedTaskRevision', 'templateAdoptionId']
    or mode not in ('once', 'daily', 'ongoing')
    or (task ? 'schedule' and coalesce(task#>>'{schedule,start}', '') !~ '^\d{4}-\d{2}-\d{2}$')
    or (mode = 'daily' and coalesce(task#>>'{schedule,end}', '') !~ '^\d{4}-\d{2}-\d{2}$')
    or coalesce(task->>'status', '') not in ('open', 'completed', 'archived')
    or (task->>'status' = 'completed' and (mode <> 'once' or coalesce(task->>'completedAt', '') = ''
      or coalesce(task#>>'{completionSnapshot,dateKey}', '') !~ '^\d{4}-\d{2}-\d{2}$'
      or jsonb_typeof(task#>'{completionSnapshot,text}') is distinct from 'string'))
    or (linked and (
      mode <> 'once'
      or coalesce(length(step_key), 0) not between 1 and 128
      or coalesce(length(goal->>'id'), 0) not between 1 and 128
      or coalesce(length(btrim(goal->>'text')), 0) not between 1 and 240
      or step->>'taskId' is distinct from task_key or step->>'goalId' is distinct from goal->>'id'
      or goal->>'scope' is distinct from 'week'
      or coalesce(step->>'dateKey', '') !~ '^\d{4}-\d{2}-\d{2}$'
      or coalesce(goal->>'dateKey', '') !~ '^\d{4}-\d{2}-\d{2}$'))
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

  if completion is not null and not exists (
    select 1 from circle_private.shared_task_heads h
    where h.owner_id = caller and h.task_id = task_key and h.step_id is null and h.record ? 'task'
  ) then
    raise exception 'Missing Routine task' using errcode = '22023';
  end if;

  select * into current_head from circle_private.shared_task_heads
    where owner_id = caller and task_id = record_key;
  if coalesce(current_head.revision, 0) <> base then
    return jsonb_build_object('status', 'conflict', 'head',
      case when current_head.revision is not null then jsonb_build_object('record', current_head.record, 'revision', current_head.revision) end);
  end if;
  if current_head.revision is not null and
    (current_head.step_id is distinct from step_key or current_head.record#>>'{goal,id}' is distinct from goal->>'id') then
    raise exception 'Shared task link changed' using errcode = '22023';
  end if;

  next_revision := base + 1;
  insert into circle_private.shared_task_heads values (caller, record_key, step_key, next_revision, candidate)
    on conflict (owner_id, task_id) do update set revision = excluded.revision, record = excluded.record;
  insert into circle_private.shared_task_receipts values (caller, op_id, digest, next_revision);
  return jsonb_build_object('status', 'accepted', 'operationId', op_id, 'revision', next_revision);
end;
$$;
