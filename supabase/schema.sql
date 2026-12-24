-- =====================================================================
-- Marvel Spaces — database schema
-- Run this whole file once in Supabase → SQL Editor. Safe to re-run.
-- =====================================================================

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------
-- Helpers
-- ---------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------------------------------------------------------------------
-- Admins (users listed here can manage content)
-- ---------------------------------------------------------------------
create table if not exists public.admins (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.admins enable row level security;

drop policy if exists "admins read own row" on public.admins;
create policy "admins read own row" on public.admins
  for select to authenticated using (user_id = auth.uid());

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

-- ---------------------------------------------------------------------
-- Properties (apartments, plots, villas, commercial, townships)
-- ---------------------------------------------------------------------
create table if not exists public.properties (
  id              uuid primary key default gen_random_uuid(),
  slug            text not null unique,
  title           text not null,
  location        text not null default '',
  category        text not null default 'residential_plots'
                  check (category in ('residential_apartments','residential_plots','villas_row_houses','commercial','integrated_townships')),
  configuration   text,                         -- e.g. "Luxurious 2BHK & 3BHK"
  description     text,
  total_price     numeric(14,2),                -- null = price on request
  price_per_sqft  numeric(10,2),
  plot_dimensions text,                         -- e.g. "28m (L) × 29m (W)"
  area            text,                         -- e.g. "11 Gunta (8,800 SQFT)"
  road_frontage   text,                         -- e.g. "7.5m Internal Road"
  inclusions      text[] not null default '{}',
  highlights      jsonb  not null default '[]'::jsonb,  -- [{ "title": "", "description": "" }]
  cover_image     text,
  gallery         text[] not null default '{}',
  is_featured     boolean not null default false,
  is_published    boolean not null default true,
  availability    text not null default 'available' check (availability in ('available','booked','sold')),
  sort_order      integer not null default 0,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);
create index if not exists properties_listing_idx on public.properties (is_published, category, sort_order);

drop trigger if exists properties_updated_at on public.properties;
create trigger properties_updated_at before update on public.properties
  for each row execute function public.set_updated_at();

alter table public.properties enable row level security;

drop policy if exists "properties public read" on public.properties;
create policy "properties public read" on public.properties
  for select to anon, authenticated using (is_published or public.is_admin());
drop policy if exists "properties admin insert" on public.properties;
create policy "properties admin insert" on public.properties
  for insert to authenticated with check (public.is_admin());
drop policy if exists "properties admin update" on public.properties;
create policy "properties admin update" on public.properties
  for update to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "properties admin delete" on public.properties;
create policy "properties admin delete" on public.properties
  for delete to authenticated using (public.is_admin());

-- ---------------------------------------------------------------------
-- Homepage slider
-- ---------------------------------------------------------------------
create table if not exists public.sliders (
  id              uuid primary key default gen_random_uuid(),
  tagline         text,
  title           text not null,
  description     text,
  image_url       text,
  primary_label   text default 'Explore properties',
  primary_href    text default '/properties',
  secondary_label text default 'Contact us',
  secondary_href  text default '/contact',
  sort_order      integer not null default 0,
  is_active       boolean not null default true,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

drop trigger if exists sliders_updated_at on public.sliders;
create trigger sliders_updated_at before update on public.sliders
  for each row execute function public.set_updated_at();

alter table public.sliders enable row level security;

drop policy if exists "sliders public read" on public.sliders;
create policy "sliders public read" on public.sliders
  for select to anon, authenticated using (is_active or public.is_admin());
drop policy if exists "sliders admin insert" on public.sliders;
create policy "sliders admin insert" on public.sliders
  for insert to authenticated with check (public.is_admin());
drop policy if exists "sliders admin update" on public.sliders;
create policy "sliders admin update" on public.sliders
  for update to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "sliders admin delete" on public.sliders;
create policy "sliders admin delete" on public.sliders
  for delete to authenticated using (public.is_admin());

-- ---------------------------------------------------------------------
-- Enquiries (anyone can submit, only admins can read/manage)
-- ---------------------------------------------------------------------
create table if not exists public.enquiries (
  id                   uuid primary key default gen_random_uuid(),
  first_name           text not null,
  last_name            text,
  email                text,
  phone                text not null,
  plot_preference      text,
  preferred_visit_date date,
  message              text,
  property_id          uuid references public.properties (id) on delete set null,
  -- copy of the property's details, filled by trigger (see migrations/002)
  property_title          text,
  property_slug           text,
  property_location       text,
  property_configuration  text,
  property_area           text,
  property_total_price    numeric(14,2),
  property_price_per_sqft numeric(10,2),
  source               text not null default 'contact_page',
  status               text not null default 'new' check (status in ('new','contacted','closed')),
  created_at           timestamptz not null default now(),
  updated_at           timestamptz not null default now()
);
create index if not exists enquiries_status_idx on public.enquiries (status, created_at desc);

drop trigger if exists enquiries_updated_at on public.enquiries;
create trigger enquiries_updated_at before update on public.enquiries
  for each row execute function public.set_updated_at();

alter table public.enquiries enable row level security;

drop policy if exists "enquiries public insert" on public.enquiries;
create policy "enquiries public insert" on public.enquiries
  for insert to anon, authenticated with check (status = 'new');
drop policy if exists "enquiries admin read" on public.enquiries;
create policy "enquiries admin read" on public.enquiries
  for select to authenticated using (public.is_admin());
drop policy if exists "enquiries admin update" on public.enquiries;
create policy "enquiries admin update" on public.enquiries
  for update to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "enquiries admin delete" on public.enquiries;
create policy "enquiries admin delete" on public.enquiries
  for delete to authenticated using (public.is_admin());

-- ---------------------------------------------------------------------
-- Table permissions (RLS policies above still filter the rows)
-- ---------------------------------------------------------------------
grant usage on schema public to anon, authenticated;
grant select on public.admins to authenticated;
grant select on public.properties, public.sliders to anon, authenticated;
grant insert, update, delete on public.properties, public.sliders to authenticated;
grant insert on public.enquiries to anon, authenticated;
grant select, update, delete on public.enquiries to authenticated;
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

-- ---------------------------------------------------------------------
-- Storage bucket for uploaded images (public read, admin write)
-- ---------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 5242880, array['image/jpeg','image/png','image/webp','image/avif'])
on conflict (id) do nothing;

drop policy if exists "media public read" on storage.objects;
create policy "media public read" on storage.objects
  for select using (bucket_id = 'media');
drop policy if exists "media admin insert" on storage.objects;
create policy "media admin insert" on storage.objects
  for insert to authenticated with check (bucket_id = 'media' and public.is_admin());
drop policy if exists "media admin update" on storage.objects;
create policy "media admin update" on storage.objects
  for update to authenticated using (bucket_id = 'media' and public.is_admin());
drop policy if exists "media admin delete" on storage.objects;
create policy "media admin delete" on storage.objects
  for delete to authenticated using (bucket_id = 'media' and public.is_admin());

-- ---------------------------------------------------------------------
-- Property details on enquiries + availability (same as migrations/002)
-- ---------------------------------------------------------------------
-- 1. Availability on properties ----------------------------------------
alter table public.properties
  add column if not exists availability text not null default 'available';

do $$ begin
  alter table public.properties
    add constraint properties_availability_check check (availability in ('available','booked','sold'));
exception when duplicate_object then null; end $$;

-- 2. Copy of the property's details on each enquiry --------------------
-- Kept even if the property is later edited or deleted.
alter table public.enquiries
  add column if not exists property_title          text,
  add column if not exists property_slug           text,
  add column if not exists property_location       text,
  add column if not exists property_configuration  text,
  add column if not exists property_area           text,
  add column if not exists property_total_price    numeric(14,2),
  add column if not exists property_price_per_sqft numeric(10,2);

-- Filled by the database from the properties table, so a visitor can't
-- send made-up property details.
create or replace function public.enquiry_fill_property()
returns trigger language plpgsql security definer set search_path = public as $$
declare p public.properties%rowtype;
begin
  if tg_op = 'UPDATE' and old.property_title is not null
     and (new.property_id is null or new.property_id = old.property_id) then
    -- Keep the stored copy: the property is unchanged, or it was deleted
    -- (deleting a property sets property_id to null on its enquiries).
    new.property_title := old.property_title;
    new.property_slug := old.property_slug;
    new.property_location := old.property_location;
    new.property_configuration := old.property_configuration;
    new.property_area := old.property_area;
    new.property_total_price := old.property_total_price;
    new.property_price_per_sqft := old.property_price_per_sqft;
    return new;
  end if;

  if new.property_id is null then
    new.property_title := null; new.property_slug := null; new.property_location := null;
    new.property_configuration := null; new.property_area := null;
    new.property_total_price := null; new.property_price_per_sqft := null;
    return new;
  end if;

  select * into p from public.properties where id = new.property_id;
  new.property_title := p.title;
  new.property_slug := p.slug;
  new.property_location := nullif(p.location, '');
  new.property_configuration := p.configuration;
  new.property_area := p.area;
  new.property_total_price := p.total_price;
  new.property_price_per_sqft := p.price_per_sqft;
  return new;
end;
$$;

drop trigger if exists enquiries_fill_property on public.enquiries;
create trigger enquiries_fill_property
  before insert or update on public.enquiries
  for each row execute function public.enquiry_fill_property();

-- Fill in details for enquiries received before this update
-- (the trigger copies them from the linked property)
update public.enquiries set property_id = property_id
where property_id is not null and property_title is null;

-- 4. Digits-only copy of the phone number, so "9876543210" finds "+91 98765 43210"
alter table public.enquiries
  add column if not exists phone_digits text generated always as (regexp_replace(phone, '\D', '', 'g')) stored;

-- 3. Faster admin search -----------------------------------------------
create index if not exists enquiries_created_idx on public.enquiries (created_at desc);

notify pgrst, 'reload schema';
