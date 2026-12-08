create or replace function circle_private.writing_account() returns uuid
language plpgsql stable set search_path = '' as $$
declare
  who uuid := auth.uid();
  token_session text := auth.jwt()->>'session_id';
begin
  if who is null or auth.role() is distinct from 'authenticated' or token_session is null
      or not pg_catalog.pg_input_is_valid(token_session, 'uuid') then
    raise exception 'An authenticated account is required' using errcode = '42501';
  end if;

  -- A signed access token can outlive sign-out. Its Auth session must still belong to this account.
  if not exists (
    select 1 from auth.sessions s
    join auth.users u on u.id = s.user_id
    where s.id = token_session::uuid and s.user_id = who
      and u.email_confirmed_at is not null
      and (s.not_after is null or s.not_after > now())
  ) then
    raise exception 'An authenticated account is required' using errcode = '42501';
  end if;
  return who;
end $$;
