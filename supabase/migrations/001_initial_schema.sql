create extension if not exists pgcrypto;

create table if not exists public.releases (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  cover_url text,
  release_date date,
  story text,
  spotify_url text,
  apple_url text,
  youtube_url text,
  created_at timestamptz default now()
);

create table if not exists public.listening_room_items (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  audio_preview_url text,
  image_url text,
  active boolean default true,
  created_at timestamptz default now()
);

create table if not exists public.fan_emails (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  source text default 'listening_room',
  created_at timestamptz default now()
);

create table if not exists public.journal_posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  excerpt text,
  content text,
  cover_url text,
  published boolean default false,
  created_at timestamptz default now()
);

create table if not exists public.tour_dates (
  id uuid primary key default gen_random_uuid(),
  city text,
  venue text,
  event_date timestamptz,
  ticket_url text,
  created_at timestamptz default now()
);

create table if not exists public.store_items (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  image_url text,
  price numeric,
  external_url text,
  status text default 'coming_soon',
  created_at timestamptz default now()
);

create table if not exists public.booking_requests (
  id uuid primary key default gen_random_uuid(),
  name text,
  email text,
  company text,
  event_type text,
  budget text,
  message text,
  created_at timestamptz default now()
);

alter table public.releases enable row level security;
alter table public.listening_room_items enable row level security;
alter table public.fan_emails enable row level security;
alter table public.journal_posts enable row level security;
alter table public.tour_dates enable row level security;
alter table public.store_items enable row level security;
alter table public.booking_requests enable row level security;

drop policy if exists "Public can read releases" on public.releases;
create policy "Public can read releases" on public.releases for select to anon, authenticated using (true);

drop policy if exists "Public can read active listening room items" on public.listening_room_items;
create policy "Public can read active listening room items" on public.listening_room_items for select to anon, authenticated using (active = true);

drop policy if exists "Public can read published journal posts" on public.journal_posts;
create policy "Public can read published journal posts" on public.journal_posts for select to anon, authenticated using (published = true);

drop policy if exists "Public can read tour dates" on public.tour_dates;
create policy "Public can read tour dates" on public.tour_dates for select to anon, authenticated using (true);

drop policy if exists "Public can read store items" on public.store_items;
create policy "Public can read store items" on public.store_items for select to anon, authenticated using (true);

drop policy if exists "Public can insert fan emails" on public.fan_emails;
create policy "Public can insert fan emails" on public.fan_emails for insert to anon, authenticated with check (email is not null);

drop policy if exists "Public can insert booking requests" on public.booking_requests;
create policy "Public can insert booking requests" on public.booking_requests for insert to anon, authenticated with check (email is not null);

drop policy if exists "Authenticated admins manage releases" on public.releases;
create policy "Authenticated admins manage releases" on public.releases for all to authenticated using (true) with check (true);

drop policy if exists "Authenticated admins manage listening room" on public.listening_room_items;
create policy "Authenticated admins manage listening room" on public.listening_room_items for all to authenticated using (true) with check (true);

drop policy if exists "Authenticated admins manage fan emails" on public.fan_emails;
create policy "Authenticated admins manage fan emails" on public.fan_emails for all to authenticated using (true) with check (true);

drop policy if exists "Authenticated admins manage journal" on public.journal_posts;
create policy "Authenticated admins manage journal" on public.journal_posts for all to authenticated using (true) with check (true);

drop policy if exists "Authenticated admins manage tour dates" on public.tour_dates;
create policy "Authenticated admins manage tour dates" on public.tour_dates for all to authenticated using (true) with check (true);

drop policy if exists "Authenticated admins manage store items" on public.store_items;
create policy "Authenticated admins manage store items" on public.store_items for all to authenticated using (true) with check (true);

drop policy if exists "Authenticated admins manage bookings" on public.booking_requests;
create policy "Authenticated admins manage bookings" on public.booking_requests for all to authenticated using (true) with check (true);

create index if not exists journal_posts_slug_idx on public.journal_posts (slug);
create index if not exists journal_posts_published_idx on public.journal_posts (published);
create index if not exists tour_dates_event_date_idx on public.tour_dates (event_date);
create index if not exists fan_emails_email_idx on public.fan_emails (email);
