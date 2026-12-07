import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/apiAuth";
import { supabaseAdmin } from "@/lib/supabase";
import { describeDevice, horarioDelCurso } from "@/lib/aula/admin";
import { createToken, siteOrigin } from "@/lib/aula/auth";
import { sendInvitacion } from "@/lib/aula/mail";

type Ctx = { params: Promise<{ id: string }> };

// Alumnos inscriptos en el curso, con su avance y último acceso.
export async function GET(_req: NextRequest, { params }: Ctx) {
  const authError = await requireAuth();
  if (authError) return authError;
  const { id } = await params;

  const [{ data: enrollments }, { data: lessons }] = await Promise.all([
    supabaseAdmin
      .from("course_enrollments")
      .select(
        "id, activo, created_at, schedule_id, course_students(id, nombre, email, activo, password_hash, last_login, last_seen_at, login_count, last_user_agent, session_token)"
      )
      .eq("course_id", id)
      .order("created_at", { ascending: false }),
    supabaseAdmin.from("course_lessons").select("id").eq("course_id", id).eq("publicado", true),
  ]);

  const lessonIds = (lessons ?? []).map((l) => l.id);
  const studentIds = (enrollments ?? [])
    .map((e) => (e.course_students as unknown as { id: string } | null)?.id)
    .filter(Boolean) as string[];

  const { data: progress } =
    lessonIds.length && studentIds.length
      ? await supabaseAdmin
          .from("lesson_progress")
          .select("student_id, completed_at")
          .in("lesson_id", lessonIds)
          .in("student_id", studentIds)
          .not("completed_at", "is", null)
      : { data: [] as { student_id: string }[] };

  const completadas = new Map<string, number>();
  (progress ?? []).forEach((p) => completadas.set(p.student_id, (completadas.get(p.student_id) ?? 0) + 1));

  const result = (enrollments ?? []).flatMap((e) => {
    const s = e.course_students as unknown as {
      id: string;
      nombre: string;
      email: string;
      activo: boolean;
      password_hash: string | null;
      last_login: string | null;
      last_seen_at: string | null;
      login_count: number | null;
      last_user_agent: string | null;
      session_token: string | null;
    } | null;
    if (!s) return [];
    return [
      {
        enrollmentId: e.id,
        accesoActivo: e.activo,
        scheduleId: e.schedule_id as string | null,
        inscriptoEl: e.created_at,
        id: s.id,
        nombre: s.nombre,
        email: s.email,
        cuentaActiva: s.activo,
        cuentaCreada: !!s.password_hash,
        sesionAbierta: !!s.session_token,
        lastLogin: s.last_login,
        lastSeen: s.last_seen_at,
        ingresos: s.login_count ?? 0,
        dispositivo: describeDevice(s.last_user_agent),
        completadas: completadas.get(s.id) ?? 0,
        totalClases: lessonIds.length,
      },
    ];
  });

  return NextResponse.json(result);
}

/**
 * Dar acceso: crea la cuenta si no existe, la inscribe en el curso y, si la
 * persona todavía no tiene contraseña, genera el enlace de invitación.
 */
export async function POST(req: NextRequest, { params }: Ctx) {
  const authError = await requireAuth();
  if (authError) return authError;
  const { id: courseId } = await params;
  const body = await req.json().catch(() => ({}));

  const nombre = typeof body.nombre === "string" ? body.nombre.trim().slice(0, 120) : "";
  const email = typeof body.email === "string" ? body.email.toLowerCase().trim() : "";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Ingresá un email válido." }, { status: 400 });
  }

  const { data: course } = await supabaseAdmin.from("courses").select("id, titulo").eq("id", courseId).maybeSingle();
  if (!course) return NextResponse.json({ error: "Curso no encontrado" }, { status: 404 });

  // Horario de cursada: obligatorio elegir (o "sin horario") si el curso tiene horarios.
  // undefined = no se tocó (se conserva el horario actual); null = sin horario.
  let scheduleId: string | null | undefined = body.scheduleId === null ? null : undefined;
  if (typeof body.scheduleId === "string" && body.scheduleId) {
    if (!(await horarioDelCurso(body.scheduleId, courseId))) {
      return NextResponse.json({ error: "Ese horario no pertenece al curso." }, { status: 400 });
    }
    scheduleId = body.scheduleId;
  }

  let { data: student } = await supabaseAdmin
    .from("course_students")
    .select("id, nombre, email, password_hash, activo")
    .eq("email", email)
    .maybeSingle();

  // Dar acceso a alguien con la cuenta pausada (o heredada inactiva) la reactiva.
  if (student && !student.activo) {
    const { error } = await supabaseAdmin
      .from("course_students")
      .update({ activo: true, failed_attempts: 0, locked_until: null })
      .eq("id", student.id);
    if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  }

  if (!student) {
    const { data, error } = await supabaseAdmin
      .from("course_students")
      .insert({ nombre: nombre || email.split("@")[0], email, activo: true })
      .select("id, nombre, email, password_hash, activo")
      .single();
    if (error || !data) return NextResponse.json({ error: error?.message ?? "No se pudo crear" }, { status: 400 });
    student = data;
  }

  const { error: enrError } = await supabaseAdmin
    .from("course_enrollments")
    .upsert(
      {
        student_id: student.id,
        course_id: courseId,
        activo: true,
        ...(scheduleId !== undefined ? { schedule_id: scheduleId } : {}),
      },
      { onConflict: "student_id,course_id" }
    );
  if (enrError) return NextResponse.json({ error: enrError.message }, { status: 400 });

  let url: string | null = null;
  let emailEnviado = false;
  if (!student.password_hash) {
    let token: string;
    try {
      token = await createToken(student.id, "invitacion");
    } catch (e) {
      return NextResponse.json({ error: (e as Error).message }, { status: 500 });
    }
    url = `${await siteOrigin()}/aula/activar?token=${token}`;
    if (body.enviarEmail !== false) {
      emailEnviado = await sendInvitacion({ to: student.email, nombre: student.nombre, curso: course.titulo, url });
    }
  }

  return NextResponse.json(
    { ok: true, cuentaExistente: !!student.password_hash, url, emailEnviado, nombre: student.nombre, email: student.email },
    { status: 201 }
  );
}
