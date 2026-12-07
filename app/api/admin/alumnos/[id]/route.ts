import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/apiAuth";
import { supabaseAdmin } from "@/lib/supabase";

type Ctx = { params: Promise<{ id: string }> };

export async function PATCH(req: NextRequest, { params }: Ctx) {
  const authError = await requireAuth();
  if (authError) return authError;
  const { id } = await params;
  const body = await req.json().catch(() => ({}));
  const updates: Record<string, unknown> = {};

  if (typeof body.nombre === "string" && body.nombre.trim()) updates.nombre = body.nombre.trim().slice(0, 120);
  if (typeof body.activo === "boolean") {
    updates.activo = body.activo;
    if (!body.activo) updates.session_token = null;
  }
  // Cierra la sesión abierta en cualquier dispositivo.
  if (body.cerrarSesion === true) updates.session_token = null;
  if (body.desbloquear === true) {
    updates.failed_attempts = 0;
    updates.locked_until = null;
  }
  if (!Object.keys(updates).length) return NextResponse.json({ error: "Nada para actualizar" }, { status: 400 });

  const { error } = await supabaseAdmin.from("course_students").update(updates).eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ ok: true });
}

// Elimina la cuenta y todo su progreso, en todos los cursos.
export async function DELETE(_req: NextRequest, { params }: Ctx) {
  const authError = await requireAuth();
  if (authError) return authError;
  const { id } = await params;
  const { error } = await supabaseAdmin.from("course_students").delete().eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ ok: true });
}
