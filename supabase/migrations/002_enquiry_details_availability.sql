-- =====================================================================
-- Update 03: property details on enquiries + property availability
-- Run once in Supabase → SQL Editor, after schema.sql. Safe to re-run.
-- =====================================================================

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
