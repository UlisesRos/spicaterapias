import { NextRequest, NextResponse } from "next/server";
import { requireStudent } from "@/lib/aula/auth";
import { getAccessibleLesson } from "@/lib/aula/data";
import { supabaseAdmin } from "@/lib/supabase";

const BUCKET = "course-materials";
const EXPIRA_SEGUNDOS = 300;

/**
 * Sirve el PDF de una clase. Verifica sesión + inscripción y redirige a una
 * URL firmada de Supabase Storage que vence en 5 minutos: el enlace real del
 * archivo nunca queda expuesto de forma permanente.
 */
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ lessonId: string }> }
) {
  const { session, error } = await requireStudent();
  if (error) return error;

  const { lessonId } = await params;
  const lesson = await getAccessibleLesson(lessonId, session.studentId);
  if (!lesson?.pdf_path) return NextResponse.json({ error: "Material no encontrado" }, { status: 404 });

  const descargar = req.nextUrl.searchParams.get("descargar") === "1";
  const { data, error: signError } = await supabaseAdmin.storage
    .from(BUCKET)
    .createSignedUrl(
      lesson.pdf_path,
      EXPIRA_SEGUNDOS,
      descargar ? { download: lesson.pdf_nombre || "material.pdf" } : undefined
    );

  if (signError || !data) {
    return NextResponse.json({ error: "No se pudo abrir el material" }, { status: 500 });
  }

  return NextResponse.redirect(data.signedUrl, {
    status: 302,
    headers: { "Cache-Control": "private, no-store" },
  });
}
