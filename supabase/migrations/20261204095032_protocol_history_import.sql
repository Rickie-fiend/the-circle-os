-- Imported history never enters the phase-start sequence.
create table circle_private.protocol_history_heads (
  owner_id uuid not null references auth.users(id) on delete cascade,
  phase_id text not null,
  revision integer not null check (revision in (1, 2)),
  record jsonb not null,
  primary key (owner_id, phase_id)
);
alter table circle_private.protocol_history_heads enable row level security;
revoke all on circle_private.protocol_history_heads from public, anon, authenticated, service_role;

create function circle_private.guard_protocol_history_id()
returns trigger language plpgsql set search_path = '' as $$
begin
  if exists (select 1 from circle_private.protocol_history_heads h
      where h.owner_id = new.owner_id and h.phase_id = new.phase_id) then
    raise exception 'Protocol phase ID already belongs to imported history' using errcode = '23505';
  end if;
  return new;
end;
$$;
revoke all on function circle_private.guard_protocol_history_id() from public, anon, authenticated, service_role;
create trigger protocol_phase_imported_id_guard before insert or update of owner_id, phase_id
on circle_private.protocol_phase_heads for each row execute function circle_private.guard_protocol_history_id();

create function circle_private.protocol_history_exchange(owner uuid, operation jsonb)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  caller uuid := circle_private.writing_account();
  candidate jsonb := operation->'record';
  history jsonb := candidate->'protocolHistory';
  phase_run jsonb := history->'run';
  id text := history->>'id';
  op_id uuid;
  base integer;
  digest bytea;
  receipt circle_private.shared_task_receipts;
  head circle_private.protocol_history_heads;
  active_head circle_private.protocol_phase_heads;
  collection text;
