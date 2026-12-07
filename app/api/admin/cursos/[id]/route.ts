import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/apiAuth";
import { supabaseAdmin } from "@/lib/supabase";
import { COURSE_COLS, MATERIALS_BUCKET, courseUpdates, getHorarios } from "@/lib/aula/admin";

type Ctx = { params: Promise<{ id: string }> };

export async function GET(_req: NextRequest, { params }: Ctx) {
  const authError = await requireAuth();
  if (authError) return authError;
  const { id } = await params;
  const { data } = await supabaseAdmin.from("courses").select(COURSE_COLS).eq("id", id).maybeSingle();
  if (!data) return NextResponse.json({ error: "Curso no encontrado" }, { status: 404 });
  return NextResponse.json({ ...data, horarios: await getHorarios(id) });
}

export async function PATCH(req: NextRequest, { params }: Ctx) {
  const authError = await requireAuth();
  if (authError) return authError;
  const { id } = await params;
  const body = await req.json().catch(() => ({}));

  let updates: Record<string, unknown>;
  try {
    updates = courseUpdates(body);
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 400 });
  }
  updates.updated_at = new Date().toISOString();

  const { data, error } = await supabaseAdmin.from("courses").update(updates).eq("id", id).select(COURSE_COLS).single();
  if (error) {
    const msg = /duplicate|unique/i.test(error.message) ? "Ya existe otro curso con esa dirección." : error.message;
    return NextResponse.json({ error: msg }, { status: 400 });
  }
  return NextResponse.json({ ...data, horarios: await getHorarios(id) });
}

export async function DELETE(_req: NextRequest, { params }: Ctx) {
  const authError = await requireAuth();
  if (authError) return authError;
  const { id } = await params;

  // Borrar también los PDFs del storage (las filas caen en cascada).
  const { data: lessons } = await supabaseAdmin.from("course_lessons").select("pdf_path").eq("course_id", id);
  const paths = (lessons ?? []).map((l) => l.pdf_path).filter(Boolean) as string[];
  if (paths.length) await supabaseAdmin.storage.from(MATERIALS_BUCKET).remove(paths);

  const { error } = await supabaseAdmin.from("courses").delete().eq("id", id);
  if (error) {
    console.error("[admin]", error.message);
    return NextResponse.json({ error: "No se pudo completar. Probá de nuevo." }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
