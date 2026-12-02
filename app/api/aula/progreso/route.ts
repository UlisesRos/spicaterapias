import { NextRequest, NextResponse } from "next/server";
import { requireStudent } from "@/lib/aula/auth";
import { getAccessibleLesson } from "@/lib/aula/data";
import { supabaseAdmin } from "@/lib/supabase";

// Marca o desmarca una clase como completada.
export async function POST(req: NextRequest) {
  const { session, error } = await requireStudent();
  if (error) return error;

  const body = await req.json().catch(() => ({}));
  const lessonId = typeof body.lessonId === "string" ? body.lessonId : "";
  const lesson = await getAccessibleLesson(lessonId, session.studentId);
  if (!lesson) return NextResponse.json({ error: "Clase no encontrada" }, { status: 404 });

  const completada = body.completada === true;
  const { error: dbError } = await supabaseAdmin.from("lesson_progress").upsert(
    {
      student_id: session.studentId,
      lesson_id: lesson.id,
      completed_at: completada ? new Date().toISOString() : null,
      last_viewed_at: new Date().toISOString(),
    },
    { onConflict: "student_id,lesson_id" }
  );
  if (dbError) return NextResponse.json({ error: "No se pudo guardar" }, { status: 500 });

  return NextResponse.json({ ok: true, completada });
}
