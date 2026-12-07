import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/apiAuth";
import { supabaseAdmin } from "@/lib/supabase";
import {
  LESSON_ADMIN_COLS,
  MATERIALS_BUCKET,
  getContenido,
  lessonUpdates,
  replaceContenido,
} from "@/lib/aula/admin";

type Ctx = { params: Promise<{ id: string }> };

export async function PATCH(req: NextRequest, { params }: Ctx) {
  const authError = await requireAuth();
  if (authError) return authError;
  const { id } = await params;
  const body = await req.json().catch(() => ({}));

  let updates: Record<string, unknown>;
  try {
    updates = lessonUpdates(body);
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 400 });
  }

  const query = Object.keys(updates).length
    ? supabaseAdmin.from("course_lessons").update(updates).eq("id", id).select(LESSON_ADMIN_COLS).single()
    : supabaseAdmin.from("course_lessons").select(LESSON_ADMIN_COLS).eq("id", id).single();
  const { data, error } = await query;
  if (error || !data) return NextResponse.json({ error: error?.message ?? "Clase no encontrada" }, { status: 400 });

  let contenido;
  try {
    contenido =
      body.contenido !== undefined
        ? await replaceContenido(id, body.contenido)
        : (await getContenido([id])).get(id) ?? [];
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 500 });
  }

  return NextResponse.json({ ...data, contenido });
}

export async function DELETE(_req: NextRequest, { params }: Ctx) {
  const authError = await requireAuth();
  if (authError) return authError;
  const { id } = await params;

  const { data } = await supabaseAdmin.from("course_lessons").select("pdf_path").eq("id", id).maybeSingle();
  if (data?.pdf_path) await supabaseAdmin.storage.from(MATERIALS_BUCKET).remove([data.pdf_path]);
  const { error } = await supabaseAdmin.from("course_lessons").delete().eq("id", id);
  if (error) {
    console.error("[admin]", error.message);
    return NextResponse.json({ error: "No se pudo completar. Probá de nuevo." }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
