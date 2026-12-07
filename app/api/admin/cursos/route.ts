import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/apiAuth";
import { supabaseAdmin } from "@/lib/supabase";
import { COURSE_COLS, courseUpdates, syncHorarios, toSlug } from "@/lib/aula/admin";
import { hhmm, ordenarHorarios, parseHorarios, type HorarioInput } from "@/lib/aula/horarios";

export async function GET() {
  const authError = await requireAuth();
  if (authError) return authError;

  const [{ data: courses }, { data: lessons }, { data: enrollments }, { data: schedules }] = await Promise.all([
    supabaseAdmin.from("courses").select(COURSE_COLS).order("orden").order("created_at"),
    supabaseAdmin.from("course_lessons").select("course_id, publicado, video_ref"),
    supabaseAdmin.from("course_enrollments").select("course_id, activo"),
    supabaseAdmin.from("course_schedules").select("id, course_id, dia, hora_inicio, hora_fin"),
  ]);

  const result = (courses ?? []).map((c) => {
    const ls = (lessons ?? []).filter((l) => l.course_id === c.id);
    return {
      ...c,
      clases: ls.length,
      clasesConVideo: ls.filter((l) => l.video_ref).length,
      alumnos: (enrollments ?? []).filter((e) => e.course_id === c.id && e.activo).length,
      horarios: ordenarHorarios(
        (schedules ?? [])
          .filter((h) => h.course_id === c.id)
          .map((h) => ({ id: h.id, dia: h.dia, hora_inicio: hhmm(h.hora_inicio), hora_fin: hhmm(h.hora_fin) }))
      ),
    };
  });
  return NextResponse.json(result);
}

export async function POST(req: NextRequest) {
  const authError = await requireAuth();
  if (authError) return authError;

  const body = await req.json().catch(() => ({}));
  let updates: Record<string, unknown>;
  let horarios: HorarioInput[];
  try {
    horarios = parseHorarios(body.horarios).map(({ dia, hora_inicio, hora_fin }) => ({ dia, hora_inicio, hora_fin }));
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
  let guardados: Awaited<ReturnType<typeof syncHorarios>> = [];
  let avisoHorarios: string | undefined;
  if (horarios.length) {
    try {
      guardados = await syncHorarios(data.id, horarios);
    } catch (e) {
      console.error("[admin] horarios al crear curso:", (e as Error).message);
      avisoHorarios = "El curso se creó, pero no se pudieron guardar los horarios. Cargalos desde Ajustes.";
    }
  }
  return NextResponse.json(
    { ...data, clases: 0, clasesConVideo: 0, alumnos: 0, horarios: guardados, avisoHorarios },
    { status: 201 }
  );
}
