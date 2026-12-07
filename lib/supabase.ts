import { createClient } from "@supabase/supabase-js";

// Si las variables no están configuradas, usamos placeholders para que el módulo
// cargue sin explotar. Las API calls fallarán con un error claro.
const supabaseUrl =
  process.env.NEXT_PUBLIC_SUPABASE_URL ?? "https://placeholder.supabase.co";
// Compatible con el nuevo formato de clave publishable de Supabase (sb_publishable_*)
// y con el formato legacy (ANON_KEY)
const supabaseAnonKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
  "placeholder-anon-key";
const supabaseServiceKey =
  process.env.SUPABASE_SERVICE_ROLE_KEY ?? "placeholder-service-key";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Cliente con permisos completos — solo usar en server-side. En el navegador
// no se crea (algunos componentes cliente importan este módulo por `supabase`).
export const supabaseAdmin =
  typeof window === "undefined"
    ? createClient(supabaseUrl, supabaseServiceKey)
    : (null as unknown as ReturnType<typeof createClient>);

export type Post = {
  id: string;
  titulo: string;
  slug: string;
  imagen_url: string | null;
  contenido: string;
  categoria: "Astrología" | "Terapias" | "Reflexiones" | "Otro";
  extracto: string;
  estado: "borrador" | "publicado";
  fecha_publicacion: string | null;
  creado_en: string;
};

export type Comentario = {
  id: string;
  post_id: string;
  nombre_autor: string;
  email_autor: string;
  texto: string;
  estado: "pendiente" | "aprobado" | "rechazado";
  creado_en: string;
  posts?: { titulo: string; slug: string };
};

export type PedidoTema = {
  id: string;
  nombre: string;
  tema: string;
  leido: boolean;
  creado_en: string;
};

// Los tipos de la plataforma de cursos viven en lib/aula/types.ts
