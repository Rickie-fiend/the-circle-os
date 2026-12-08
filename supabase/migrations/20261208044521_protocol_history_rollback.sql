create table circle_private.protocol_history_approval (
  owner_id uuid not null references auth.users(id) on delete cascade,
  phase_id text not null check (phase_id ~ '^[a-zA-Z0-9_-]{1,128}$'),
  batch_id uuid not null,
  created_by_import boolean not null default false,
  revoked_at timestamptz,
  primary key (owner_id, phase_id)
);
alter table circle_private.protocol_history_approval enable row level security;
revoke all on circle_private.protocol_history_approval from public, anon, authenticated, service_role;

alter function circle_private.protocol_history_exchange(uuid, jsonb) rename to protocol_history_exchange_unchecked;
revoke all on function circle_private.protocol_history_exchange_unchecked(uuid, jsonb) from public, anon, authenticated, service_role;

create function circle_private.protocol_history_exchange(owner uuid, operation jsonb)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  caller uuid := circle_private.writing_account();
  phase text := operation#>>'{record,protocolHistory,id}';
  approval circle_private.protocol_history_approval;
  existed boolean;
  reply jsonb;
begin
  if owner is distinct from caller then
    raise exception 'Invalid Protocol history owner' using errcode = '42501';
  end if;
  if operation is null then
    return circle_private.protocol_history_exchange_unchecked(owner, null);
  end if;
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended('shared-task-sync:' || caller::text, 0));
  select * into approval from circle_private.protocol_history_approval a where a.owner_id = caller and a.phase_id = phase;
  if not found then
    raise exception 'Protocol history import is not approved' using errcode = '42501';
  end if;
  if approval.revoked_at is not null then
    return jsonb_build_object('status', 'history-revoked', 'phaseId', phase);
  end if;
  select exists(select 1 from circle_private.protocol_history_heads h where h.owner_id = caller and h.phase_id = phase) into existed;
  reply := circle_private.protocol_history_exchange_unchecked(owner, operation);
  if not existed and reply->>'status' = 'accepted' and exists (
    select 1 from circle_private.protocol_history_heads h where h.owner_id = caller and h.phase_id = phase
  ) then
    update circle_private.protocol_history_approval a set created_by_import = true where a.owner_id = caller and a.phase_id = phase;
  end if;
  return reply;
end $$;
revoke all on function circle_private.protocol_history_exchange(uuid, jsonb) from public, anon, authenticated, service_role;
grant execute on function circle_private.protocol_history_exchange(uuid, jsonb) to authenticated;

create function public.circle_protocol_history_plan(owner uuid)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare caller uuid := circle_private.writing_account();
begin
  if owner is distinct from caller then
    raise exception 'Invalid Protocol history owner' using errcode = '42501';
  end if;
  return coalesce((select jsonb_agg(jsonb_build_object(
    'id', a.phase_id, 'revoked', a.revoked_at is not null, 'removeCopy', a.created_by_import
  ) order by a.phase_id) from circle_private.protocol_history_approval a where a.owner_id = caller), '[]'::jsonb);
end $$;
revoke all on function public.circle_protocol_history_plan(uuid) from public, anon, authenticated, service_role;
grant execute on function public.circle_protocol_history_plan(uuid) to authenticated;

-- Run by the database operator for a reviewed account and batch only.
create function circle_private.rollback_protocol_history(target_owner uuid, target_batch uuid)
returns integer language plpgsql set search_path = '' as $$
declare removed integer;
begin
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended('shared-task-sync:' || target_owner::text, 0));
  with revoked as (
    update circle_private.protocol_history_approval a set revoked_at = now()
    where a.owner_id = target_owner and a.batch_id = target_batch and a.revoked_at is null
    returning a.phase_id, a.created_by_import
  )
  delete from circle_private.protocol_history_heads h using revoked r
  where h.owner_id = target_owner and h.phase_id = r.phase_id and r.created_by_import;
  get diagnostics removed = row_count;
  return removed;
end $$;
revoke all on function circle_private.rollback_protocol_history(uuid, uuid) from public, anon, authenticated, service_role;
