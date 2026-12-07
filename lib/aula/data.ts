import { supabaseAdmin } from "@/lib/supabase";
import { buildEmbedUrl } from "./video";
import { formatHorario, proximaClase } from "./horarios";
import type {
  ContentBlock,
  Course,
  EnrolledCourse,
  HorarioAlumno,
  Lesson,
  LessonSummary,
  StudentCourse,
} from "./types";

const COURSE_COLS =
  "id, slug, titulo, subtitulo, descripcion, modalidad, fecha_inicio, estado, orden, created_at";
const LESSON_COLS =
  "id, course_id, titulo, descripcion, orden, duracion, video_ref, video_provider, pdf_path, pdf_nombre, fecha_clase, publicado";

/** Quita el prefijo "Clase N — " del título (el número se muestra aparte). */
export function cleanTitle(t: string) {
  return t.replace(/^Clase\s*\d+\s*[—–:-]\s*/i, "");
}

type ScheduleRow = { dia: number; hora_inicio: string; hora_fin: string } | null;

function resolverHorario(h: ScheduleRow, curso: Course): HorarioAlumno | null {
  if (!h) return null;
  return {
    texto: formatHorario(h),
    proxima: proximaClase(h, { fechaInicio: curso.fecha_inicio, finalizado: curso.estado === "finalizado" }),
  };
}

/* ─── Cursos del alumno ───────────────────────────────────────── */

export async function getStudentCourses(studentId: string): Promise<StudentCourse[]> {
  const { data: enrollments, error } = await supabaseAdmin
    .from("course_enrollments")
    .select(`course_id, courses(${COURSE_COLS}), course_schedules(dia, hora_inicio, hora_fin)`)
    .eq("student_id", studentId)
    .eq("activo", true);
  if (error) console.error("[aula] getStudentCourses:", error.message);

  const courses: EnrolledCourse[] = (enrollments ?? [])
    .flatMap((e) => {
      const c = e.courses as unknown as Course | null;
      if (!c || c.estado === "borrador") return [];
      return [{ ...c, horario: resolverHorario(e.course_schedules as unknown as ScheduleRow, c) }];
    })
    .sort((a, b) => a.orden - b.orden);

  if (courses.length === 0) return [];

  const courseIds = courses.map((c) => c.id);
  const { data: lessons } = await supabaseAdmin
    .from("course_lessons")
    .select("id, course_id, orden, titulo")
    .in("course_id", courseIds)
    .eq("publicado", true);

  const lessonIds = (lessons ?? []).map((l) => l.id);
  const { data: progress } = lessonIds.length
    ? await supabaseAdmin
        .from("lesson_progress")
        .select("lesson_id, completed_at, last_viewed_at")
        .eq("student_id", studentId)
        .in("lesson_id", lessonIds)
    : { data: [] };

  const progByLesson = new Map((progress ?? []).map((p) => [p.lesson_id, p]));

  return courses.map((c) => {
    const ls = (lessons ?? []).filter((l) => l.course_id === c.id);
    let ultima: (typeof ls)[number] | null = null;
    let ultimaVista: string | null = null;
    let completadas = 0;
    for (const l of ls) {
      const p = progByLesson.get(l.id);
      if (!p) continue;
      if (p.completed_at) completadas++;
      if (!ultimaVista || p.last_viewed_at > ultimaVista) {
        ultimaVista = p.last_viewed_at;
        ultima = l;
      }
    }
    return {
      ...c,
      totalClases: ls.length,
      completadas,
      ultimaClase: ultima ? { id: ultima.id, orden: ultima.orden, titulo: cleanTitle(ultima.titulo) } : null,
      ultimaVista,
    };
  });
}

/* ─── Un curso con sus clases ─────────────────────────────────── */

/** Devuelve el curso solo si el alumno tiene una inscripción activa. */
export async function getEnrolledCourse(slug: string, studentId: string): Promise<EnrolledCourse | null> {
  const { data: course } = await supabaseAdmin
    .from("courses")
    .select(COURSE_COLS)
    .eq("slug", slug)
    .maybeSingle();
  if (!course || course.estado === "borrador") return null;

  const { data: enr, error } = await supabaseAdmin
    .from("course_enrollments")
    .select("id, course_schedules(dia, hora_inicio, hora_fin)")
    .eq("course_id", course.id)
    .eq("student_id", studentId)
    .eq("activo", true)
    .maybeSingle();
  if (error) console.error("[aula] getEnrolledCourse:", error.message);
  if (!enr) return null;

  const c = course as Course;
  return { ...c, horario: resolverHorario(enr.course_schedules as unknown as ScheduleRow, c) };
}

