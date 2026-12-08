create table circle_private.week_review_records (
  owner_id uuid not null references auth.users(id) on delete cascade,
  week_start date not null check (extract(isodow from week_start) = 1),
  record jsonb not null,
  primary key (owner_id, week_start)
);

alter table circle_private.week_review_records enable row level security;
revoke all on circle_private.week_review_records from public, anon, authenticated, service_role;

create function circle_private.week_review_exchange(owner uuid, operation jsonb)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  caller uuid := circle_private.writing_account();
  candidate jsonb := operation->'record';
  review jsonb := candidate->'weekReview';
  week_key date;
  op_id uuid;
  digest bytea;
  receipt circle_private.shared_task_receipts;
  accepted jsonb;
begin
  if owner is distinct from caller then
    raise exception 'Invalid Week review owner' using errcode = '42501';
  end if;
  if operation is null then
    return coalesce((select jsonb_agg(jsonb_build_object('record', r.record, 'revision', 1) order by r.week_start)
      from circle_private.week_review_records r where r.owner_id = caller), '[]'::jsonb);
  end if;

  op_id := (operation->>'id')::uuid;
  if op_id is null or operation->>'baseRevision' is distinct from '0' or candidate - 'weekReview' <> '{}'::jsonb
     or jsonb_typeof(review) is distinct from 'object'
     or review - array['weekKey','reviewedAt','kept','fed','moved','blocked','keep'] <> '{}'::jsonb
     or coalesce(review->>'weekKey', '') !~ '^\d{4}-\d{2}-\d{2}$'
     or coalesce(review->>'reviewedAt', '') !~ '^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{3})?Z$'
     or jsonb_typeof(review->'kept') is distinct from 'boolean'
     or coalesce(review->>'fed', 'invalid') not in ('', 'mind', 'body', 'spirit', 'social')
     or exists (select 1 from unnest(array['moved','blocked','keep']) as fields(name)
       where jsonb_typeof(review->fields.name) is distinct from 'string' or length(review->>fields.name) > 240) then
    raise exception 'Invalid Week review' using errcode = '22023';
  end if;
  week_key := (review->>'weekKey')::date;
  if extract(isodow from week_key) <> 1 or not isfinite((review->>'reviewedAt')::timestamptz) then
    raise exception 'Invalid Week review date' using errcode = '22023';
  end if;

  perform pg_advisory_xact_lock(hashtextextended('shared-task-sync:' || caller::text, 0));
  digest := sha256(convert_to(operation::text, 'UTF8'));
  select * into receipt from circle_private.shared_task_receipts
    where owner_id = caller and operation_id = op_id;
  if found then
    if receipt.request_hash <> digest then
      raise exception 'Week review operation ID reused' using errcode = '22023';
    end if;
    return jsonb_build_object('status', 'accepted', 'operationId', op_id, 'revision', receipt.revision);
  end if;

  select r.record into accepted from circle_private.week_review_records r
    where r.owner_id = caller and r.week_start = week_key;
  if found then
    return jsonb_build_object('status', 'conflict', 'head', jsonb_build_object('record', accepted, 'revision', 1));
  end if;
  insert into circle_private.week_review_records values (caller, week_key, candidate);
  insert into circle_private.shared_task_receipts values (caller, op_id, digest, 1);
  return jsonb_build_object('status', 'accepted', 'operationId', op_id, 'revision', 1);
end;
$$;

revoke all on function circle_private.week_review_exchange(uuid, jsonb) from public, anon, authenticated, service_role;
grant execute on function circle_private.week_review_exchange(uuid, jsonb) to authenticated;

create or replace function public.circle_shared_task_sync(owner uuid, operation jsonb default null)
returns jsonb language sql security invoker set search_path = '' as $$
  select case
    when operation is null then circle_private.shared_task_exchange(owner, null)
      || circle_private.routine_habit_exchange(owner, null) || circle_private.routine_template_exchange(owner, null)
      || circle_private.week_review_exchange(owner, null)
    when (operation->'record') ? 'weekReview' then circle_private.week_review_exchange(owner, operation)
    when (operation->'record') ? 'group' then circle_private.routine_template_exchange(owner, operation)
    when (operation->'record') ?| array['habit', 'habitCheck'] then circle_private.routine_habit_exchange(owner, operation)
    else circle_private.shared_task_exchange(owner, operation)
  end;
$$;
