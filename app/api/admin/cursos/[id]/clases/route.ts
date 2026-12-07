import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/apiAuth";
import { supabaseAdmin } from "@/lib/supabase";
import { LESSON_ADMIN_COLS, getContenido, lessonUpdates, replaceContenido } from "@/lib/aula/admin";

type Ctx = { params: Promise<{ id: string }> };

export async function GET(_req: NextRequest, { params }: Ctx) {
  const authError = await requireAuth();
  if (authError) return authError;
  const { id } = await params;

  const { data: lessons } = await supabaseAdmin
    .from("course_lessons")
    .select(LESSON_ADMIN_COLS)
    .eq("course_id", id)
    .order("orden");
  const contenido = await getContenido((lessons ?? []).map((l) => l.id));
  return NextResponse.json((lessons ?? []).map((l) => ({ ...l, contenido: contenido.get(l.id) ?? [] })));
}

export async function POST(req: NextRequest, { params }: Ctx) {
  const authError = await requireAuth();
  if (authError) return authError;
  const { id } = await params;
  const body = await req.json().catch(() => ({}));

  let updates: Record<string, unknown>;
  try {
    updates = lessonUpdates({ titulo: "Clase nueva", publicado: false, ...body });
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 400 });
  }

  const { data: last } = await supabaseAdmin
    .from("course_lessons")
    .select("orden")
    .eq("course_id", id)
    .order("orden", { ascending: false })
    .limit(1)
    .maybeSingle();

  const { data, error } = await supabaseAdmin
    .from("course_lessons")
    .insert({ ...updates, course_id: id, orden: (last?.orden ?? 0) + 1 })
    .select(LESSON_ADMIN_COLS)
    .single();
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });

  const contenido =
    body.contenido !== undefined ? await replaceContenido(data.id, body.contenido).catch(() => []) : [];
  return NextResponse.json({ ...data, contenido }, { status: 201 });
}
