import slugify from "slugify";
import { supabaseAdmin } from "@/lib/supabase";
import { parseVideoInput } from "./video";

export const COURSE_COLS =
  "id, slug, titulo, subtitulo, descripcion, modalidad, fecha_inicio, estado, orden, created_at";
export const LESSON_ADMIN_COLS =
  "id, course_id, titulo, descripcion, orden, duracion, video_ref, video_provider, pdf_path, pdf_nombre, fecha_clase, publicado";
export const MATERIALS_BUCKET = "course-materials";

// Slugs que chocan con rutas fijas del aula.
const RESERVADOS = new Set(["ingresar", "activar", "recuperar", "restablecer", "salir", "api"]);

export function toSlug(input: string) {
  const s = slugify(input, { lower: true, strict: true, locale: "es" }).slice(0, 60);
  return RESERVADOS.has(s) ? `${s}-curso` : s;
}

const ESTADOS = new Set(["borrador", "activo", "finalizado"]);

/** Normaliza el cuerpo de un PATCH/POST de curso. */
export function courseUpdates(body: Record<string, unknown>) {
  const u: Record<string, unknown> = {};
  const str = (k: string) => (typeof body[k] === "string" ? (body[k] as string).trim() : undefined);

  const titulo = str("titulo");
  if (titulo !== undefined) {
    if (!titulo) throw new Error("El nombre del curso es obligatorio.");
    u.titulo = titulo.slice(0, 160);
  }
  const slug = str("slug");
  if (slug !== undefined) {
    const s = toSlug(slug);
    if (!s) throw new Error("La dirección del curso no es válida.");
    u.slug = s;
  }
  for (const k of ["subtitulo", "descripcion", "modalidad"]) {
    const v = str(k);
    if (v !== undefined) u[k] = v || null;
  }
  if (body.fecha_inicio !== undefined) {
    const f = str("fecha_inicio");
    u.fecha_inicio = f && /^\d{4}-\d{2}-\d{2}$/.test(f) ? f : null;
  }
  if (body.estado !== undefined) {
    if (!ESTADOS.has(String(body.estado))) throw new Error("Estado inválido.");
    u.estado = body.estado;
  }
  if (body.orden !== undefined && Number.isFinite(Number(body.orden))) u.orden = Number(body.orden);
  return u;
}

/** Normaliza el cuerpo de un PATCH/POST de clase. */
export function lessonUpdates(body: Record<string, unknown>) {
  const u: Record<string, unknown> = {};
  const str = (k: string) => (typeof body[k] === "string" ? (body[k] as string).trim() : undefined);

  const titulo = str("titulo");
  if (titulo !== undefined) {
    if (!titulo) throw new Error("El título de la clase es obligatorio.");
    u.titulo = titulo.slice(0, 200);
  }
  for (const k of ["descripcion", "duracion"]) {
    const v = str(k);
    if (v !== undefined) u[k] = v || null;
  }
  if (body.fecha_clase !== undefined) {
    const f = str("fecha_clase");
    u.fecha_clase = f && /^\d{4}-\d{2}-\d{2}$/.test(f) ? f : null;
  }
  if (typeof body.publicado === "boolean") u.publicado = body.publicado;
  if (body.video !== undefined) {
    const raw = typeof body.video === "string" ? body.video : "";
    if (!raw.trim()) {
      u.video_ref = null;
      u.video_provider = "youtube";
    } else {
      const parsed = parseVideoInput(raw);
      if (!parsed) throw new Error("No reconocemos ese link de video. Pegá un link de YouTube o de Vimeo.");
      u.video_ref = parsed.ref;
      u.video_provider = parsed.provider;
    }
  }
  if (Object.keys(u).length) u.updated_at = new Date().toISOString();
  return u;
}

type BloqueInput = { titulo?: unknown; cuerpo?: unknown };

/** Reemplaza el material en texto de una clase. */
export async function replaceContenido(lessonId: string, bloques: unknown) {
  await supabaseAdmin.from("course_content").delete().eq("lesson_id", lessonId);
  const rows = (Array.isArray(bloques) ? (bloques as BloqueInput[]) : [])
    .map((b, i) => ({
      lesson_id: lessonId,
      titulo: String(b.titulo ?? "").trim(),
      cuerpo: String(b.cuerpo ?? "").trim(),
      orden: i,
    }))
    .filter((b) => b.cuerpo.length > 0);
  if (!rows.length) return [];
  const { data } = await supabaseAdmin.from("course_content").insert(rows).select("id, titulo, cuerpo");
  return data ?? [];
}

export async function getContenido(lessonIds: string[]) {
  if (!lessonIds.length) return new Map<string, { id: string; titulo: string; cuerpo: string }[]>();
  const { data } = await supabaseAdmin
    .from("course_content")
    .select("id, lesson_id, titulo, cuerpo")
    .in("lesson_id", lessonIds)
    .order("orden")
    .order("created_at");
  const map = new Map<string, { id: string; titulo: string; cuerpo: string }[]>();
  (data ?? []).forEach((c) => {
    const arr = map.get(c.lesson_id) ?? [];
    arr.push({ id: c.id, titulo: c.titulo, cuerpo: c.cuerpo });
    map.set(c.lesson_id, arr);
  });
  return map;
}

/** Resumen legible del navegador/dispositivo a partir del user agent. */
export function describeDevice(ua: string | null): string | null {
  if (!ua) return null;
  const os = /iPhone|iPad/.test(ua)
    ? "iPhone/iPad"
    : /Android/.test(ua)
    ? "Android"
    : /Windows/.test(ua)
    ? "Windows"
    : /Mac OS X/.test(ua)
    ? "Mac"
    : /Linux/.test(ua)
    ? "Linux"
    : "Otro";
  const browser = /Edg\//.test(ua)
    ? "Edge"
    : /OPR\//.test(ua)
    ? "Opera"
    : /Chrome\//.test(ua)
    ? "Chrome"
    : /Firefox\//.test(ua)
    ? "Firefox"
    : /Safari\//.test(ua)
    ? "Safari"
    : "Navegador";
  return `${browser} · ${os}`;
}
