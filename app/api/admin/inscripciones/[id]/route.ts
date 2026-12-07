import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/apiAuth";
import { supabaseAdmin } from "@/lib/supabase";
import { horarioDelCurso } from "@/lib/aula/admin";

type Ctx = { params: Promise<{ id: string }> };

// Pausar / reactivar el acceso a un curso puntual, o cambiar el horario.
export async function PATCH(req: NextRequest, { params }: Ctx) {
  const authError = await requireAuth();
  if (authError) return authError;
  const { id } = await params;
  const body = await req.json().catch(() => ({}));

  const updates: Record<string, unknown> = {};
  if (typeof body.activo === "boolean") updates.activo = body.activo;
  if (body.scheduleId === null) updates.schedule_id = null;
  else if (typeof body.scheduleId === "string") {
    const { data: enr } = await supabaseAdmin.from("course_enrollments").select("course_id").eq("id", id).maybeSingle();
    if (!enr || !(await horarioDelCurso(body.scheduleId, enr.course_id))) {
      return NextResponse.json({ error: "Ese horario no pertenece al curso." }, { status: 400 });
    }
    updates.schedule_id = body.scheduleId;
  }
  if (!Object.keys(updates).length) return NextResponse.json({ error: "Dato inválido" }, { status: 400 });

  const { error } = await supabaseAdmin.from("course_enrollments").update(updates).eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ ok: true });
}

// Quitar al alumno del curso (la cuenta sigue existiendo para otros cursos).
export async function DELETE(_req: NextRequest, { params }: Ctx) {
  const authError = await requireAuth();
  if (authError) return authError;
  const { id } = await params;
  const { error } = await supabaseAdmin.from("course_enrollments").delete().eq("id", id);
  if (error) {
    console.error("[admin]", error.message);
    return NextResponse.json({ error: "No se pudo completar. Probá de nuevo." }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
