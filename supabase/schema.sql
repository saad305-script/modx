create table if not exists public.tools (
 id uuid primary key default gen_random_uuid(), name text not null, slug text not null unique,
 name_en text, description text not null, description_en text, category text not null,
 official_url text not null, logo_url text, tutorial text, tutorial_en text, tiktok_url text,
 published boolean not null default false, created_at timestamptz not null default now()
);
alter table public.tools enable row level security;
create policy "Public read published tools" on public.tools for select using (published=true);
-- لا تضف صلاحيات كتابة عامة. يجب بناء دخول للمشرف وعمليات كتابة محمية على الخادم قبل تفعيل لوحة الإدارة.
