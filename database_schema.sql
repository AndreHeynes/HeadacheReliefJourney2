-- HeadacheRecovery Platform - Database Schema
-- Run this in your Supabase SQL Editor

-- Enable necessary extensions
create extension if not exists "uuid-ossp";

-- Create enum types
create type user_role as enum ('general', 'diagnosed', 'admin');
create type headache_type as enum ('migraine', 'tension', 'cluster', 'other');
create type program_status as enum ('not_enrolled', 'active', 'completed', 'paused');
create type payment_status as enum ('pending', 'completed', 'failed', 'refunded');

-- User profiles table (extends auth.users)
create table public.user_profiles (
  id uuid references auth.users on delete cascade primary key,
  email text unique not null,
  full_name text,
  role user_role default 'general',
  diagnosed_headache_type headache_type,
  diagnosis_date date,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Journal entries table
create table public.journal_entries (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.user_profiles(id) on delete cascade not null,
  entry_date date not null,
  pain_level integer check (pain_level >= 0 and pain_level <= 10),
  headache_type headache_type,
  triggers text[],
  symptoms text[],
  medications text[],
  duration_hours numeric,
  notes text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Program enrollments table
create table public.program_enrollments (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.user_profiles(id) on delete cascade not null,
  program_name text not null,
  status program_status default 'not_enrolled',
  start_date date,
  completion_date date,
  progress_percentage integer default 0 check (progress_percentage >= 0 and progress_percentage <= 100),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Program progress tracking
create table public.program_progress (
  id uuid default uuid_generate_v4() primary key,
  enrollment_id uuid references public.program_enrollments(id) on delete cascade not null,
  module_name text not null,
  completed_at timestamp with time zone,
  notes text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Payment records table
create table public.payments (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.user_profiles(id) on delete cascade not null,
  stripe_session_id text unique,
  stripe_payment_intent_id text,
  product_type text not null, -- 'journal_premium', 'program_access', etc.
  amount integer not null, -- amount in cents
  currency text default 'usd',
  status payment_status default 'pending',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security
alter table public.user_profiles enable row level security;
alter table public.journal_entries enable row level security;
alter table public.program_enrollments enable row level security;
alter table public.program_progress enable row level security;
alter table public.payments enable row level security;

-- RLS Policies for user_profiles
create policy "Users can view own profile" on public.user_profiles
  for select using (auth.uid() = id);

create policy "Users can update own profile" on public.user_profiles
  for update using (auth.uid() = id);

create policy "Users can insert own profile" on public.user_profiles
  for insert with check (auth.uid() = id);

-- RLS Policies for journal_entries
create policy "Users can view own journal entries" on public.journal_entries
  for select using (auth.uid() = user_id);

create policy "Users can insert own journal entries" on public.journal_entries
  for insert with check (auth.uid() = user_id);

create policy "Users can update own journal entries" on public.journal_entries
  for update using (auth.uid() = user_id);

create policy "Users can delete own journal entries" on public.journal_entries
  for delete using (auth.uid() = user_id);

-- RLS Policies for program_enrollments
create policy "Users can view own enrollments" on public.program_enrollments
  for select using (auth.uid() = user_id);

create policy "Users can insert own enrollments" on public.program_enrollments
  for insert with check (auth.uid() = user_id);

create policy "Users can update own enrollments" on public.program_enrollments
  for update using (auth.uid() = user_id);

-- RLS Policies for program_progress
create policy "Users can view own progress" on public.program_progress
  for select using (
    auth.uid() = (
      select user_id from public.program_enrollments 
      where id = program_progress.enrollment_id
    )
  );

create policy "Users can insert own progress" on public.program_progress
  for insert with check (
    auth.uid() = (
      select user_id from public.program_enrollments 
      where id = program_progress.enrollment_id
    )
  );

-- RLS Policies for payments
create policy "Users can view own payments" on public.payments
  for select using (auth.uid() = user_id);

-- Functions to automatically update timestamps
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = timezone('utc'::text, now());
  return new;
end;
$$ language plpgsql;

-- Create triggers for updated_at
create trigger handle_user_profiles_updated_at
  before update on public.user_profiles
  for each row execute function public.handle_updated_at();

create trigger handle_journal_entries_updated_at
  before update on public.journal_entries
  for each row execute function public.handle_updated_at();

create trigger handle_program_enrollments_updated_at
  before update on public.program_enrollments
  for each row execute function public.handle_updated_at();

create trigger handle_payments_updated_at
  before update on public.payments
  for each row execute function public.handle_updated_at();