begin
  if owner is distinct from caller then
    raise exception 'Invalid Protocol history owner' using errcode = '42501';
  end if;
  if operation is null then
    return coalesce((select jsonb_agg(jsonb_build_object('record', h.record, 'revision', h.revision) order by h.phase_id)
      from circle_private.protocol_history_heads h where h.owner_id = caller), '[]'::jsonb);
  end if;

  if jsonb_typeof(operation) is distinct from 'object' or octet_length(operation::text) > 2000000
     or operation - array['id','baseRevision','record'] <> '{}'::jsonb
     or coalesce(operation->>'id','') !~ '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
     or jsonb_typeof(operation->'baseRevision') is distinct from 'number'
     or coalesce(operation->>'baseRevision','') !~ '^[012]$'
     or jsonb_typeof(candidate) is distinct from 'object' or candidate - 'protocolHistory' <> '{}'::jsonb
     or jsonb_typeof(history) is distinct from 'object'
     or history - array['id','run','termVersions','completions','seals','corrections'] <> '{}'::jsonb
     or jsonb_typeof(history->'id') is distinct from 'string' or coalesce(id,'') !~ '^[a-zA-Z0-9_-]{1,128}$'
     or jsonb_typeof(phase_run) is distinct from 'object' or phase_run->'id' is distinct from history->'id'
     or phase_run ?| array['sharedProtocolRevision','sharedProtocolHistory']
     or coalesce(phase_run->>'status','') not in ('ended','completed')
     or (phase_run->>'name' is not null and jsonb_typeof(phase_run->'name') is distinct from 'string')
     or (phase_run->>'days' is not null and case
       when jsonb_typeof(phase_run->'days') = 'number' and phase_run->>'days' ~ '^\d{1,3}$'
         then (phase_run->>'days')::integer not between 1 and 366
       else true end)
     or (phase_run->>'startDateKey' is not null and (
       phase_run->>'startDateKey' !~ '^\d{4}-\d{2}-\d{2}$' or not pg_input_is_valid(phase_run->>'startDateKey','date')))
     or (phase_run->>'archivedAt' is not null and (
       phase_run->>'archivedAt' !~ '^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{3})?Z$'
       or not pg_input_is_valid(phase_run->>'archivedAt','timestamp with time zone')))
     or (phase_run->>'items' is not null and jsonb_typeof(phase_run->'items') is distinct from 'object') then
    raise exception 'Invalid Protocol history import' using errcode = '22023';
  end if;

  if exists (select 1 from jsonb_each(coalesce(nullif(phase_run->'items','null'::jsonb),'{}'::jsonb)) i
    where jsonb_typeof(i.value) is distinct from 'object' or i.value->'id' is distinct from to_jsonb(i.key)
       or jsonb_typeof(i.value->'text') is distinct from 'string'
       or coalesce(i.value->>'kind','') not in ('non-negotiable','negotiable')) then
    raise exception 'Invalid Protocol history item' using errcode = '22023';
  end if;
  foreach collection in array array['termVersions','completions','seals','corrections'] loop
    if jsonb_typeof(history->collection) is distinct from 'object' then
      raise exception 'Invalid Protocol history evidence' using errcode = '22023';
    end if;
    if exists (select 1 from jsonb_each(history->collection) e
      where jsonb_typeof(e.value) is distinct from 'object'
        or e.value->'id' is distinct from to_jsonb(e.key) or e.value->'runId' is distinct from history->'id'
        or (e.value->>'terms' is not null and jsonb_typeof(e.value->'terms') is distinct from 'array')
        or (e.value->>'dateKey' is not null and (e.value->>'dateKey' !~ '^\d{4}-\d{2}-\d{2}$'
          or not pg_input_is_valid(e.value->>'dateKey','date')))
        or (e.value->>'effectiveDateKey' is not null and (e.value->>'effectiveDateKey' !~ '^\d{4}-\d{2}-\d{2}$'
          or not pg_input_is_valid(e.value->>'effectiveDateKey','date')))
        or (collection = 'completions' and (
          (e.value->>'completed' is not null and jsonb_typeof(e.value->'completed') is distinct from 'boolean')
          or (e.value->>'text' is not null and jsonb_typeof(e.value->'text') is distinct from 'string')
          or (e.value->>'kind' is not null and e.value->>'kind' not in ('non-negotiable','negotiable'))))
        or (collection = 'seals' and (e.value->>'sealed' is not null
          and jsonb_typeof(e.value->'sealed') is distinct from 'boolean'))) then
      raise exception 'Invalid Protocol history evidence' using errcode = '22023';
    end if;
    if exists (select 1 from jsonb_each(history->collection) e
      cross join lateral jsonb_array_elements(coalesce(nullif(e.value->'terms','null'::jsonb),'[]'::jsonb)) t
      where jsonb_typeof(t.value) is distinct from 'object'
        or jsonb_typeof(t.value->'id') is distinct from 'string' or coalesce(t.value->>'id','') = ''
        or jsonb_typeof(t.value->'text') is distinct from 'string'
        or coalesce(t.value->>'kind','') not in ('non-negotiable','negotiable')) then
      raise exception 'Invalid Protocol history snapshot term' using errcode = '22023';
    end if;
  end loop;

  op_id := (operation->>'id')::uuid;
  base := (operation->>'baseRevision')::integer;
  perform pg_advisory_xact_lock(hashtextextended('shared-task-sync:' || caller::text, 0));
  digest := sha256(convert_to(operation::text, 'UTF8'));
  select * into receipt from circle_private.shared_task_receipts where owner_id = caller and operation_id = op_id;
  if found then
    if receipt.request_hash <> digest then raise exception 'Protocol history operation ID reused' using errcode = '22023'; end if;
    return jsonb_build_object('status', 'accepted', 'operationId', op_id, 'revision', receipt.revision);
  end if;

  select * into active_head from circle_private.protocol_phase_heads h where h.owner_id = caller and h.phase_id = id;
  if found then
    return jsonb_build_object('status', case when base = 0 and history =
      ((active_head.record->'protocolPhase') - 'previousPhaseId') || jsonb_build_object('corrections', '{}'::jsonb)
      then 'history-exists' else 'conflict' end,
      'head', jsonb_build_object('record', active_head.record, 'revision', active_head.revision));
  end if;

  select * into head from circle_private.protocol_history_heads h where h.owner_id = caller and h.phase_id = id;
  if head.revision is not null and candidate = head.record then
    return jsonb_build_object('status', 'history-exists',
      'head', jsonb_build_object('record', head.record, 'revision', head.revision));
  end if;
  if base <> coalesce(head.revision, 0) then
    return jsonb_build_object('status', 'conflict', 'head', case when head.revision is not null then
      jsonb_build_object('record', head.record, 'revision', head.revision) end);
  end if;
  if base > 0 and (head.record#>>'{protocolHistory,run,archivedAt}' is not null
    or phase_run->>'archivedAt' is null or phase_run->>'updatedAt' is distinct from phase_run->>'archivedAt'
    or (history - 'run') is distinct from ((head.record->'protocolHistory') - 'run')
    or (phase_run - array['archivedAt','updatedAt']) is distinct from
       ((head.record#>'{protocolHistory,run}') - array['archivedAt','updatedAt'])) then
    raise exception 'Imported Protocol history is read only' using errcode = '22023';
  end if;

  insert into circle_private.protocol_history_heads (owner_id, phase_id, revision, record)
    values (caller, id, base + 1, candidate)
    on conflict (owner_id, phase_id) do update set revision = excluded.revision, record = excluded.record;
  insert into circle_private.shared_task_receipts values (caller, op_id, digest, base + 1);
  return jsonb_build_object('status', 'accepted', 'operationId', op_id, 'revision', base + 1);
end;
$$;

revoke all on function circle_private.protocol_history_exchange(uuid, jsonb) from public, anon, authenticated, service_role;
grant execute on function circle_private.protocol_history_exchange(uuid, jsonb) to authenticated;

create or replace function public.circle_shared_task_sync(owner uuid, operation jsonb default null)
returns jsonb language sql security invoker set search_path = '' as $$
  select case
    when operation is null then circle_private.shared_task_exchange(owner, null)
      || circle_private.routine_habit_exchange(owner, null) || circle_private.routine_template_exchange(owner, null)
      || circle_private.week_review_exchange(owner, null) || circle_private.protocol_phase_exchange(owner, null)
      || circle_private.protocol_history_exchange(owner, null)
    when (operation->'record') ? 'protocolHistory' then circle_private.protocol_history_exchange(owner, operation)
    when (operation->'record') ? 'protocolChanges' then circle_private.week_protocol_exchange(owner, operation)
    when (operation->'record') ? 'protocolPhase' then circle_private.protocol_phase_exchange(owner, operation)
    when (operation->'record') ? 'weekReview' then circle_private.week_review_exchange(owner, operation)
    when (operation->'record') ? 'group' then circle_private.routine_template_exchange(owner, operation)
    when (operation->'record') ?| array['habit', 'habitCheck'] then circle_private.routine_habit_exchange(owner, operation)
    else circle_private.shared_task_exchange(owner, operation)
  end;
$$;
