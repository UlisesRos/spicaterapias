import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/apiAuth";
import { supabaseAdmin } from "@/lib/supabase";
import { COURSE_COLS, courseUpdates, toSlug } from "@/lib/aula/admin";

export async function GET() {
  const authError = await requireAuth();
  if (authError) return authError;

  const [{ data: courses }, { data: lessons }, { data: enrollments }] = await Promise.all([
    supabaseAdmin.from("courses").select(COURSE_COLS).order("orden").order("created_at"),
    supabaseAdmin.from("course_lessons").select("course_id, publicado, video_ref"),
    supabaseAdmin.from("course_enrollments").select("course_id, activo"),
  ]);

  const result = (courses ?? []).map((c) => {
    const ls = (lessons ?? []).filter((l) => l.course_id === c.id);
    return {
      ...c,
      clases: ls.length,
      clasesConVideo: ls.filter((l) => l.video_ref).length,
      alumnos: (enrollments ?? []).filter((e) => e.course_id === c.id && e.activo).length,
    };
  });
  return NextResponse.json(result);
}

export async function POST(req: NextRequest) {
  const authError = await requireAuth();
  if (authError) return authError;

  const body = await req.json().catch(() => ({}));
  let updates: Record<string, unknown>;
  try {
    updates = courseUpdates({ estado: "borrador", ...body });
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 400 });
  }
  if (!updates.titulo) return NextResponse.json({ error: "El nombre del curso es obligatorio." }, { status: 400 });
  if (!updates.slug) updates.slug = toSlug(String(updates.titulo));

  const { data: last } = await supabaseAdmin
    .from("courses")
    .select("orden")
    .order("orden", { ascending: false })
    .limit(1)
    .maybeSingle();
  updates.orden = (last?.orden ?? 0) + 1;

  const { data, error } = await supabaseAdmin.from("courses").insert(updates).select(COURSE_COLS).single();
  if (error) {
    const msg = /duplicate|unique/i.test(error.message)
      ? "Ya existe un curso con esa dirección. Cambiá el nombre o la dirección."
      : error.message;
    return NextResponse.json({ error: msg }, { status: 400 });
  }
  return NextResponse.json({ ...data, clases: 0, clasesConVideo: 0, alumnos: 0 }, { status: 201 });
}
