-- OMNIAPATH Logs v2 — schema + RLS + trigger
-- 在 Supabase SQL Editor 里运行本文件(seed 在 supabase/seed.sql)。

-- ── 表结构 ────────────────────────────────────────────────
create table profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  name        text not null,
  age         int,
  program     text,
  is_admin    boolean not null default false,
  created_at  timestamptz not null default now()
);

create table projects (
  id              uuid primary key default gen_random_uuid(),
  student_id      uuid not null references profiles(id) on delete cascade,
  name            text not null,
  tagline         text,
  problem         text,
  validation      text,
  solution        text,
  mvp             text,
  business_model  text,
  outcomes        jsonb not null default '[]',
  learnings       text,
  created_at      timestamptz not null default now()
);

create table log_entries (
  id          uuid primary key default gen_random_uuid(),
  student_id  uuid not null references profiles(id) on delete cascade,
  project_id  uuid references projects(id) on delete set null,
  type        text not null check (type in ('idea','progress','iterate','milestone','review')),
  text        text not null,
  metrics     jsonb not null default '[]',
  day         text,
  media       jsonb not null default '[]',       -- Phase 2 多媒体(视频/访谈);本次只留字段,不做上传
  visibility  text not null default 'private',   -- Phase 2 opt-in public 预留;本次恒为 'private'
  created_at  timestamptz not null default now()
);
create index on log_entries (student_id, created_at desc);

-- ── RLS(隔离的核心,务必开启)────────────────────────────
alter table profiles     enable row level security;
alter table projects     enable row level security;
alter table log_entries  enable row level security;

create policy "own profile read"   on profiles for select using (auth.uid() = id);
create policy "own profile update" on profiles for update using (auth.uid() = id);

create policy "own projects" on projects
  for all using (auth.uid() = student_id) with check (auth.uid() = student_id);

create policy "own entries" on log_entries
  for all using (auth.uid() = student_id) with check (auth.uid() = student_id);

-- 这组策略同时实现:① 每个学生只见自己的数据;② "还没到 public" 在数据层就被兜住。

-- ── 新用户自动建档触发器 ──────────────────────────────────
create or replace function handle_new_user()
returns trigger language plpgsql security definer as $$
begin
  insert into public.profiles (id, name)
  values (new.id, coalesce(new.raw_user_meta_data->>'name', split_part(new.email, '@', 1)));
  return new;
end; $$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function handle_new_user();
