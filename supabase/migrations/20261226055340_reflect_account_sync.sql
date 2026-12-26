create table circle_private.reflect_records (
 owner_id uuid not null references auth.users(id) on delete cascade,
 kind text not null check(kind in ('feeling','gratitude')),
 id text not null,
 moment jsonb not null,
 revision integer not null default 0,
 main text,
 primary key(owner_id,kind,id)
);
create table circle_private.reflect_notes (
 owner_id uuid not null,
 kind text not null,
 record_id text not null,
 id text not null,
 note jsonb not null,
 primary key(owner_id,kind,record_id,id),
 foreign key(owner_id,kind,record_id) references circle_private.reflect_records(owner_id,kind,id) on delete cascade
);
create table circle_private.reflect_choices (
 owner_id uuid not null references auth.users(id) on delete cascade,
 request_id text not null,
 reviewed_request jsonb not null,
 receipt_result jsonb not null,
 primary key(owner_id,request_id)
);
alter table circle_private.reflect_records enable row level security;
alter table circle_private.reflect_notes enable row level security;
alter table circle_private.reflect_choices enable row level security;
revoke all on circle_private.reflect_records,circle_private.reflect_notes,circle_private.reflect_choices from public,anon,authenticated,service_role;

create function circle_private.reflect_head(r circle_private.reflect_records) returns jsonb
language sql stable set search_path='' as $$
 select jsonb_build_object('owner',r.owner_id,'kind',r.kind,'id',r.id,'moment',r.moment,
  'revision',r.revision,'main',r.main,'notes',coalesce((select jsonb_agg(n.note order by n.id)
   from circle_private.reflect_notes n where n.owner_id=r.owner_id and n.kind=r.kind and n.record_id=r.id),'[]'::jsonb));
$$;
revoke all on function circle_private.reflect_head(circle_private.reflect_records) from public,anon,authenticated,service_role;

create function public.circle_reflect_sync(request jsonb default null) returns jsonb
language plpgsql security definer set search_path='' as $$
declare
 who uuid := circle_private.writing_account();
 action text := coalesce(request->>'type','inventory');
 domain text := request->>'kind';
 source_id text := request->>'id';
 candidate jsonb := request->'moment';
 proposed jsonb := request->'note';
 row circle_private.reflect_records;
 old_note jsonb;
 old_choice circle_private.reflect_choices;
 result jsonb;
 stamp timestamptz;
 zone text;
