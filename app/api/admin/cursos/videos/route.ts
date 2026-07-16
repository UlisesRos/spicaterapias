import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/apiAuth";
import { supabaseAdmin } from "@/lib/supabase";
import { replaceContenido } from "@/lib/courseVideos";
import { extractYouTubeId } from "@/lib/youtube";

const CURSO_ID = "tarot-terapeutico";
const VIDEO_COLS = "id, curso_id, titulo, descripcion, orden, youtube_id, duracion, created_at";

// Lista de clases para el admin — CON youtube_id y contenido teórico.
export async function GET() {
  const authError = await requireAuth();
  if (authError) return authError;

  const [{ data: videos }, { data: contenido }] = await Promise.all([
    supabaseAdmin.from("course_videos").select(VIDEO_COLS).order("orden"),
    supabaseAdmin
      .from("course_content")
      .select("id, video_id, titulo, cuerpo, created_at")
      .order("created_at", { ascending: true }),
  ]);

  const porVideo = new Map<string, unknown[]>();
  (contenido ?? []).forEach((c) => {
    const arr = porVideo.get(c.video_id) ?? [];
    arr.push(c);
    porVideo.set(c.video_id, arr);
  });

  const result = (videos ?? []).map((v) => ({
    ...v,
    contenido: porVideo.get(v.id) ?? [],
  }));

  return NextResponse.json(result);
}

// Crear una clase nueva (queda al final del orden si no se especifica).
export async function POST(req: NextRequest) {
  const authError = await requireAuth();
  if (authError) return authError;

  const body = await req.json();
  const titulo = (body.titulo ?? "").trim();
  if (!titulo) {
    return NextResponse.json({ error: "El título es obligatorio" }, { status: 400 });
  }

  let orden = Number(body.orden);
  if (!Number.isFinite(orden)) {
    const { data: last } = await supabaseAdmin
      .from("course_videos")
      .select("orden")
      .order("orden", { ascending: false })
      .limit(1)
      .maybeSingle();
    orden = (last?.orden ?? 0) + 1;
  }

  const { data: video, error } = await supabaseAdmin
    .from("course_videos")
    .insert({
      curso_id: CURSO_ID,
      titulo,
      descripcion: (body.descripcion ?? "").trim() || null,
      orden,
      youtube_id: extractYouTubeId(body.youtube_id ?? ""),
      duracion: (body.duracion ?? "").trim() || null,
    })
    .select(VIDEO_COLS)
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  const contenido = await replaceContenido(video.id, body.contenido);
  return NextResponse.json({ ...video, contenido }, { status: 201 });
}
