-- Ayuda Colombia - Acopios Verificados
-- Base de datos inicial para reportar, consultar y verificar puntos de ayuda.
--
-- Reglas de seguridad de producto:
-- - No se modelan personas desaparecidas.
-- - No se almacenan fotos ni archivos multimedia.
-- - No se deben guardar datos personales sensibles de victimas.
-- - Todo punto comunitario nace como no_verificado.
-- - Tres confirmaciones positivas elevan el punto a verificado_comunidad.
-- - La vista locations_with_display_status muestra desactualizado al pasar
--   48 horas sin confirmacion.

create extension if not exists pgcrypto;

do $$
begin
  create type public.location_category as enum (
    'puntos_de_acopio',
    'albergues',
    'comedores_comunitarios',
    'centros_medicos',
    'transporte_solidario',
    'voluntarios_logisticos',
    'fundaciones_organizaciones',
    'lineas_de_atencion',
    'donaciones_oficiales',
    'necesidades_urgentes_por_zona',
    'otros_servicios_de_apoyo'
  );
exception
  when duplicate_object then null;
end $$;

do $$
begin
  create type public.verification_status as enum (
    'no_verificado',
    'verificado_1',
    'verificado_2',
    'verificado_comunidad',
    'verificado_oficial',
    'desactualizado',
    'cerrado',
    'en_disputa',
    'rechazado'
  );
exception
  when duplicate_object then null;
end $$;

do $$
begin
  create type public.location_source_kind as enum (
    'comunitario',
    'oficial',
    'aliado'
  );
exception
  when duplicate_object then null;
end $$;

do $$
begin
  create type public.confirmation_outcome as enum (
    'activo',
    'cerrado',
    'informacion_incorrecta',
    'en_disputa'
  );
exception
  when duplicate_object then null;
end $$;

do $$
begin
  create type public.report_reason as enum (
    'informacion_incorrecta',
    'cerrado',
    'duplicado',
    'riesgo_seguridad',
    'datos_sensibles',
    'otro'
  );
exception
  when duplicate_object then null;
end $$;

do $$
begin
  create type public.report_status as enum (
    'pendiente',
    'en_revision',
    'resuelto',
    'rechazado'
  );
exception
  when duplicate_object then null;
end $$;

do $$
begin
  create type public.comment_moderation_status as enum (
    'pendiente',
    'publicado',
    'oculto',
    'rechazado'
  );
exception
  when duplicate_object then null;
end $$;

do $$
begin
  create type public.official_link_source_kind as enum (
    'gobierno',
    'organizacion_humanitaria',
    'fundacion',
    'medio_oficial',
    'otro'
  );
exception
  when duplicate_object then null;
end $$;

create table if not exists public.locations (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category public.location_category not null,
  verification_status public.verification_status not null default 'no_verificado',
  source_kind public.location_source_kind not null default 'comunitario',
  description text,
  address_text text not null,
  department text not null,
  municipality text not null,
  neighborhood text,
  latitude numeric(9, 6),
  longitude numeric(9, 6),
  schedule text,
  needs text[] not null default '{}',
  public_contact text,
  confirmation_count integer not null default 0,
  last_confirmed_at timestamptz,
  created_by_user_id uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  closed_at timestamptz,

  constraint locations_title_not_blank check (length(btrim(title)) > 0),
  constraint locations_address_not_blank check (length(btrim(address_text)) > 0),
  constraint locations_department_not_blank check (length(btrim(department)) > 0),
  constraint locations_municipality_not_blank check (length(btrim(municipality)) > 0),
  constraint locations_latitude_range check (latitude is null or latitude between -90 and 90),
  constraint locations_longitude_range check (longitude is null or longitude between -180 and 180),
  constraint locations_coordinates_pair check (
    (latitude is null and longitude is null)
    or (latitude is not null and longitude is not null)
  ),
  constraint locations_confirmation_count_non_negative check (confirmation_count >= 0)
);

comment on table public.locations is
  'Puntos de ayuda comunitarios u oficiales. No almacena desaparecidos, fotos ni datos sensibles de victimas.';
comment on column public.locations.public_contact is
  'Solo contacto publico institucional o general. No guardar datos sensibles de victimas.';

create table if not exists public.confirmations (
  id uuid primary key default gen_random_uuid(),
  location_id uuid not null references public.locations(id) on delete cascade,
  outcome public.confirmation_outcome not null default 'activo',
  notes text,
  created_by_user_id uuid references auth.users(id) on delete set null,
  confirmed_at timestamptz not null default now(),
  created_at timestamptz not null default now(),

  constraint confirmations_notes_length check (notes is null or length(notes) <= 1000)
);

