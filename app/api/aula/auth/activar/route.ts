import { NextRequest, NextResponse } from "next/server";
import { consumeToken, hashPassword, peekToken, startSession, validarPassword } from "@/lib/aula/auth";
import { supabaseAdmin } from "@/lib/supabase";

// Crear contraseña (invitación) o restablecerla (recuperación) con un enlace de un solo uso.
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const info = await peekToken(typeof body.token === "string" ? body.token : null);
  if (!info) {
    return NextResponse.json(
      { error: "Este enlace ya se usó o venció. Pedile a Silvana uno nuevo." },
      { status: 410 }
    );
  }

  const pwError = validarPassword(body.password);
  if (pwError) return NextResponse.json({ error: pwError }, { status: 400 });

  const nombre = typeof body.nombre === "string" ? body.nombre.trim().slice(0, 120) : "";
  if (info.tipo === "invitacion" && !nombre) {
    return NextResponse.json({ error: "Contanos tu nombre." }, { status: 400 });
  }

  if (!(await consumeToken(info.id))) {
    return NextResponse.json({ error: "Este enlace ya se usó." }, { status: 410 });
  }

  const updates: Record<string, unknown> = {
    password_hash: await hashPassword(body.password),
    failed_attempts: 0,
    locked_until: null,
  };
  if (info.tipo === "invitacion") updates.nombre = nombre;

  const { error } = await supabaseAdmin.from("course_students").update(updates).eq("id", info.student.id);
  if (error) return NextResponse.json({ error: "No pudimos guardar la contraseña." }, { status: 500 });

  await startSession({ id: info.student.id, email: info.student.email });
  return NextResponse.json({ ok: true });
}
