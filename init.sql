-- init.sql: Supabase schema for Budget Advisor
-- Creates transactions table, indexes, RLS policies, and sample data

-- Enable pgcrypto for gen_random_uuid()
create extension if not exists "pgcrypto";

-- Transactions table
create table if not exists public.transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid,
  amount numeric(12,2) not null,
  currency text default 'USD',
  category text,
  note text,
  created_at timestamptz default now()
);

create index if not exists transactions_created_at_idx on public.transactions (created_at desc);
create index if not exists transactions_user_id_idx on public.transactions (user_id);

-- Enable Row Level Security and policies
alter table public.transactions enable row level security;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename = 'transactions'
      AND policyname = 'transactions_auth_user_manage_own'
  ) THEN
    CREATE POLICY "transactions_auth_user_manage_own" ON public.transactions
      FOR ALL
      USING (auth.uid() = user_id)
      WITH CHECK (auth.uid() = user_id);
  END IF;
END$$;

-- Sample seed data (example user id values)
insert into public.transactions (user_id, amount, currency, category, note)
values
  ('00000000-0000-0000-0000-000000000001', 12.34, 'USD', 'Food', 'Lunch'),
  ('00000000-0000-0000-0000-000000000001', 45.00, 'USD', 'Transport', 'Taxi')
on conflict do nothing;

-- Optional: create a simple categories table (uncomment if desired)
-- create table if not exists public.categories (
--   id uuid primary key default gen_random_uuid(),
--   name text not null unique
-- );