comment on table public.confirmations is
  'Confirmaciones comunitarias. Solo outcome activo cuenta para verificacion comunitaria.';

create table if not exists public.reports (
  id uuid primary key default gen_random_uuid(),
  location_id uuid not null references public.locations(id) on delete cascade,
  reason public.report_reason not null,
  status public.report_status not null default 'pendiente',
  details text,
  created_by_user_id uuid references auth.users(id) on delete set null,
  reviewed_by_user_id uuid references auth.users(id) on delete set null,
  reviewed_at timestamptz,
  created_at timestamptz not null default now(),

  constraint reports_details_length check (details is null or length(details) <= 1500)
);

comment on table public.reports is
  'Reportes para datos incorrectos, puntos cerrados, duplicados o contenido sensible.';

create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  location_id uuid not null references public.locations(id) on delete cascade,
  body text not null,
  moderation_status public.comment_moderation_status not null default 'pendiente',
  created_by_user_id uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint comments_body_not_blank check (length(btrim(body)) > 0),
  constraint comments_body_length check (length(body) <= 2000)
);

comment on table public.comments is
  'Comentarios publicos moderados sobre un punto de ayuda. No usar para datos sensibles.';

create table if not exists public.official_links (
  id uuid primary key default gen_random_uuid(),
  location_id uuid not null references public.locations(id) on delete cascade,
  title text not null,
  url text not null,
  source_kind public.official_link_source_kind not null,
  organization_name text,
  verified_at timestamptz not null default now(),
  created_by_user_id uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),

  constraint official_links_title_not_blank check (length(btrim(title)) > 0),
  constraint official_links_url_http check (url ~* '^https?://')
);

comment on table public.official_links is
  'Enlaces oficiales o institucionales que respaldan informacion de un punto.';

create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  table_name text not null,
  record_id uuid not null,
  action text not null,
  actor_id uuid references auth.users(id) on delete set null,
  old_data jsonb,
  new_data jsonb,
  metadata jsonb not null default '{}',
  created_at timestamptz not null default now(),

  constraint audit_logs_action_allowed check (action in ('insert', 'update', 'delete'))
);

comment on table public.audit_logs is
  'Bitacora de cambios para moderacion y trazabilidad.';

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create or replace function public.set_community_location_defaults()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.source_kind = 'comunitario' then
    new.verification_status = 'no_verificado';
  end if;

  return new;
end;
$$;

