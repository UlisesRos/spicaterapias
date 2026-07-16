import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/apiAuth";
import { supabaseAdmin } from "@/lib/supabase";
import { replaceContenido } from "@/lib/courseVideos";
import { extractYouTubeId } from "@/lib/youtube";

const VIDEO_COLS = "id, curso_id, titulo, descripcion, orden, youtube_id, duracion, created_at";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const authError = await requireAuth();
  if (authError) return authError;

  const { id } = await params;
  const body = await req.json();
  const updates: Record<string, unknown> = {};

  if (body.titulo !== undefined) {
    const t = String(body.titulo).trim();
    if (!t) return NextResponse.json({ error: "El título no puede estar vacío" }, { status: 400 });
    updates.titulo = t;
  }
  if (body.descripcion !== undefined) updates.descripcion = String(body.descripcion).trim() || null;
  if (body.orden !== undefined && Number.isFinite(Number(body.orden))) updates.orden = Number(body.orden);
  if (body.youtube_id !== undefined) updates.youtube_id = extractYouTubeId(String(body.youtube_id));
  if (body.duracion !== undefined) updates.duracion = String(body.duracion).trim() || null;

  let video;
  if (Object.keys(updates).length > 0) {
    const { data, error } = await supabaseAdmin
      .from("course_videos")
      .update(updates)
      .eq("id", id)
      .select(VIDEO_COLS)
      .single();
    if (error) return NextResponse.json({ error: error.message }, { status: 400 });
    video = data;
  } else {
    const { data } = await supabaseAdmin.from("course_videos").select(VIDEO_COLS).eq("id", id).single();
    video = data;
  }

  if (!video) return NextResponse.json({ error: "Clase no encontrada" }, { status: 404 });

  let contenido;
  if (body.contenido !== undefined) {
    contenido = await replaceContenido(id, body.contenido);
  } else {
    const { data } = await supabaseAdmin
      .from("course_content")
      .select("id, video_id, titulo, cuerpo, created_at")
      .eq("video_id", id)
      .order("created_at", { ascending: true });
    contenido = data ?? [];
  }

  return NextResponse.json({ ...video, contenido });
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const authError = await requireAuth();
  if (authError) return authError;

  const { id } = await params;
  // course_content se borra en cascada (FK ON DELETE CASCADE)
  await supabaseAdmin.from("course_videos").delete().eq("id", id);
  return NextResponse.json({ ok: true });
}
