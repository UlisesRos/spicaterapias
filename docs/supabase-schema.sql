-- Ejecutar este SQL en Supabase Dashboard → SQL Editor

-- Tabla de posts del blog
create table if not exists posts (
  id uuid primary key default gen_random_uuid(),
  titulo text not null,
  slug text not null unique,
  imagen_url text,
  contenido text not null default '',
  categoria text not null check (categoria in ('Astrología', 'Terapias', 'Reflexiones', 'Otro')),
  extracto text not null default '',
  estado text not null default 'borrador' check (estado in ('borrador', 'publicado')),
  fecha_publicacion timestamptz,
  creado_en timestamptz not null default now()
);

-- Tabla de comentarios
create table if not exists comentarios (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references posts(id) on delete cascade,
  nombre_autor text not null,
  email_autor text not null,
  texto text not null,
  estado text not null default 'pendiente' check (estado in ('pendiente', 'aprobado', 'rechazado')),
  creado_en timestamptz not null default now()
);

-- Tabla de pedidos de temas
create table if not exists pedidos_temas (
  id uuid primary key default gen_random_uuid(),
  nombre text not null,
  tema text not null,
  leido boolean not null default false,
  creado_en timestamptz not null default now()
);

-- Índices útiles
create index if not exists posts_estado_idx on posts(estado);
create index if not exists posts_slug_idx on posts(slug);
create index if not exists comentarios_post_id_idx on comentarios(post_id);
create index if not exists comentarios_estado_idx on comentarios(estado);
create index if not exists pedidos_leido_idx on pedidos_temas(leido);

-- RLS: desactivar (el admin usa service_role_key que bypasea RLS)
-- Si querés habilitar acceso público a posts publicados para el blog:
alter table posts enable row level security;
create policy "posts publicados visibles" on posts
  for select using (estado = 'publicado');

alter table comentarios enable row level security;
create policy "comentarios aprobados visibles" on comentarios
  for select using (estado = 'aprobado');

-- Pedidos: público puede insertar (formulario de contacto)
alter table pedidos_temas enable row level security;
create policy "insertar pedidos" on pedidos_temas
  for insert with check (true);

-- Storage bucket para imágenes del blog
insert into storage.buckets (id, name, public)
values ('blog-images', 'blog-images', true)
on conflict (id) do nothing;

create policy "imágenes públicas" on storage.objects
  for select using (bucket_id = 'blog-images');

create policy "admin puede subir imágenes" on storage.objects
  for insert with check (bucket_id = 'blog-images');

create policy "admin puede eliminar imágenes" on storage.objects
  for delete using (bucket_id = 'blog-images');
