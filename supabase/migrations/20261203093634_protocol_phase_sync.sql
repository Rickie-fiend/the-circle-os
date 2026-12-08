create table circle_private.protocol_phase_heads (
  owner_id uuid not null references auth.users(id) on delete cascade,
  phase_id text not null,
  revision integer not null check (revision > 0),
  record jsonb not null,
  started_order bigint generated always as identity,
  primary key (owner_id, phase_id)
);

create unique index protocol_phase_one_active on circle_private.protocol_phase_heads (owner_id)
  where record#>>'{protocolPhase,run,status}' = 'active';
alter table circle_private.protocol_phase_heads enable row level security;
revoke all on circle_private.protocol_phase_heads from public, anon, authenticated, service_role;

create function circle_private.protocol_phase_exchange(owner uuid, operation jsonb)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  caller uuid := circle_private.writing_account();
  candidate jsonb := operation->'record';
  phase jsonb := candidate->'protocolPhase';
  phase_run jsonb := phase->'run';
  id text := phase->>'id';
  status text := phase_run->>'status';
  start_day date;
  last_day date;
  op_id uuid;
  base integer;
  digest bytea;
  receipt circle_private.shared_task_receipts;
  head circle_private.protocol_phase_heads;
  previous jsonb;
begin
  if owner is distinct from caller then
    raise exception 'Invalid Protocol owner' using errcode = '42501';
  end if;
  if operation is null then
    return coalesce((select jsonb_agg(jsonb_build_object('record', h.record, 'revision', h.revision) order by h.phase_id)
      from circle_private.protocol_phase_heads h where h.owner_id = caller), '[]'::jsonb);
  end if;

  op_id := (operation->>'id')::uuid;
  base := (operation->>'baseRevision')::integer;
  if op_id is null or base is null or base < 0 or octet_length(operation::text) > 2000000
     or candidate - 'protocolPhase' <> '{}'::jsonb or not (phase ? 'previousPhaseId')
     or coalesce(id, '') !~ '^[a-zA-Z0-9_-]{1,128}$' or phase_run->>'id' is distinct from id
     or jsonb_typeof(phase_run) is distinct from 'object' or phase_run ?| array['sourceTemplate','sharedProtocolRevision']
     or coalesce(status, '') not in ('active','ended','completed')
     or (base = 0 and status <> 'active')
     or coalesce(phase_run->>'days', '') not in ('1','3','7','14','21')
     or coalesce(phase_run->>'startDateKey', '') !~ '^\d{4}-\d{2}-\d{2}$'
     or coalesce(phase_run->>'startedAt','') = ''
     or (status <> 'active' and coalesce(phase_run->>'endedAt','') = '')
     or (status = 'active' and phase_run->>'archivedAt' is not null)
     or jsonb_typeof(phase_run->'items') is distinct from 'object'
     or jsonb_typeof(phase->'termVersions') is distinct from 'object' or phase->'termVersions' = '{}'::jsonb
     or jsonb_typeof(phase->'completions') is distinct from 'object'
     or jsonb_typeof(phase->'seals') is distinct from 'object' then
    raise exception 'Invalid Protocol phase' using errcode = '22023';
  end if;
  start_day := (phase_run->>'startDateKey')::date;
  last_day := start_day + (phase_run->>'days')::integer - 1;
  if not exists (select 1 from jsonb_each(phase->'termVersions') t where t.value->>'effectiveDateKey' = start_day::text)
     or exists (select 1 from jsonb_each(phase->'termVersions') t where t.value->>'runId' is distinct from id
       or t.value->>'id' is distinct from t.key or jsonb_typeof(t.value->'terms') is distinct from 'array'
       or coalesce(t.value->>'effectiveDateKey','') !~ '^\d{4}-\d{2}-\d{2}$'
       or (t.value->>'effectiveDateKey')::date < start_day)
     or exists (select 1 from jsonb_each(phase->'completions') c where c.value->>'runId' is distinct from id
       or c.value->>'id' is distinct from c.key or jsonb_typeof(c.value->'completed') is distinct from 'boolean'
       or coalesce(c.value->>'dateKey','') !~ '^\d{4}-\d{2}-\d{2}$'
       or (c.value->>'dateKey')::date not between start_day and last_day)
     or exists (select 1 from jsonb_each(phase->'seals') s where s.value->>'runId' is distinct from id
       or s.value->>'id' is distinct from s.key or jsonb_typeof(s.value->'sealed') is distinct from 'boolean'
       or jsonb_typeof(s.value->'terms') is distinct from 'array'
       or coalesce(s.value->>'dateKey','') !~ '^\d{4}-\d{2}-\d{2}$'
       or (s.value->>'dateKey')::date not between start_day and last_day)
     or (status = 'completed' and not exists (select 1 from jsonb_each(phase->'seals') s
       where s.value->>'dateKey' = last_day::text and s.value->>'sealed' = 'true')) then
    raise exception 'Invalid Protocol records' using errcode = '22023';
  end if;

  perform pg_advisory_xact_lock(hashtextextended('shared-task-sync:' || caller::text, 0));
  digest := sha256(convert_to(operation::text, 'UTF8'));
  select * into receipt from circle_private.shared_task_receipts where owner_id = caller and operation_id = op_id;
  if found then
    if receipt.request_hash <> digest then raise exception 'Protocol operation ID reused' using errcode = '22023'; end if;
    return jsonb_build_object('status', 'accepted', 'operationId', op_id, 'revision', receipt.revision);
  end if;

  select * into head from circle_private.protocol_phase_heads h where h.owner_id = caller and h.phase_id = id;
  if coalesce(head.revision, 0) <> base then
    return jsonb_build_object('status', 'conflict', 'head', case when head.revision is not null then
      jsonb_build_object('record', head.record, 'revision', head.revision) end);
  end if;
  if base = 0 then
    select * into head from circle_private.protocol_phase_heads h
      where h.owner_id = caller order by h.started_order desc limit 1;
    if found and (head.record#>>'{protocolPhase,run,status}' = 'active' or head.phase_id is distinct from phase->>'previousPhaseId') then
      return jsonb_build_object('status', 'duplicate', 'head', jsonb_build_object('record', head.record, 'revision', head.revision));
    end if;
    if not found and phase->>'previousPhaseId' is not null then
      raise exception 'Missing preceding Protocol phase' using errcode = '22023';
    end if;
  else
    previous := head.record->'protocolPhase';
    if previous->'previousPhaseId' is distinct from phase->'previousPhaseId'
       or previous#>'{run,startDateKey}' is distinct from phase_run->'startDateKey'
       or previous#>'{run,startedAt}' is distinct from phase_run->'startedAt'
       or previous#>'{run,days}' is distinct from phase_run->'days'
       or not ((phase->'termVersions') @> (previous->'termVersions'))
       or (previous#>>'{run,status}' <> 'active' and (
         (phase - 'run') is distinct from (previous - 'run')
         or (phase_run - array['archivedAt','updatedAt']) is distinct from ((previous->'run') - array['archivedAt','updatedAt'])
         or (previous#>>'{run,archivedAt}' is not null and phase_run->>'archivedAt' is distinct from previous#>>'{run,archivedAt}')
       )) then
      raise exception 'Protocol history is read only' using errcode = '22023';
    end if;
  end if;

  insert into circle_private.protocol_phase_heads (owner_id, phase_id, revision, record) values (caller, id, base + 1, candidate)
    on conflict (owner_id, phase_id) do update set revision = excluded.revision, record = excluded.record;
  insert into circle_private.shared_task_receipts values (caller, op_id, digest, base + 1);
  return jsonb_build_object('status', 'accepted', 'operationId', op_id, 'revision', base + 1);
end;
$$;

revoke all on function circle_private.protocol_phase_exchange(uuid, jsonb) from public, anon, authenticated, service_role;
grant execute on function circle_private.protocol_phase_exchange(uuid, jsonb) to authenticated;

create or replace function public.circle_shared_task_sync(owner uuid, operation jsonb default null)
returns jsonb language sql security invoker set search_path = '' as $$
  select case
    when operation is null then circle_private.shared_task_exchange(owner, null)
      || circle_private.routine_habit_exchange(owner, null) || circle_private.routine_template_exchange(owner, null)
      || circle_private.week_review_exchange(owner, null) || circle_private.protocol_phase_exchange(owner, null)
    when (operation->'record') ? 'protocolPhase' then circle_private.protocol_phase_exchange(owner, operation)
    when (operation->'record') ? 'weekReview' then circle_private.week_review_exchange(owner, operation)
    when (operation->'record') ? 'group' then circle_private.routine_template_exchange(owner, operation)
    when (operation->'record') ?| array['habit', 'habitCheck'] then circle_private.routine_habit_exchange(owner, operation)
    else circle_private.shared_task_exchange(owner, operation)
  end;
$$;
