-- ============================================================
-- PURAQASACA — Schema Supabase (PostgreSQL)
-- Jerarquía: categorias (Fan/Jugador/Retro)
--            > tipos (Clubes/Selecciones) [fijo]
--            > ligas (subcarpetas editables, ligadas a un tipo)
--            > productos (ligados a categoria + liga)
--            > tallas / producto_variantes (stock por talle)
-- ============================================================

-- 1. CATEGORIAS PRINCIPALES (Fan / Jugador / Retro)
-- precio_base es el precio único de esa categoría; producto puede
-- tener precio_override para promos puntuales.
create table categorias (
  id uuid primary key default gen_random_uuid(),
  nombre text not null,               -- ej: "Versión Fan"
  slug text not null unique,          -- ej: "fan"
  precio_base numeric(10,2) not null, -- 60000 / 75000 / 80000
  orden int not null default 0,
  activo boolean not null default true,
  created_at timestamptz not null default now()
);

-- 2. TIPOS (Clubes / Selecciones Nacionales) — fijo, no depende de categoría
create table tipos (
  id uuid primary key default gen_random_uuid(),
  nombre text not null,   -- "Clubes" / "Selecciones Nacionales"
  slug text not null unique,
  orden int not null default 0
);

-- 3. LIGAS / SUBCARPETAS (editable, ligada a un tipo)
-- ej: bajo "Clubes" -> "Premier League", "LaLiga"
-- ej: bajo "Selecciones" -> "Sudamérica", "Europa"
create table ligas (
  id uuid primary key default gen_random_uuid(),
  tipo_id uuid not null references tipos(id) on delete cascade,
  nombre text not null,
  slug text not null,
  orden int not null default 0,
  activo boolean not null default true,
  unique (tipo_id, slug)
);

-- 4. TALLAS (catálogo general de talles disponibles)
create table tallas (
  id uuid primary key default gen_random_uuid(),
  nombre text not null unique, -- S, M, L, XL, XXL
  orden int not null default 0
);

-- 5. PRODUCTOS
create table productos (
  id uuid primary key default gen_random_uuid(),
  categoria_id uuid not null references categorias(id),
  liga_id uuid not null references ligas(id),
  nombre_equipo text not null,        -- ej: "Boca Juniors"
  temporada text,                     -- ej: "2024/25" o "Retro 1996" (editable, texto libre)
  imagen_url text,                    -- URL en Supabase Storage (no se sube el binario acá)
  permite_dorsal boolean not null default true,
  precio_override numeric(10,2),      -- null = usa precio_base de la categoría
  activo boolean not null default true,
  orden int not null default 0,
  created_at timestamptz not null default now()
);

-- 6. VARIANTES DE PRODUCTO (talle + stock)
create table producto_variantes (
  id uuid primary key default gen_random_uuid(),
  producto_id uuid not null references productos(id) on delete cascade,
  talla_id uuid not null references tallas(id),
  stock int not null default 0,
  disponible boolean not null default true,
  unique (producto_id, talla_id)
);

-- ============================================================
-- VISTA de conveniencia: producto con precio final resuelto
-- ============================================================
create view productos_con_precio as
select
  p.id,
  p.nombre_equipo,
  p.temporada,
  p.imagen_url,
  p.permite_dorsal,
  coalesce(p.precio_override, c.precio_base) as precio_final,
  c.slug as categoria_slug,
  c.nombre as categoria_nombre,
  l.slug as liga_slug,
  l.nombre as liga_nombre,
  t.slug as tipo_slug,
  t.nombre as tipo_nombre
from productos p
join categorias c on c.id = p.categoria_id
join ligas l on l.id = p.liga_id
join tipos t on t.id = l.tipo_id
where p.activo = true;

-- ============================================================
-- SEED: datos iniciales fijos
-- ============================================================
insert into categorias (nombre, slug, precio_base, orden) values
  ('Versión Fan', 'fan', 60000, 1),
  ('Versión Jugador', 'jugador', 75000, 2),
  ('Camisetas Retro', 'retro', 80000, 3);

insert into tipos (nombre, slug, orden) values
  ('Clubes', 'clubes', 1),
  ('Selecciones Nacionales', 'selecciones', 2);

insert into tallas (nombre, orden) values
  ('S', 1), ('M', 2), ('L', 3), ('XL', 4), ('XXL', 5);

-- Ligas iniciales — TODO: [agregar más ligas/regiones a medida que sumes catálogo]
insert into ligas (tipo_id, nombre, slug, orden)
select id, 'Fútbol Argentino', 'futbol-argentino', 1 from tipos where slug = 'clubes'
union all
select id, 'América', 'america', 1 from tipos where slug = 'selecciones';

-- ============================================================
-- ROW LEVEL SECURITY: lectura pública, escritura solo autenticada
-- ============================================================
alter table categorias enable row level security;
alter table tipos enable row level security;
alter table ligas enable row level security;
alter table tallas enable row level security;
alter table productos enable row level security;
alter table producto_variantes enable row level security;

create policy "lectura publica categorias" on categorias for select using (true);
create policy "lectura publica tipos" on tipos for select using (true);
create policy "lectura publica ligas" on ligas for select using (true);
create policy "lectura publica tallas" on tallas for select using (true);
create policy "lectura publica productos" on productos for select using (true);
create policy "lectura publica variantes" on producto_variantes for select using (true);

-- Escritura: reservada al rol "service_role" / usuarios autenticados desde el panel.
-- TODO: [definir política de escritura cuando armes el panel de administración]
