-- A completed Week review and its Protocol changes commit together.
create function circle_private.week_protocol_exchange(owner uuid, operation jsonb)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  caller uuid := circle_private.writing_account();
  candidate jsonb := operation->'record';
  review jsonb := candidate->'weekReview';
  changes jsonb := candidate->'protocolChanges';
  op_id uuid := (operation->>'id')::uuid;
  child jsonb;
  child_id uuid;
  phase jsonb;
  phase_run jsonb;
  phase_base integer;
  digest bytea;
  receipt circle_private.shared_task_receipts;
  latest circle_private.protocol_phase_heads;
  previous jsonb;
  closing_seen boolean := false;
  starting_seen boolean := false;
begin
  if owner is distinct from caller then
    raise exception 'Invalid Week Protocol owner' using errcode = '42501';
  end if;
  if op_id is null or operation->>'baseRevision' is distinct from '0'
     or candidate - array['weekReview','protocolChanges'] <> '{}'::jsonb
     or jsonb_typeof(review) is distinct from 'object'
     or jsonb_typeof(changes) is distinct from 'array' or octet_length(operation::text) > 2000000 then
    raise exception 'Invalid Week Protocol operation' using errcode = '22023';
  end if;
  if jsonb_array_length(changes) not between 1 and 2 then
    raise exception 'Invalid Week Protocol changes' using errcode = '22023';
  end if;

  perform pg_advisory_xact_lock(hashtextextended('shared-task-sync:' || caller::text, 0));
  digest := sha256(convert_to(operation::text, 'UTF8'));
  select * into receipt from circle_private.shared_task_receipts where owner_id = caller and operation_id = op_id;
  if found then
    if receipt.request_hash <> digest then raise exception 'Week Protocol operation ID reused' using errcode = '22023'; end if;
    return jsonb_build_object('status', 'accepted', 'operationId', op_id, 'revision', receipt.revision);
  end if;

  -- A conflict at any step rolls back the review, both phase changes and every receipt.
  begin
    if circle_private.week_review_exchange(owner, jsonb_build_object(
      'id', op_id, 'baseRevision', 0, 'record', jsonb_build_object('weekReview', review)
    ))->>'status' <> 'accepted' then
      raise exception using errcode = 'PCL01', message = 'Week review already saved';
    end if;

    for child in select value from jsonb_array_elements(changes) loop
      child_id := (child->>'id')::uuid;
      phase_base := (child->>'baseRevision')::integer;
      phase := child#>'{record,protocolPhase}';
      phase_run := phase->'run';
      if child_id is null or phase_base is null or phase_base < 0 or phase is null
         or exists (select 1 from circle_private.shared_task_receipts
                    where owner_id = caller and operation_id = child_id) then
        raise exception 'Invalid Week Protocol phase operation' using errcode = '22023';
      end if;

      select * into latest from circle_private.protocol_phase_heads h
        where h.owner_id = caller order by h.started_order desc limit 1;
      if phase_base = 0 then
        if starting_seen or phase_run->>'status' is distinct from 'active'
           or phase_run->>'days' is distinct from '7' or phase_run ? 'sourceTemplate'
           or phase_run->>'startDateKey' is distinct from ((review->>'weekKey')::date + 7)::text
           or phase->'completions' is distinct from '{}'::jsonb or phase->'seals' is distinct from '{}'::jsonb then
          raise exception 'Invalid Week Protocol start' using errcode = '22023';
        end if;
        if latest.phase_id is distinct from phase->>'previousPhaseId'
           or latest.record#>>'{protocolPhase,run,status}' = 'active' then
          raise exception using errcode = 'PCL01', message = 'Protocol predecessor changed';
        end if;
        starting_seen := true;
      else
        if closing_seen or starting_seen or phase_run->>'status' is distinct from 'ended' then
          raise exception 'Invalid Week Protocol closing' using errcode = '22023';
        end if;
        previous := latest.record->'protocolPhase';
        if latest.phase_id is distinct from phase->>'id' or latest.revision is distinct from phase_base
           or previous#>>'{run,status}' is distinct from 'active'
           or (phase - 'run') is distinct from (previous - 'run')
           or (phase_run - array['status','endedAt','updatedAt']) is distinct from
              ((previous->'run') - array['status','endedAt','updatedAt']) then
          raise exception using errcode = 'PCL01', message = 'Protocol phase changed';
        end if;
        closing_seen := true;
      end if;
      if circle_private.protocol_phase_exchange(owner, child)->>'status' <> 'accepted' then
        raise exception using errcode = 'PCL01', message = 'Protocol phase could not be saved';
      end if;
    end loop;

    update circle_private.shared_task_receipts set request_hash = digest where owner_id = caller and operation_id = op_id;
    return jsonb_build_object('status', 'accepted', 'operationId', op_id, 'revision', 1);
  exception when sqlstate 'PCL01' then
    return jsonb_build_object('status', 'week-protocol-conflict');
  end;
end;
$$;

revoke all on function circle_private.week_protocol_exchange(uuid, jsonb) from public, anon, authenticated, service_role;
grant execute on function circle_private.week_protocol_exchange(uuid, jsonb) to authenticated;

create or replace function public.circle_shared_task_sync(owner uuid, operation jsonb default null)
returns jsonb language sql security invoker set search_path = '' as $$
  select case
    when operation is null then circle_private.shared_task_exchange(owner, null)
      || circle_private.routine_habit_exchange(owner, null) || circle_private.routine_template_exchange(owner, null)
      || circle_private.week_review_exchange(owner, null) || circle_private.protocol_phase_exchange(owner, null)
    when (operation->'record') ? 'protocolChanges' then circle_private.week_protocol_exchange(owner, operation)
    when (operation->'record') ? 'protocolPhase' then circle_private.protocol_phase_exchange(owner, operation)
    when (operation->'record') ? 'weekReview' then circle_private.week_review_exchange(owner, operation)
    when (operation->'record') ? 'group' then circle_private.routine_template_exchange(owner, operation)
    when (operation->'record') ?| array['habit', 'habitCheck'] then circle_private.routine_habit_exchange(owner, operation)
    else circle_private.shared_task_exchange(owner, operation)
  end;
$$;
