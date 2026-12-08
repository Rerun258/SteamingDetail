-- 1. Who is an admin
create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.admins enable row level security;

-- A logged-in user can see only their own row (this is what the login check uses).
-- There are deliberately NO insert/update/delete policies: admins can only be
-- added from the Supabase SQL editor, never from the website.
drop policy if exists "read own admin row" on public.admins;
create policy "read own admin row"
  on public.admins for select
  to authenticated
  using (user_id = auth.uid());

-- 2. Helper used by storage (and future table) policies
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

-- 3. Public bucket for website photos (anyone can view via URL, only admins write)
insert into storage.buckets (id, name, public)
values ('site-images', 'site-images', true)
on conflict (id) do nothing;

drop policy if exists "admins list site images" on storage.objects;
create policy "admins list site images"
  on storage.objects for select
  to authenticated
  using (bucket_id = 'site-images' and public.is_admin());

drop policy if exists "admins upload site images" on storage.objects;
create policy "admins upload site images"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'site-images' and public.is_admin());

drop policy if exists "admins update site images" on storage.objects;
create policy "admins update site images"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'site-images' and public.is_admin());

drop policy if exists "admins delete site images" on storage.objects;
create policy "admins delete site images"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'site-images' and public.is_admin());

-- 4. After you create your user in Authentication -> Users, run this once
--    (replace the email), either here or in the SQL editor:
--
-- insert into public.admins (user_id)
-- select id from auth.users where email = 'you@example.com';