export async function getLessonSummaries(courseId: string, studentId: string): Promise<LessonSummary[]> {
  const { data: lessons } = await supabaseAdmin
    .from("course_lessons")
    .select(LESSON_COLS)
    .eq("course_id", courseId)
    .eq("publicado", true)
    .order("orden");

  const ids = (lessons ?? []).map((l) => l.id);
  const [{ data: progress }, { data: content }] = await Promise.all([
    ids.length
      ? supabaseAdmin
          .from("lesson_progress")
          .select("lesson_id, completed_at")
          .eq("student_id", studentId)
          .in("lesson_id", ids)
      : Promise.resolve({ data: [] as { lesson_id: string; completed_at: string | null }[] }),
    ids.length
      ? supabaseAdmin.from("course_content").select("lesson_id").in("lesson_id", ids)
      : Promise.resolve({ data: [] as { lesson_id: string }[] }),
  ]);

  const prog = new Map((progress ?? []).map((p) => [p.lesson_id, p]));
  const conTexto = new Set((content ?? []).map((c) => c.lesson_id));

  return ((lessons ?? []) as Lesson[]).map((l) => ({
    id: l.id,
    orden: l.orden,
    titulo: cleanTitle(l.titulo),
    descripcion: l.descripcion,
    duracion: l.duracion,
    fecha_clase: l.fecha_clase,
    tieneVideo: !!l.video_ref,
    tieneMaterial: !!l.pdf_path || conTexto.has(l.id),
    completada: !!prog.get(l.id)?.completed_at,
    vista: prog.has(l.id),
  }));
}

/* ─── Una clase ───────────────────────────────────────────────── */

export type LessonDetail = {
  id: string;
  orden: number;
  titulo: string;
  descripcion: string | null;
  duracion: string | null;
  fecha_clase: string | null;
  embedUrl: string | null;
  pdf: { nombre: string } | null;
  contenido: ContentBlock[];
};

export async function getLessonDetail(courseId: string, lessonId: string): Promise<LessonDetail | null> {
  if (!/^[0-9a-f-]{36}$/i.test(lessonId)) return null;

  const { data: l } = await supabaseAdmin
    .from("course_lessons")
    .select(LESSON_COLS)
    .eq("id", lessonId)
    .eq("course_id", courseId)
    .eq("publicado", true)
    .maybeSingle();
  if (!l) return null;
  const lesson = l as Lesson;

  const { data: contenido } = await supabaseAdmin
    .from("course_content")
    .select("id, titulo, cuerpo")
    .eq("lesson_id", lessonId)
    .order("orden")
    .order("created_at");

  return {
    id: lesson.id,
    orden: lesson.orden,
    titulo: cleanTitle(lesson.titulo),
    descripcion: lesson.descripcion,
    duracion: lesson.duracion,
    fecha_clase: lesson.fecha_clase,
    embedUrl: lesson.video_ref ? buildEmbedUrl(lesson.video_provider, lesson.video_ref) : null,
    pdf: lesson.pdf_path ? { nombre: lesson.pdf_nombre || "Material de la clase.pdf" } : null,
    contenido: contenido ?? [],
  };
}

/**
 * Verifica que el alumno pueda acceder a una clase (inscripción activa,
 * curso visible, clase publicada). Devuelve la clase o null.
 */
export async function getAccessibleLesson(lessonId: string, studentId: string): Promise<Lesson | null> {
  if (!/^[0-9a-f-]{36}$/i.test(lessonId)) return null;

  const { data: l } = await supabaseAdmin
    .from("course_lessons")
    .select(`${LESSON_COLS}, courses(estado)`)
    .eq("id", lessonId)
    .eq("publicado", true)
    .maybeSingle();
  if (!l) return null;
  const estado = (l.courses as unknown as { estado: string } | null)?.estado;
  if (!estado || estado === "borrador") return null;

  const { data: enr } = await supabaseAdmin
    .from("course_enrollments")
    .select("id")
    .eq("course_id", l.course_id)
    .eq("student_id", studentId)
    .eq("activo", true)
    .maybeSingle();

  return enr ? (l as unknown as Lesson) : null;
}

/** Registra que el alumno abrió la clase (para "continuar donde dejaste"). */
export async function markViewed(studentId: string, lessonId: string) {
  await supabaseAdmin
    .from("lesson_progress")
    .upsert(
      { student_id: studentId, lesson_id: lessonId, last_viewed_at: new Date().toISOString() },
      { onConflict: "student_id,lesson_id", ignoreDuplicates: false }
    );
}
