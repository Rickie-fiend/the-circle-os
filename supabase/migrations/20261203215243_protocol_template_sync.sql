-- Keep the phase exchange and receipts while allowing immutable template provenance.
create or replace function circle_private.protocol_phase_exchange(owner uuid, operation jsonb)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  caller uuid := circle_private.writing_account();
  candidate jsonb := operation->'record';
  phase jsonb := candidate->'protocolPhase';
  phase_run jsonb := phase->'run';
  template_source jsonb := phase_run->'sourceTemplate';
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
     or jsonb_typeof(phase_run) is distinct from 'object' or phase_run ? 'sharedProtocolRevision'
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

  if template_source is not null then
    if jsonb_typeof(template_source) is distinct from 'object'
       or coalesce(length(btrim(template_source->>'id')), 0) not between 1 and 200
       or jsonb_typeof(template_source->'version') is distinct from 'number'
       or coalesce(template_source->>'version','') !~ '^[1-9][0-9]*$'
       or coalesce(template_source->>'operationId','') !~ '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
       or id is distinct from 'template-' || (template_source->>'operationId')
       or template_source->>'adoptedAt' is distinct from phase_run->>'startedAt'
       or coalesce(length(btrim(template_source->>'title')), 0) not between 1 and 60
       or jsonb_typeof(template_source->'items') is distinct from 'array'
       or jsonb_typeof(template_source->'answers') is distinct from 'array' then
      raise exception 'Invalid Protocol template source' using errcode = '22023';
    end if;
    if base = 0 and (
       phase->'completions' <> '{}'::jsonb or phase->'seals' <> '{}'::jsonb
       or (select count(*) from jsonb_each(phase->'termVersions')) <> 1
       or not exists (select 1 from jsonb_array_elements(template_source->'items') i where i->>'kind' = 'non-negotiable')
       or (select count(distinct i->>'id') from jsonb_array_elements(template_source->'items') i) <>
          (select count(*) from jsonb_each(phase_run->'items'))
       or jsonb_array_length(template_source->'items') <> (select count(*) from jsonb_each(phase_run->'items'))
       or exists (
         select 1 from jsonb_array_elements(template_source->'items') i
         cross join lateral (select (phase_run->'items')->(id || '-' || (i->>'id')) as term) saved
         where coalesce(length(btrim(i->>'action')), 0) not between 1 and 120
            or coalesce(i->>'kind', '') not in ('non-negotiable','negotiable')
            or saved.term->>'text' is distinct from i->>'action'
            or saved.term->>'kind' is distinct from i->>'kind'
            or saved.term->>'status' is distinct from 'active'
       )
       or exists (
         select 1 from jsonb_each(phase->'termVersions') t
         where ((t.value->'terms') @> (
           select jsonb_agg(jsonb_build_object('id', i.key, 'text', i.value->>'text', 'kind', i.value->>'kind'))
           from jsonb_each(phase_run->'items') i
         )) is not true
         or jsonb_array_length(t.value->'terms') <> (select count(*) from jsonb_each(phase_run->'items'))
       )
    ) then
      raise exception 'Invalid Protocol template terms' using errcode = '22023';
    end if;
    if exists (select 1 from jsonb_array_elements(template_source->'answers') a
      where jsonb_typeof(a) is distinct from 'object'
         or coalesce(a->>'pageId','') = '' or coalesce(a->>'answerKey','') = ''
         or jsonb_typeof(a->'question') is distinct from 'string'
         or coalesce(a->>'purpose','') not in ('configuration','reflection')
         or coalesce(jsonb_typeof(a->'value'),'') not in ('string','number','array')
         or jsonb_typeof(a->'displaySnapshot') is distinct from 'string'
         or a->>'answeredAt' is distinct from template_source->>'adoptedAt') then
      raise exception 'Invalid Protocol template answers' using errcode = '22023';
    end if;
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
    if (previous#>'{run,sourceTemplate}') is distinct from template_source
       or (template_source is not null and ((previous#>'{run,items}') is distinct from (phase_run->'items')
         or (previous->'termVersions') is distinct from (phase->'termVersions')))
       or previous->'previousPhaseId' is distinct from phase->'previousPhaseId'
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
