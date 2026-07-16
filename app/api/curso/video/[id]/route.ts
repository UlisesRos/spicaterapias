import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { verifyStudentSession, STUDENT_COOKIE } from "@/lib/courseAuth";
import { supabaseAdmin } from "@/lib/supabase";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const cookieStore = await cookies();
  const token = cookieStore.get(STUDENT_COOKIE)?.value;

  if (!token) return NextResponse.json({ error: "No autorizado" }, { status: 401 });

  const session = await verifyStudentSession(token);
  if (!session) return NextResponse.json({ error: "Sesión inválida" }, { status: 401 });

  const { id } = await params;
  const { data: video } = await supabaseAdmin
    .from("course_videos")
    .select("id, titulo, descripcion, orden, youtube_id, duracion")
    .eq("id", id)
    .single();

  if (!video) return NextResponse.json({ error: "No encontrado" }, { status: 404 });

  // Contenido teórico de la clase (protegido por la misma sesión de alumno)
  const { data: contenido } = await supabaseAdmin
    .from("course_content")
    .select("id, titulo, cuerpo, created_at")
    .eq("video_id", id)
    .order("created_at", { ascending: true });

  // Devolver con el youtube_id — el frontend construye el embed
  return NextResponse.json({
    ...video,
    contenido: contenido ?? [],
    studentEmail: session.email,
  });
}