begin
 if request is not null and octet_length(request::text)>1000000 then raise exception 'Reflection request too large' using errcode='22023'; end if;
 if action='inventory' then
  return coalesce((select jsonb_agg(h order by key) from
   (select r.kind||':'||r.id as key,circle_private.reflect_head(r) as h from circle_private.reflect_records r
    where r.owner_id=who and r.kind||':'||r.id>coalesce(request->>'after','') order by r.kind,r.id limit 50) page),'[]'::jsonb);
 end if;
 if domain is null or domain not in ('feeling','gratitude') or source_id is null or length(source_id) not between 1 and 128
  or source_id in ('__proto__','constructor','prototype') then raise exception 'Invalid reflection identity' using errcode='22023'; end if;
 perform pg_advisory_xact_lock(hashtextextended('reflect:'||who::text,0));
 select * into row from circle_private.reflect_records r where r.owner_id=who and r.kind=domain and r.id=source_id for update;
 if action='moment' then
  if jsonb_typeof(candidate) is distinct from 'object' or candidate->>'id' is distinct from source_id
   or candidate->>'occurrenceAt' is not null or not candidate ? 'occurrenceAt'
   or jsonb_typeof(candidate->'at') is distinct from 'string'
   or jsonb_typeof(candidate->'timeZone') is distinct from 'string'
   or jsonb_typeof(candidate->'day') is distinct from 'string' then raise exception 'Invalid reflection moment' using errcode='22023'; end if;
  stamp := (candidate->>'at')::timestamptz; zone := candidate->>'timeZone';
  if not isfinite(stamp) or (stamp at time zone zone - interval '6 hours')::date::text is distinct from candidate->>'day'
   or (domain='feeling' and (jsonb_typeof(candidate->'value') is distinct from 'number'
      or (candidate->>'value')::numeric not between 0 and 10 or trunc((candidate->>'value')::numeric)<>(candidate->>'value')::numeric
      or jsonb_typeof(candidate->'note') is distinct from 'string')) then raise exception 'Invalid reflection attribution or value' using errcode='22023'; end if;
  if (domain='feeling' and candidate - array['id','at','timeZone','day','occurrenceAt','value','note'] <> '{}'::jsonb)
   or (domain='gratitude' and candidate - array['id','at','timeZone','day','occurrenceAt'] <> '{}'::jsonb) then raise exception 'Unexpected reflection fields' using errcode='22023'; end if;
  if row.id is not null then
   if row.moment<>candidate then raise exception 'A saved moment cannot change' using errcode='22023'; end if;
  else
   insert into circle_private.reflect_records(owner_id,kind,id,moment) values(who,domain,source_id,candidate) returning * into row;
  end if;
 elsif action='note' then
  if row.id is null or domain<>'gratitude' or jsonb_typeof(proposed) is distinct from 'object'
   or coalesce(proposed->>'id','')!~'^[a-f0-9]{64}$' or jsonb_typeof(proposed->'text') is distinct from 'string'
   or length(btrim(proposed->>'text'))=0 or proposed-array['id','text','at']<>'{}'::jsonb then raise exception 'Invalid reflection note' using errcode='22023'; end if;
  stamp := (proposed->>'at')::timestamptz;
  if stamp is null or not isfinite(stamp) then raise exception 'Invalid note time' using errcode='22023'; end if;
  select n.note into old_note from circle_private.reflect_notes n where n.owner_id=who and n.kind=domain and n.record_id=source_id and n.id=proposed->>'id';
  if old_note is not null then
   if old_note<>proposed then raise exception 'Saved note identity reused' using errcode='22023'; end if;
  else
   insert into circle_private.reflect_notes values(who,domain,source_id,proposed->>'id',proposed);
   update circle_private.reflect_records r set revision=r.revision+1,main=coalesce(r.main,proposed->>'id')
    where r.owner_id=who and r.kind=domain and r.id=source_id returning * into row;
  end if;
 elsif action='choose' then
  if row.id is null or domain<>'gratitude' or request->>'owner' is distinct from who::text
   or request-array['type','id','owner','kind','revision','noteId','at','notes','requestId']<>'{}'::jsonb
   or coalesce(request->>'requestId','')!~'^[a-f0-9]{64}$' then raise exception 'Invalid reflection choice' using errcode='22023'; end if;
  select * into old_choice from circle_private.reflect_choices c where c.owner_id=who and c.request_id=request->>'requestId';
  if found then
   if old_choice.reviewed_request<>request then raise exception 'Choice identity reused' using errcode='22023'; end if;
   return old_choice.receipt_result;
  end if;
  result := circle_private.reflect_head(row);
  if row.revision is distinct from (request->>'revision')::integer or result->'notes' is distinct from request->'notes' then
   return jsonb_build_object('status','changed','requestId',request->>'requestId','head',result);
  end if;
  if not exists(select 1 from circle_private.reflect_notes n where n.owner_id=who and n.kind=domain and n.record_id=source_id and n.id=request->>'noteId') then raise exception 'Unknown saved note' using errcode='22023'; end if;
  stamp := (request->>'at')::timestamptz;
  if stamp is null or not isfinite(stamp) then raise exception 'Invalid choice time' using errcode='22023'; end if;
  update circle_private.reflect_records r set main=request->>'noteId',revision=r.revision+1
   where r.owner_id=who and r.kind=domain and r.id=source_id returning * into row;
  result := jsonb_build_object('status','resolved','requestId',request->>'requestId','head',circle_private.reflect_head(row));
  insert into circle_private.reflect_choices values(who,request->>'requestId',request,result);
  return result;
 else raise exception 'Unknown reflection operation' using errcode='22023';
 end if;
 return circle_private.reflect_head(row);
end $$;
revoke all on function public.circle_reflect_sync(jsonb) from public,anon,service_role;
grant execute on function public.circle_reflect_sync(jsonb) to authenticated;

-- Constrained, source-selected access for Athena. No drafts or alternate note bodies.
create function public.circle_reflect_evidence(sources jsonb) returns jsonb
language plpgsql security definer set search_path='' as $$
declare who uuid := circle_private.writing_account();
begin
 if jsonb_typeof(sources) is distinct from 'array' or jsonb_array_length(sources)>50
  or exists(select 1 from jsonb_array_elements(sources) s where jsonb_typeof(s) is distinct from 'object'
    or coalesce(s->>'kind','') not in ('feeling','gratitude') or coalesce(s->>'id','')='' or s-array['kind','id']<>'{}'::jsonb)
 then raise exception 'Invalid reflection sources' using errcode='22023'; end if;
 return coalesce((select jsonb_agg(jsonb_build_object('sourceId',r.kind||':'||r.id,'kind',r.kind,
  'evidenceKind','self-reported','at',r.moment->'at','day',r.moment->'day','timeZone',r.moment->'timeZone',
  'revision',r.revision,'value',case when r.kind='feeling' then r.moment->'value' end,
  'note',case when r.kind='feeling' then r.moment->>'note' else coalesce(n.note->>'text','') end) order by r.kind,r.id)
  from circle_private.reflect_records r left join circle_private.reflect_notes n
   on n.owner_id=r.owner_id and n.kind=r.kind and n.record_id=r.id and n.id=r.main
  where r.owner_id=who and exists(select 1 from jsonb_array_elements(sources) s where s->>'kind'=r.kind and s->>'id'=r.id)),'[]'::jsonb);
end $$;
revoke all on function public.circle_reflect_evidence(jsonb) from public,anon,service_role;
grant execute on function public.circle_reflect_evidence(jsonb) to authenticated;
