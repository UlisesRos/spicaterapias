import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/apiAuth";
import { supabaseAdmin } from "@/lib/supabase";
import { createToken, siteOrigin } from "@/lib/aula/auth";
import { sendInvitacion, sendRecuperacion } from "@/lib/aula/mail";

/**
 * Genera un enlace nuevo para el alumno: de invitación si todavía no creó su
 * contraseña, o para restablecerla si ya la tiene. El anterior deja de servir.
 */
export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const authError = await requireAuth();
  if (authError) return authError;
  const { id } = await params;
  const body = await req.json().catch(() => ({}));

  const { data: s } = await supabaseAdmin
    .from("course_students")
    .select("id, nombre, email, password_hash")
    .eq("id", id)
    .maybeSingle();
  if (!s) return NextResponse.json({ error: "Alumno no encontrado" }, { status: 404 });

  const origin = await siteOrigin();
  const tipo = s.password_hash ? "recuperacion" : "invitacion";
  const token = await createToken(s.id, tipo);
  const url = `${origin}/aula/${tipo === "invitacion" ? "activar" : "restablecer"}?token=${token}`;

  let curso: string | null = null;
  if (typeof body.cursoId === "string") {
    const { data: c } = await supabaseAdmin.from("courses").select("titulo").eq("id", body.cursoId).maybeSingle();
    curso = c?.titulo ?? null;
  }

  let emailEnviado = false;
  if (body.enviarEmail !== false) {
    emailEnviado =
      tipo === "invitacion"
        ? await sendInvitacion({ to: s.email, nombre: s.nombre, curso, url })
        : await sendRecuperacion({ to: s.email, nombre: s.nombre, url });
  }

  return NextResponse.json({ url, tipo, emailEnviado, nombre: s.nombre, email: s.email });
}
