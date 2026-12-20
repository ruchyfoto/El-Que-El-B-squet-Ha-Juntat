-- Plans compartits: només els dos comptes de pp_allowed poden llegir i afegir plans.
-- Executa-ho una vegada al projecte d'aquesta app, després de supabase.sql.
begin;
create table public.pp_plans (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 1 and 100 and title ~ '[^[:space:]]'),
  notes text check (char_length(notes) <= 500),
  ts timestamptz not null default now()
);
alter table public.pp_plans enable row level security;
revoke all on table public.pp_plans from public, anon, authenticated;
grant select on table public.pp_plans to authenticated;
grant insert (title, notes) on table public.pp_plans to authenticated;
create policy pp_plans_read on public.pp_plans for select to authenticated
  using ((select public.pp_is_member()));
create policy pp_plans_add on public.pp_plans for insert to authenticated
  with check ((select public.pp_is_member()));
alter publication supabase_realtime add table public.pp_plans;
commit;
