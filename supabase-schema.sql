create extension if not exists pgcrypto;
create table if not exists public.leads (
 id uuid primary key default gen_random_uuid(),
 email text not null,
 company text,
 role text,
 spend_band text,
 public_report jsonb not null,
 created_at timestamptz not null default now()
);
create index if not exists leads_created_at_idx on public.leads(created_at desc);
-- Keep RLS enabled and do not expose this table through anon/authenticated roles.
alter table public.leads enable row level security;