create or replace function public.refresh_location_confirmation_state(target_location_id uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  positive_count integer;
  latest_positive_confirmation timestamptz;
  current_status public.verification_status;
  next_status public.verification_status;
begin
  select
    count(*)::integer,
    max(confirmed_at)
  into positive_count, latest_positive_confirmation
  from public.confirmations
  where location_id = target_location_id
    and outcome = 'activo';

  select verification_status
  into current_status
  from public.locations
  where id = target_location_id
  for update;

  if current_status is null then
    return;
  end if;

  next_status := case
    when current_status in ('verificado_oficial', 'cerrado', 'en_disputa', 'rechazado') then current_status
    when positive_count >= 3 then 'verificado_comunidad'::public.verification_status
    when positive_count = 2 then 'verificado_2'::public.verification_status
    when positive_count = 1 then 'verificado_1'::public.verification_status
    else 'no_verificado'::public.verification_status
  end;

  update public.locations
  set
    confirmation_count = positive_count,
    last_confirmed_at = latest_positive_confirmation,
    verification_status = next_status,
    updated_at = now()
  where id = target_location_id;
end;
$$;

create or replace function public.sync_location_confirmation_state()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if tg_op = 'UPDATE' and old.location_id <> new.location_id then
    perform public.refresh_location_confirmation_state(old.location_id);
  end if;

  if tg_op = 'DELETE' then
    perform public.refresh_location_confirmation_state(old.location_id);
    return old;
  end if;

  perform public.refresh_location_confirmation_state(new.location_id);
  return new;
end;
$$;

create or replace function public.write_audit_log()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  target_record jsonb;
begin
  if tg_op = 'DELETE' then
    target_record := to_jsonb(old);
  else
    target_record := to_jsonb(new);
  end if;

  insert into public.audit_logs (
    table_name,
    record_id,
    action,
    actor_id,
    old_data,
    new_data
  )
  values (
    tg_table_name,
    (target_record ->> 'id')::uuid,
    lower(tg_op),
    auth.uid(),
    case when tg_op in ('UPDATE', 'DELETE') then to_jsonb(old) else null end,
    case when tg_op in ('INSERT', 'UPDATE') then to_jsonb(new) else null end
  );

  if tg_op = 'DELETE' then
    return old;
  end if;

  return new;
end;
$$;

drop trigger if exists set_locations_updated_at on public.locations;
create trigger set_locations_updated_at
before update on public.locations
for each row execute function public.set_updated_at();

drop trigger if exists set_comments_updated_at on public.comments;
create trigger set_comments_updated_at
before update on public.comments
for each row execute function public.set_updated_at();

drop trigger if exists set_community_location_defaults on public.locations;
create trigger set_community_location_defaults
before insert on public.locations
for each row execute function public.set_community_location_defaults();

drop trigger if exists sync_location_confirmation_state on public.confirmations;
create trigger sync_location_confirmation_state
after insert or update or delete on public.confirmations
for each row execute function public.sync_location_confirmation_state();

drop trigger if exists audit_locations_changes on public.locations;
create trigger audit_locations_changes
after insert or update or delete on public.locations
for each row execute function public.write_audit_log();

drop trigger if exists audit_confirmations_changes on public.confirmations;
create trigger audit_confirmations_changes
after insert or update or delete on public.confirmations
for each row execute function public.write_audit_log();

drop trigger if exists audit_reports_changes on public.reports;
create trigger audit_reports_changes
after insert or update or delete on public.reports
for each row execute function public.write_audit_log();

drop trigger if exists audit_comments_changes on public.comments;
create trigger audit_comments_changes
after insert or update or delete on public.comments
for each row execute function public.write_audit_log();

drop trigger if exists audit_official_links_changes on public.official_links;
create trigger audit_official_links_changes
after insert or update or delete on public.official_links
for each row execute function public.write_audit_log();

create or replace view public.locations_with_display_status
with (security_invoker = true)
as
select
  locations.*,
  case
    when locations.verification_status in ('cerrado', 'en_disputa', 'rechazado') then locations.verification_status
    when coalesce(locations.last_confirmed_at, locations.created_at) <= now() - interval '48 hours'
      then 'desactualizado'::public.verification_status
    else locations.verification_status
  end as display_verification_status,
  coalesce(locations.last_confirmed_at, locations.created_at) <= now() - interval '48 hours' as is_stale,
  coalesce(locations.last_confirmed_at, locations.created_at) + interval '48 hours' as stale_after
from public.locations;

alter table public.locations enable row level security;
alter table public.confirmations enable row level security;
alter table public.reports enable row level security;
alter table public.comments enable row level security;
alter table public.official_links enable row level security;
alter table public.audit_logs enable row level security;

drop policy if exists "Public can read visible locations" on public.locations;
create policy "Public can read visible locations"
on public.locations
for select
using (verification_status <> 'rechazado');

drop policy if exists "Public can create community locations" on public.locations;
create policy "Public can create community locations"
on public.locations
for insert
with check (
  source_kind = 'comunitario'
  and verification_status = 'no_verificado'
);

drop policy if exists "Public can read confirmations" on public.confirmations;
create policy "Public can read confirmations"
on public.confirmations
for select
using (true);

drop policy if exists "Public can create confirmations" on public.confirmations;
create policy "Public can create confirmations"
on public.confirmations
for insert
with check (true);

drop policy if exists "Public can create reports" on public.reports;
create policy "Public can create reports"
on public.reports
for insert
with check (status = 'pendiente');

drop policy if exists "Public can read published comments" on public.comments;
create policy "Public can read published comments"
on public.comments
for select
using (moderation_status = 'publicado');

drop policy if exists "Public can create pending comments" on public.comments;
create policy "Public can create pending comments"
on public.comments
for insert
with check (moderation_status = 'pendiente');

drop policy if exists "Public can read official links" on public.official_links;
create policy "Public can read official links"
on public.official_links
for select
using (true);

grant usage on schema public to anon, authenticated;
grant select, insert on public.locations to anon, authenticated;
grant select, insert on public.confirmations to anon, authenticated;
grant insert on public.reports to anon, authenticated;
grant select, insert on public.comments to anon, authenticated;
grant select on public.official_links to anon, authenticated;
grant select on public.locations_with_display_status to anon, authenticated;
