import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/apiAuth";
import { supabaseAdmin } from "@/lib/supabase";
import { hashPassword } from "@/lib/courseAuth";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const authError = await requireAuth();
  if (authError) return authError;

  const { id } = await params;
  const body = await req.json();
  const updates: Record<string, unknown> = {};

  if (typeof body.activo === "boolean") updates.activo = body.activo;
  if (body.password) updates.password_hash = await hashPassword(body.password);
  if (body.nombre) updates.nombre = body.nombre;

  // Si se desactiva la cuenta, invalidar la sesión activa del alumno
  if (updates.activo === false) updates.session_token = null;

  const { data, error } = await supabaseAdmin
    .from("course_students")
    .update(updates)
    .eq("id", id)
    .select("id, nombre, email, activo")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  return NextResponse.json(data);
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const authError = await requireAuth();
  if (authError) return authError;

  const { id } = await params;
  await supabaseAdmin.from("course_students").delete().eq("id", id);
  return NextResponse.json({ ok: true });
}
