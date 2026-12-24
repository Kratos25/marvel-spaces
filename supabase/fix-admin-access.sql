-- =====================================================================
-- Fix: "This account doesn't have admin access"
-- Run once in Supabase → SQL Editor. Safe to re-run.
-- Gives the website's database roles explicit access to the tables
-- (row-level security policies still decide which rows each can see).
-- =====================================================================

grant usage on schema public to anon, authenticated;

grant select on public.admins to authenticated;
grant select on public.properties, public.sliders to anon, authenticated;
grant insert, update, delete on public.properties, public.sliders to authenticated;
grant insert on public.enquiries to anon, authenticated;
grant select, update, delete on public.enquiries to authenticated;

-- Admin check used by the sign-in code. Runs with owner rights, so it
-- works even if row-level security on public.admins blocks a direct read.
create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

-- Make the API pick up the changes straight away
notify pgrst, 'reload schema';

-- Check: every user, and whether they are an admin
select u.email, u.id, exists (select 1 from public.admins a where a.user_id = u.id) as is_admin
from auth.users u
order by u.created_at;
