-- ============================================================
-- Portfolio & PromptToProd Studio — Supabase Schema + RLS
-- Run this once in your Supabase SQL Editor
-- ============================================================

-- 1. Projects table (mirrors src/data/portfolio.ts -> Project)
create table if not exists public.projects (
  id text primary key,
  title text not null,
  category text not null check (category in ('Automatización & IA', 'Video & Plugins', 'Apps & Web')),
  tagline text not null,
  problem text not null,
  solution text not null,
  metrics text,
  tags text[] not null default '{}',
  status text not null check (status in ('En producción', 'En desarrollo', 'Prototipo')),
  featured boolean not null default false,
  span text not null default 'md:col-span-1' check (span in ('md:col-span-2', 'md:col-span-1')),
  github_url text,
  demo_url text,
  youtube_url text,
  repo_status text default 'public' check (repo_status in ('public', 'private', 'coming_soon')),
  co_author jsonb,
  media jsonb,
  abstract_visual jsonb not null default '{"type":"web-remaster","accentColor":"#10B981"}'::jsonb,
  translations jsonb not null default '{}'::jsonb,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Collaborations table (mirrors src/data/portfolio.ts -> Collaboration)
create table if not exists public.collaborations (
  id text primary key,
  title text not null,
  entity text not null,
  role text not null,
  period text not null,
  summary text not null,
  my_contribution text not null,
  team jsonb default '[]'::jsonb,
  tags text[] not null default '{}',
  project_url text,
  project_url_label text,
  image_url text,
  blog_slug text,
  translations jsonb not null default '{}'::jsonb,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3. Grant schema & table privileges + Enable Row Level Security (RLS)
grant usage on schema public to anon, authenticated;
grant select on table public.projects, public.collaborations to anon, authenticated;
grant insert, update, delete on table public.projects, public.collaborations to authenticated;

alter table public.projects enable row level security;
alter table public.collaborations enable row level security;

-- Public read access for portfolio visitors
create policy "Public can read projects"
  on public.projects for select
  using (true);

create policy "Public can read collaborations"
  on public.collaborations for select
  using (true);

-- Authenticated admin write access
create policy "Authenticated users can insert projects"
  on public.projects for insert
  to authenticated
  with check (true);

create policy "Authenticated users can update projects"
  on public.projects for update
  to authenticated
  using (true)
  with check (true);

create policy "Authenticated users can delete projects"
  on public.projects for delete
  to authenticated
  using (true);

create policy "Authenticated users can insert collaborations"
  on public.collaborations for insert
  to authenticated
  with check (true);

create policy "Authenticated users can update collaborations"
  on public.collaborations for update
  to authenticated
  using (true)
  with check (true);

create policy "Authenticated users can delete collaborations"
  on public.collaborations for delete
  to authenticated
  using (true);

-- 4. Storage bucket for project/collaboration images
insert into storage.buckets (id, name, public)
values ('portfolio-media', 'portfolio-media', true)
on conflict (id) do nothing;

create policy "Public can view portfolio media"
  on storage.objects for select
  using (bucket_id = 'portfolio-media');

create policy "Authenticated users can upload portfolio media"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'portfolio-media');

create policy "Authenticated users can update portfolio media"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'portfolio-media');

create policy "Authenticated users can delete portfolio media"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'portfolio-media');
