-- Run this in the Supabase SQL Editor (Dashboard → SQL → New query) if you are not using the CLI.

create table if not exists public.contact_leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  company text,
  phone text,
  service text,
  message text not null
);

create index if not exists contact_leads_created_at_idx on public.contact_leads (created_at desc);

alter table public.contact_leads enable row level security;

-- No policies: only the service role (used by your API route) can access this table.

comment on table public.contact_leads is 'Website contact form submissions';
