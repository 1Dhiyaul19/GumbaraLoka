-- ============================================================================
-- GUMBARA LOKA - SETUP DATABASE CLOUD ONLINE (SUPABASE)
-- Jalankan seluruh skrip ini 1x di Supabase Dashboard -> SQL Editor -> Run
-- ============================================================================

create table if not exists public.gl_players (
  username text primary key,
  full_name text not null,
  display_name text not null,
  email text,
  pass_demo text not null,
  league_locality text default 'Lokal',
  server_group text default 'Wening-01',
  avatar jsonb,
  data jsonb default '{}'::jsonb,
  summary jsonb default '{}'::jsonb,
  created_at timestamptz default now(),
  last_seen timestamptz default now()
);

create table if not exists public.gl_reset_requests (
  id text primary key,
  identifier text not null,
  matched_username text,
  full_name text,
  email text,
  note text,
  status text default 'pending',
  temp_password text,
  created_at timestamptz default now(),
  resolved_at timestamptz
);

create table if not exists public.gl_app_config (
  config_key text primary key,
  config_value jsonb default '{}'::jsonb,
  updated_at timestamptz default now()
);

-- Aktifkan RLS & izin baca/tulis untuk aplikasi web kelas (anon key)
alter table public.gl_players enable row level security;
alter table public.gl_reset_requests enable row level security;
alter table public.gl_app_config enable row level security;

drop policy if exists "gl_players_all" on public.gl_players;
create policy "gl_players_all" on public.gl_players for all using (true) with check (true);

drop policy if exists "gl_reset_requests_all" on public.gl_reset_requests;
create policy "gl_reset_requests_all" on public.gl_reset_requests for all using (true) with check (true);

drop policy if exists "gl_app_config_all" on public.gl_app_config;
create policy "gl_app_config_all" on public.gl_app_config for all using (true) with check (true);
