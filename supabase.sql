-- GiziWise AI — schema Supabase (PostgreSQL)
-- Jalankan sekali di SQL Editor project Supabase Anda.

create table if not exists public.meals (
  id bigint generated always as identity primary key,
  device_id text not null,
  kalori int,
  skor int,
  ringkasan text,
  created_at timestamptz not null default now()
);

create index if not exists meals_device_id_idx on public.meals (device_id);
create index if not exists meals_created_at_idx on public.meals (created_at desc);

-- API memakai SERVICE_ROLE key (bypass RLS). Data tidak dibuka ke anon/public.
alter table public.meals enable row level security;

comment on table public.meals is 'Jejak hasil analisis AI GiziWise per perangkat (device_id)';
