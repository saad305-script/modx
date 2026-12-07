create table if not exists public.admin_users (
 user_id uuid primary key references auth.users(id) on delete cascade,
 created_at timestamptz not null default now()
);
create table if not exists public.tools (
 id uuid primary key default gen_random_uuid(), name text not null, slug text not null unique,
 name_en text, description text not null, description_en text, category text not null,
 official_url text not null, logo_url text, tutorial text, tutorial_en text, tiktok_url text,
 published boolean not null default false, created_at timestamptz not null default now()
);
alter table public.admin_users enable row level security;
alter table public.tools enable row level security;
create policy "Admins can read own admin record" on public.admin_users for select to authenticated using (auth.uid()=user_id);
create policy "Public can read published tools" on public.tools for select using (published=true);
create policy "Admins can insert tools" on public.tools for insert to authenticated with check (exists(select 1 from public.admin_users a where a.user_id=auth.uid()));
create policy "Admins can update tools" on public.tools for update to authenticated using (exists(select 1 from public.admin_users a where a.user_id=auth.uid())) with check (exists(select 1 from public.admin_users a where a.user_id=auth.uid()));
create policy "Admins can delete tools" on public.tools for delete to authenticated using (exists(select 1 from public.admin_users a where a.user_id=auth.uid()));

-- بعد إنشاء مستخدمك من Supabase Authentication > Users، انسخ UUID الخاص به ونفّذ:
-- insert into public.admin_users(user_id) values ('ضع-UUID-المستخدم-هنا');
