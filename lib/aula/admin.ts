import slugify from "slugify";
import { supabaseAdmin } from "@/lib/supabase";
import { parseVideoInput } from "./video";
import { hhmm, ordenarHorarios, type Horario, type HorarioInput } from "./horarios";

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
  // Primero se insertan los bloques nuevos y recién después se borran los
  // anteriores: si algo falla, el contenido viejo no se pierde.
  const { data: previos } = await supabaseAdmin.from("course_content").select("id").eq("lesson_id", lessonId);
  const viejos = (previos ?? []).map((r) => r.id);
  const borrarViejos = async () => {
    if (!viejos.length) return;
    const { error } = await supabaseAdmin.from("course_content").delete().in("id", viejos);
    if (error) throw new Error("No se pudo actualizar el contenido de la clase.");
  };
  const rows = (Array.isArray(bloques) ? (bloques as BloqueInput[]) : [])
    .map((b, i) => ({
      lesson_id: lessonId,
      titulo: String(b.titulo ?? "").trim(),
      cuerpo: String(b.cuerpo ?? "").trim(),
      orden: i,
    }))
    .filter((b) => b.cuerpo.length > 0);
  if (!rows.length) {
    await borrarViejos();
    return [];
  }
  const { data, error } = await supabaseAdmin.from("course_content").insert(rows).select("id, titulo, cuerpo");
  if (error) throw new Error("No se pudo guardar el contenido de la clase.");
  await borrarViejos();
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

/* ─── Horarios ────────────────────────────────────────────────── */

export const SCHEDULE_COLS = "id, dia, hora_inicio, hora_fin";

export async function getHorarios(courseId: string): Promise<Horario[]> {
  const { data } = await supabaseAdmin
    .from("course_schedules")
    .select(SCHEDULE_COLS)
    .eq("course_id", courseId)
    .order("dia")
    .order("hora_inicio");
  return (data ?? []).map((h) => ({ ...h, hora_inicio: hhmm(h.hora_inicio), hora_fin: hhmm(h.hora_fin) }));
}

/**
 * Deja los horarios del curso exactamente como `lista`: actualiza los que
 * traen id, crea los nuevos y borra los que ya no están (sus alumnos quedan
 * sin horario asignado).
 */
export async function syncHorarios(courseId: string, lista: HorarioInput[]): Promise<Horario[]> {
  const actuales = await getHorarios(courseId);
  const idsActuales = new Set(actuales.map((h) => h.id));
  const ordenados = ordenarHorarios(lista);

  const conservar = new Set(ordenados.filter((h) => h.id && idsActuales.has(h.id)).map((h) => h.id!));
  const borrar = actuales.filter((h) => !conservar.has(h.id)).map((h) => h.id);
  if (borrar.length) {
    const { error } = await supabaseAdmin.from("course_schedules").delete().in("id", borrar);
    if (error) throw new Error(error.message);
  }

  for (const [orden, h] of ordenados.entries()) {
    const fila = { dia: h.dia, hora_inicio: h.hora_inicio, hora_fin: h.hora_fin, orden };
    const { error } =
      h.id && conservar.has(h.id)
        ? await supabaseAdmin.from("course_schedules").update(fila).eq("id", h.id).eq("course_id", courseId)
        : await supabaseAdmin.from("course_schedules").insert({ ...fila, course_id: courseId });
    if (error) throw new Error(error.message);
  }

  return getHorarios(courseId);
}

/** true si el horario pertenece al curso. */
export async function horarioDelCurso(scheduleId: string, courseId: string) {
  if (!/^[0-9a-f-]{36}$/i.test(scheduleId)) return false;
  const { data } = await supabaseAdmin
    .from("course_schedules")
    .select("id")
    .eq("id", scheduleId)
    .eq("course_id", courseId)
    .maybeSingle();
  return !!data;
}
