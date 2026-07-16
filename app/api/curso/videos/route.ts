import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { verifyStudentSession, STUDENT_COOKIE } from "@/lib/courseAuth";
import { supabaseAdmin } from "@/lib/supabase";

// Lista de clases para el aula — NUNCA devuelve youtube_id.
export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get(STUDENT_COOKIE)?.value;
  if (!token) return NextResponse.json({ error: "No autorizado" }, { status: 401 });

  const session = await verifyStudentSession(token);
  if (!session) return NextResponse.json({ error: "Sesión inválida" }, { status: 401 });

  const { data } = await supabaseAdmin
    .from("course_videos")
    .select("id, titulo, descripcion, orden, duracion") // NO youtube_id
    .order("orden");

  return NextResponse.json(data ?? []);
}
