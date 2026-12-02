import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/apiAuth";
import { supabaseAdmin } from "@/lib/supabase";

type Ctx = { params: Promise<{ id: string }> };

// Pausar / reactivar el acceso de un alumno a un curso puntual.
export async function PATCH(req: NextRequest, { params }: Ctx) {
  const authError = await requireAuth();
  if (authError) return authError;
  const { id } = await params;
  const body = await req.json().catch(() => ({}));
  if (typeof body.activo !== "boolean") return NextResponse.json({ error: "Dato inválido" }, { status: 400 });
  await supabaseAdmin.from("course_enrollments").update({ activo: body.activo }).eq("id", id);
  return NextResponse.json({ ok: true });
}

// Quitar al alumno del curso (la cuenta sigue existiendo para otros cursos).
export async function DELETE(_req: NextRequest, { params }: Ctx) {
  const authError = await requireAuth();
  if (authError) return authError;
  const { id } = await params;
  await supabaseAdmin.from("course_enrollments").delete().eq("id", id);
  return NextResponse.json({ ok: true });
}
