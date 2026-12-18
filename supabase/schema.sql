-- Ibrahim Tanvir Academic Portfolio & Dynamic CV Schema
-- Hardened for Supabase PostgreSQL 17 + RLS + Free Tier

-- 1. Profile & Singleton Settings
create table if not exists public.profile_settings (
  id text primary key default 'default',
  name text not null,
  initials text not null default 'IT',
  headline text not null,
  affiliation text not null,
  location text not null,
  hometown text not null default '',
  bio text not null,
  career_objective text not null,
  primary_email text not null,
  institutional_email_placeholder text not null default '',
  phone text not null default '',
  avatar_url text not null default '',
  cv_pdf_url text not null default '',
  links jsonb not null default '{}'::jsonb,
  teaching_courses jsonb not null default '[]'::jsonb,
  languages jsonb not null default '[]'::jsonb,
  skills jsonb not null default '[]'::jsonb,
  early_education jsonb not null default '[]'::jsonb,
  academic_references jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

-- 2. Research Interests
create table if not exists public.research_interests (
  id text primary key,
  label text not null,
  short_label text not null,
  description text not null,
  keywords text[] not null default '{}',
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- 3. Publications & Preprints
create table if not exists public.publications (
  id text primary key,
  year integer not null,
  venue_short text not null,
  venue_full text not null,
  venue_category text not null check (venue_category in ('Journal', 'Conference', 'Preprint')),
  title text not null,
  authors text[] not null default '{}',
  highlighted_authors text[] not null default '{}',
  citation_details text not null default '',
  doi text not null default '',
  doi_url text not null default '',
  pdf_url text not null default '',
  code_url text not null default '',
  media_url text not null default '',
  award text not null default '',
  status_note text not null default '',
  abstract text not null default '',
  interest_ids text[] not null default '{}',
  bibtex text not null default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- 4. Education, Research & Industry Timeline
create table if not exists public.timeline_items (
  id text primary key,
  category text not null check (category in ('Education', 'Research', 'Industry', 'Leadership')),
  period text not null,
  title text not null,
  institution text not null,
  location text not null,
  metric text not null default '',
  supervisor text not null default '',
  thesis_placeholder text not null default '',
  coursework_placeholder text not null default '',
  highlights text[] not null default '{}',
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- 5. Honors & Awards
create table if not exists public.honors_awards (
  id text primary key,
  year text not null,
  title text not null,
  organization text not null,
  tag text not null,
  featured boolean not null default false,
  reference_url text not null default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- 6. Leadership & Academic Service
create table if not exists public.leadership_service (
  id text primary key,
  role text not null,
  organization text not null,
  period text not null,
  description text not null,
  is_placeholder boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- 7. Selected Technical Artifacts & Projects
create table if not exists public.technical_artifacts (
  id text primary key,
  title text not null,
  category text not null check (category in ('Research Artifact', 'Applied ML', 'Systems & Web')),
  span text not null default 'standard' check (span in ('wide', 'standard')),
  summary text not null,
  methodology text not null default '',
  stack text[] not null default '{}',
  repo_url text not null default '',
  repo_status text not null default '',
  secondary_url text not null default '',
  secondary_label text not null default '',
  related_paper_id text not null default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- 8. Contact Form Messages (Admin Inbox)
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  affiliation text not null default '',
  subject text not null,
  message text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

-- Ordering indexes
create index if not exists idx_research_interests_sort on public.research_interests (sort_order);
create index if not exists idx_publications_sort on public.publications (sort_order, year desc);
create index if not exists idx_timeline_items_sort on public.timeline_items (sort_order);
create index if not exists idx_honors_awards_sort on public.honors_awards (sort_order);
create index if not exists idx_leadership_service_sort on public.leadership_service (sort_order);
create index if not exists idx_technical_artifacts_sort on public.technical_artifacts (sort_order);
create index if not exists idx_contact_messages_created on public.contact_messages (created_at desc);

-- Enable Row Level Security (RLS)
alter table public.profile_settings enable row level security;
alter table public.research_interests enable row level security;
alter table public.publications enable row level security;
alter table public.timeline_items enable row level security;
alter table public.honors_awards enable row level security;
alter table public.leadership_service enable row level security;
alter table public.technical_artifacts enable row level security;
alter table public.contact_messages enable row level security;

-- Public Read Policies for Portfolio & CV
create policy "Public read profile_settings" on public.profile_settings for select to anon, authenticated using (true);
create policy "Public read research_interests" on public.research_interests for select to anon, authenticated using (true);
create policy "Public read publications" on public.publications for select to anon, authenticated using (true);
create policy "Public read timeline_items" on public.timeline_items for select to anon, authenticated using (true);
create policy "Public read honors_awards" on public.honors_awards for select to anon, authenticated using (true);
create policy "Public read leadership_service" on public.leadership_service for select to anon, authenticated using (true);
create policy "Public read technical_artifacts" on public.technical_artifacts for select to anon, authenticated using (true);

-- Single-Admin Write Policies scoped to verified admin email
create policy "Admin insert profile_settings" on public.profile_settings for insert to authenticated with check (((select auth.jwt()) ->> 'email') = 'ibrahimtanvir680@gmail.com');
create policy "Admin update profile_settings" on public.profile_settings for update to authenticated using (((select auth.jwt()) ->> 'email') = 'ibrahimtanvir680@gmail.com') with check (((select auth.jwt()) ->> 'email') = 'ibrahimtanvir680@gmail.com');
create policy "Admin delete profile_settings" on public.profile_settings for delete to authenticated using (((select auth.jwt()) ->> 'email') = 'ibrahimtanvir680@gmail.com');

create policy "Admin insert research_interests" on public.research_interests for insert to authenticated with check (((select auth.jwt()) ->> 'email') = 'ibrahimtanvir680@gmail.com');
create policy "Admin update research_interests" on public.research_interests for update to authenticated using (((select auth.jwt()) ->> 'email') = 'ibrahimtanvir680@gmail.com') with check (((select auth.jwt()) ->> 'email') = 'ibrahimtanvir680@gmail.com');
create policy "Admin delete research_interests" on public.research_interests for delete to authenticated using (((select auth.jwt()) ->> 'email') = 'ibrahimtanvir680@gmail.com');

create policy "Admin insert publications" on public.publications for insert to authenticated with check (((select auth.jwt()) ->> 'email') = 'ibrahimtanvir680@gmail.com');
create policy "Admin update publications" on public.publications for update to authenticated using (((select auth.jwt()) ->> 'email') = 'ibrahimtanvir680@gmail.com') with check (((select auth.jwt()) ->> 'email') = 'ibrahimtanvir680@gmail.com');
create policy "Admin delete publications" on public.publications for delete to authenticated using (((select auth.jwt()) ->> 'email') = 'ibrahimtanvir680@gmail.com');

create policy "Admin insert timeline_items" on public.timeline_items for insert to authenticated with check (((select auth.jwt()) ->> 'email') = 'ibrahimtanvir680@gmail.com');
create policy "Admin update timeline_items" on public.timeline_items for update to authenticated using (((select auth.jwt()) ->> 'email') = 'ibrahimtanvir680@gmail.com') with check (((select auth.jwt()) ->> 'email') = 'ibrahimtanvir680@gmail.com');
create policy "Admin delete timeline_items" on public.timeline_items for delete to authenticated using (((select auth.jwt()) ->> 'email') = 'ibrahimtanvir680@gmail.com');

create policy "Admin insert honors_awards" on public.honors_awards for insert to authenticated with check (((select auth.jwt()) ->> 'email') = 'ibrahimtanvir680@gmail.com');
create policy "Admin update honors_awards" on public.honors_awards for update to authenticated using (((select auth.jwt()) ->> 'email') = 'ibrahimtanvir680@gmail.com') with check (((select auth.jwt()) ->> 'email') = 'ibrahimtanvir680@gmail.com');
create policy "Admin delete honors_awards" on public.honors_awards for delete to authenticated using (((select auth.jwt()) ->> 'email') = 'ibrahimtanvir680@gmail.com');

create policy "Admin insert leadership_service" on public.leadership_service for insert to authenticated with check (((select auth.jwt()) ->> 'email') = 'ibrahimtanvir680@gmail.com');
create policy "Admin update leadership_service" on public.leadership_service for update to authenticated using (((select auth.jwt()) ->> 'email') = 'ibrahimtanvir680@gmail.com') with check (((select auth.jwt()) ->> 'email') = 'ibrahimtanvir680@gmail.com');
create policy "Admin delete leadership_service" on public.leadership_service for delete to authenticated using (((select auth.jwt()) ->> 'email') = 'ibrahimtanvir680@gmail.com');

create policy "Admin insert technical_artifacts" on public.technical_artifacts for insert to authenticated with check (((select auth.jwt()) ->> 'email') = 'ibrahimtanvir680@gmail.com');
create policy "Admin update technical_artifacts" on public.technical_artifacts for update to authenticated using (((select auth.jwt()) ->> 'email') = 'ibrahimtanvir680@gmail.com') with check (((select auth.jwt()) ->> 'email') = 'ibrahimtanvir680@gmail.com');
create policy "Admin delete technical_artifacts" on public.technical_artifacts for delete to authenticated using (((select auth.jwt()) ->> 'email') = 'ibrahimtanvir680@gmail.com');

-- Contact Messages: validated public insert; single-admin select/update/delete
create policy "Public insert contact_messages" on public.contact_messages for insert to anon, authenticated
  with check (
    char_length(trim(name)) >= 2
    and char_length(trim(email)) >= 5
    and char_length(trim(subject)) >= 3
    and char_length(trim(message)) >= 10
  );
create policy "Admin select contact_messages" on public.contact_messages for select to authenticated using (((select auth.jwt()) ->> 'email') = 'ibrahimtanvir680@gmail.com');
create policy "Admin update contact_messages" on public.contact_messages for update to authenticated using (((select auth.jwt()) ->> 'email') = 'ibrahimtanvir680@gmail.com') with check (((select auth.jwt()) ->> 'email') = 'ibrahimtanvir680@gmail.com');
create policy "Admin delete contact_messages" on public.contact_messages for delete to authenticated using (((select auth.jwt()) ->> 'email') = 'ibrahimtanvir680@gmail.com');

-- Storage Bucket for CV PDF & Portrait Image
insert into storage.buckets (id, name, public)
values ('portfolio-assets', 'portfolio-assets', true)
on conflict (id) do nothing;

create policy "Public read portfolio-assets"
  on storage.objects for select to anon, authenticated
  using (bucket_id = 'portfolio-assets');

create policy "Admin upload portfolio-assets"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'portfolio-assets' and ((select auth.jwt()) ->> 'email') = 'ibrahimtanvir680@gmail.com');

create policy "Admin update portfolio-assets"
  on storage.objects for update to authenticated
  using (bucket_id = 'portfolio-assets' and ((select auth.jwt()) ->> 'email') = 'ibrahimtanvir680@gmail.com')
  with check (bucket_id = 'portfolio-assets' and ((select auth.jwt()) ->> 'email') = 'ibrahimtanvir680@gmail.com');

create policy "Admin delete portfolio-assets"
  on storage.objects for delete to authenticated
  using (bucket_id = 'portfolio-assets' and ((select auth.jwt()) ->> 'email') = 'ibrahimtanvir680@gmail.com');
