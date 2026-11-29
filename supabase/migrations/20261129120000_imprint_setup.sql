create table circle_private.imprint_setup (
  owner_id uuid primary key references auth.users(id) on delete cascade,
  revision integer not null,
  draft jsonb not null,
  habit jsonb,
  completed boolean not null default false,
  artwork jsonb
);

create table circle_private.imprint_setup_receipts (
  owner_id uuid not null references auth.users(id) on delete cascade,
  operation_id uuid not null,
  digest bytea not null,
  revision integer not null,
  primary key (owner_id, operation_id)
);

alter table circle_private.imprint_setup enable row level security;
alter table circle_private.imprint_setup_receipts enable row level security;
revoke all on circle_private.imprint_setup, circle_private.imprint_setup_receipts
  from public, anon, authenticated, service_role;

create function circle_private.imprint_setup_exchange(owner uuid, operation jsonb)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  caller uuid := circle_private.writing_account();
  saved circle_private.imprint_setup;
  receipt circle_private.imprint_setup_receipts;
  op_id uuid;
  base_revision integer;
  request_digest bytea;
  kind text;
  next_draft jsonb;
  next_habit jsonb;
  next_artwork jsonb;
  next_complete boolean;
  head jsonb;
begin
  if caller is distinct from owner then
    raise exception 'Invalid setup owner' using errcode = '42501';
  end if;
  perform pg_advisory_xact_lock(hashtextextended('imprint-setup:' || caller::text, 0));
  select * into saved from circle_private.imprint_setup where owner_id = caller;
  if saved.revision is not null then
    head := jsonb_build_object('revision', saved.revision, 'draft', saved.draft,
      'habit', saved.habit, 'completed', saved.completed);
  end if;
  if operation is null then return jsonb_build_object('status', 'read', 'head', head); end if;
  kind := operation->>'kind';
  if kind = 'artwork' then return saved.artwork; end if;
  op_id := (operation->>'id')::uuid;
  base_revision := (operation->>'baseRevision')::integer;
  if op_id is null or base_revision is null or base_revision < 0
     or kind is null or kind not in ('draft', 'complete', 'habit') then
    raise exception 'Invalid setup operation' using errcode = '22023';
  end if;
  request_digest := sha256(convert_to(operation::text, 'UTF8'));
  select r.* into receipt from circle_private.imprint_setup_receipts r
    where r.owner_id = caller and r.operation_id = op_id;
  if found then
    if receipt.digest is distinct from request_digest then
      raise exception 'Setup operation ID reused' using errcode = '22023';
    end if;
    return jsonb_build_object('status', 'accepted', 'revision', receipt.revision);
  end if;
  if base_revision <> coalesce(saved.revision, 0) or
     (coalesce(saved.completed, false) and kind <> 'habit') then
    return jsonb_build_object('status', 'conflict', 'head', head);
  end if;
  next_draft := saved.draft;
  next_habit := saved.habit;
  next_complete := coalesce(saved.completed, false);
  if kind = 'habit' then
    if not next_complete or saved.habit->>'status' = 'archived' then
      return jsonb_build_object('status', 'conflict', 'head', head);
    end if;
    next_habit := operation->'habit';
  else
    next_draft := operation->'draft';
    if jsonb_typeof(next_draft) is distinct from 'object' or octet_length(next_draft::text) > 65536 then
      raise exception 'Invalid setup draft' using errcode = '22023';
    end if;
    if jsonb_typeof(next_draft#>'{habit,confirmed}') = 'object' then
      next_habit := next_draft#>'{habit,confirmed}' || jsonb_build_object('status','active');
    end if;
    if kind = 'complete' then
      next_artwork := operation->'artwork';
      if jsonb_typeof(next_draft#>'{habit,confirmed}') is distinct from 'object'
         or next_draft->'feelingSaved' is distinct from 'true'::jsonb
         or jsonb_typeof(next_draft->'feeling') is distinct from 'number'
         or (next_draft->>'feeling') !~ '^(10|[0-9])$'
         or jsonb_typeof(next_draft->'feelingAttribution') is distinct from 'object'
         or jsonb_typeof(next_draft->'imprintRecipe') is distinct from 'object'
         or jsonb_typeof(next_artwork->'groups') is distinct from 'object'
         or jsonb_typeof(next_artwork->'bone') is distinct from 'string'
         or next_artwork->>'bone' not like 'data:image/webp;base64,%'
         or jsonb_typeof(next_artwork->'coordinates') is distinct from 'string'
         or octet_length(next_artwork::text) > 10000000 then
        raise exception 'Setup outcomes are incomplete' using errcode = '22023';
      end if;
      if not exists (select 1 from pg_timezone_names where name = next_draft#>>'{feelingAttribution,timeZone}')
         or next_draft#>>'{feelingAttribution,at}' is null
         or next_draft#>>'{feelingAttribution,day}' is distinct from
           (((next_draft#>>'{feelingAttribution,at}')::timestamptz
             at time zone (next_draft#>>'{feelingAttribution,timeZone}')) - interval '6 hours')::date::text then
        raise exception 'Invalid feeling Circle day' using errcode = '22023';
      end if;
      next_complete := true;
    end if;
  end if;
  if next_habit is not null and (
     jsonb_typeof(next_habit) is distinct from 'object'
     or coalesce(next_habit->>'status','') not in ('active','archived')
     or coalesce(length(trim(next_habit->>'action')),0) not between 1 and 240
     or coalesce(length(next_habit->>'cue'),241) > 240
     or length(next_habit::text) > 8192) then
    raise exception 'Invalid setup habit' using errcode = '22023';
  end if;
  insert into circle_private.imprint_setup values
    (caller, base_revision + 1, next_draft, next_habit, next_complete, next_artwork)
    on conflict (owner_id) do update set revision = excluded.revision, draft = excluded.draft,
      habit = excluded.habit, completed = excluded.completed,
      artwork = coalesce(excluded.artwork, imprint_setup.artwork);
  insert into circle_private.imprint_setup_receipts
    values (caller, op_id, request_digest, base_revision + 1);
  return jsonb_build_object('status', 'accepted', 'revision', base_revision + 1);
end;
$$;
revoke all on function circle_private.imprint_setup_exchange(uuid, jsonb) from public, anon, authenticated, service_role;
grant execute on function circle_private.imprint_setup_exchange(uuid, jsonb) to authenticated;

create function public.circle_imprint_setup(owner uuid, operation jsonb default null)
returns jsonb language sql security invoker set search_path = '' as $$
  select circle_private.imprint_setup_exchange(owner, operation);
$$;
revoke all on function public.circle_imprint_setup(uuid, jsonb) from public, anon, authenticated, service_role;
grant execute on function public.circle_imprint_setup(uuid, jsonb) to authenticated;
