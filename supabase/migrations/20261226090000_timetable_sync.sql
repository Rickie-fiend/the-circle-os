create table circle_private.timetable_heads (
 owner_id uuid not null references auth.users(id) on delete cascade,
 item_key text not null, revision integer not null check (revision > 0), record jsonb not null,
 primary key(owner_id,item_key)
);
create unique index timetable_plan_identity on circle_private.timetable_heads(owner_id,(record#>>'{routinePlan,id}'));
create table circle_private.timetable_receipts (
 owner_id uuid not null references auth.users(id) on delete cascade,
 operation_id uuid not null, operation jsonb not null, revision integer not null,
 primary key(owner_id,operation_id)
);
create table circle_private.timetable_versions (
 owner_id uuid not null references auth.users(id) on delete cascade,
 item_key text not null, revision integer not null, record jsonb not null,
 primary key(owner_id,item_key,revision)
);
alter table circle_private.timetable_heads enable row level security;
alter table circle_private.timetable_receipts enable row level security;
alter table circle_private.timetable_versions enable row level security;
revoke all on circle_private.timetable_heads,circle_private.timetable_receipts,circle_private.timetable_versions from public,anon,authenticated,service_role;

create function public.circle_timetable_sync(owner uuid, operation jsonb default null)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
 caller uuid := circle_private.writing_account();
 p jsonb := operation#>'{record,routinePlan}';
 k text := (p->>'kind') || ':' || (p->>'itemId');
 op uuid; base integer; h circle_private.timetable_heads; receipt circle_private.timetable_receipts;
 v jsonb; answer jsonb; today date; e record; zone text := coalesce(operation->>'timeZone','UTC');
begin
 if owner is distinct from caller then raise exception 'Invalid timetable owner' using errcode='42501'; end if;
 if operation is null then
  return coalesce((select jsonb_agg(jsonb_build_object('record',record,'revision',revision) order by item_key) from circle_private.timetable_heads where owner_id=caller),'[]'::jsonb);
 end if;
 if not exists(select 1 from pg_timezone_names where name=zone) then raise exception 'Invalid timetable timezone'; end if;
 today := ((now() at time zone zone)-interval '6 hours')::date;
 op := (operation->>'id')::uuid; base := (operation->>'baseRevision')::integer;
 if op is null or base is null or base<0 or octet_length(operation::text)>65536
  or jsonb_typeof(p) is distinct from 'object' or coalesce(p->>'kind','') not in ('task','habit')
  or coalesce(length(p->>'id'),0) not between 1 and 128 or coalesce(length(p->>'itemId'),0) not between 1 and 128
  or jsonb_typeof(p->'versions') is distinct from 'array' or jsonb_array_length(p->'versions')=0
  or jsonb_typeof(p->'exceptions') is distinct from 'object'
  or jsonb_typeof(p->'createdAt') is distinct from 'string' then raise exception 'Invalid timetable plan'; end if;
 perform (p->>'createdAt')::timestamptz;
 for v in select value from jsonb_array_elements(p->'versions') loop
  if coalesce(v->>'from','') !~ '^\d{4}-\d{2}-\d{2}$' or jsonb_typeof(v->'action') is distinct from 'string' or coalesce(length(btrim(v->>'action')),0) not between 1 and 240
   or coalesce(v->>'repeat','') not in ('once','weekly')
   or (v->>'start' is not null and v->>'start' !~ '^([01][0-9]|2[0-3]):[0-5][0-9]$')
   or (v->>'end' is not null and (v->>'start' is null or v->>'end' !~ '^([01][0-9]|2[0-3]):[0-5][0-9]$' or v->>'end'=v->>'start')) then raise exception 'Invalid timetable schedule'; end if;
  perform (v->>'from')::date;
  if v->>'until' is not null and (v->>'until')::date < (v->>'from')::date then raise exception 'Invalid timetable last date'; end if;
  if v->>'repeat'='weekly' and (jsonb_typeof(v->'weekdays') is distinct from 'array' or jsonb_array_length(v->'weekdays')=0
   or exists(select 1 from jsonb_array_elements(v->'weekdays') d where d::text !~ '^[0-6]$')
   or (select count(*) from jsonb_array_elements(v->'weekdays'))<>(select count(distinct d) from jsonb_array_elements(v->'weekdays') d)) then raise exception 'Invalid timetable weekdays'; end if;
 end loop;
 if (select count(*) from jsonb_array_elements(p->'versions')) <> (select count(distinct x->>'from') from jsonb_array_elements(p->'versions') x) then raise exception 'Duplicate timetable version date'; end if;
 for e in select key,value from jsonb_each(p->'exceptions') loop
  perform e.key::date;
  if jsonb_typeof(e.value) is distinct from 'object'
   or (e.value ? 'action' and (jsonb_typeof(e.value->'action') is distinct from 'string' or coalesce(length(btrim(e.value->>'action')),0) not between 1 and 240))
   or (e.value->>'start' is not null and e.value->>'start' !~ '^([01][0-9]|2[0-3]):[0-5][0-9]$')
   or (e.value->>'end' is not null and e.value->>'end' !~ '^([01][0-9]|2[0-3]):[0-5][0-9]$') then raise exception 'Invalid timetable exception'; end if;
 end loop;
 perform pg_advisory_xact_lock(hashtextextended('timetable:'||caller::text,0));
 select * into receipt from circle_private.timetable_receipts where owner_id=caller and operation_id=op;
 if found then
  if receipt.operation is distinct from operation then raise exception 'Timetable operation ID reused'; end if;
  return jsonb_build_object('status','accepted','operationId',op,'revision',receipt.revision);
 end if;
 select * into h from circle_private.timetable_heads where owner_id=caller and item_key=k;
 if coalesce(h.revision,0)<>base then return jsonb_build_object('status','conflict','head',case when h.revision is null then null else jsonb_build_object('record',h.record,'revision',h.revision) end); end if;
 if h.revision is not null and (h.record#>>'{routinePlan,id}' is distinct from p->>'id' or h.record#>>'{routinePlan,createdAt}' is distinct from p->>'createdAt') then raise exception 'Timetable identity is immutable'; end if;
 if h.revision is not null then
  for v in select value from jsonb_array_elements(h.record#>'{routinePlan,versions}') loop
   if (v->>'from')::date < today and not (p->'versions' @> jsonb_build_array(v)) then raise exception 'Past timetable versions are immutable'; end if;
  end loop;
  for v in select value from jsonb_array_elements(p->'versions') loop
   if (v->>'from')::date < today and not (h.record#>'{routinePlan,versions}' @> jsonb_build_array(v)) then raise exception 'Past timetable versions are immutable'; end if;
  end loop;
  for e in select key,value from jsonb_each(p->'exceptions') loop
   if e.key::date < today and h.record#>array['routinePlan','exceptions',e.key] is distinct from e.value then
    if e.value->>'removed' is distinct from 'true' or e.value->>'movedTo' is null or (e.value->>'movedTo')::date < today
     or (e.value - 'removed' - 'movedTo') is distinct from coalesce(h.record#>array['routinePlan','exceptions',e.key],'{}'::jsonb)
     then raise exception 'Past timetable exceptions are immutable'; end if;
   end if;
  end loop;
  for e in select key,value from jsonb_each(h.record#>'{routinePlan,exceptions}') loop
   if e.key::date < today and not (p->'exceptions' ? e.key) then raise exception 'Past timetable exceptions are immutable'; end if;
  end loop;
 end if;
 if operation#>'{record,creation}' is not null then
  if base<>0 then raise exception 'Creation is only allowed for new plans'; end if;
  if operation#>>array['record','creation','record',p->>'kind','id'] is distinct from p->>'itemId' then raise exception 'Created item must match timetable'; end if;
  answer := public.circle_shared_task_sync(owner,operation#>'{record,creation}');
  if answer->>'status'<>'accepted' then raise exception 'Item creation did not succeed'; end if;
 end if;
 if p->>'kind'='task' then
  if not exists(select 1 from circle_private.shared_task_heads where owner_id=caller and task_id=p->>'itemId') then raise exception 'Timetable task is missing'; end if;
 else
  if not exists(select 1 from circle_private.routine_habit_heads where owner_id=caller and record_key='habit:'||(p->>'itemId'))
   and not exists(select 1 from circle_private.imprint_setup where owner_id=caller and completed and jsonb_typeof(habit)='object' and p->>'itemId'='imprint-setup-habit-v1') then raise exception 'Timetable habit is missing'; end if;
 end if;
 insert into circle_private.timetable_heads values(caller,k,base+1,jsonb_build_object('routinePlan',p))
 on conflict(owner_id,item_key) do update set revision=excluded.revision,record=excluded.record;
 insert into circle_private.timetable_versions values(caller,k,base+1,jsonb_build_object('routinePlan',p));
 insert into circle_private.timetable_receipts values(caller,op,operation,base+1);
 return jsonb_build_object('status','accepted','operationId',op,'revision',base+1);
end;
$$;
revoke all on function public.circle_timetable_sync(uuid,jsonb) from public,anon,service_role;
grant execute on function public.circle_timetable_sync(uuid,jsonb) to authenticated;
