import { NextRequest, NextResponse } from "next/server";
import { consumeToken, hashPassword, peekToken, startSession, validarPassword } from "@/lib/aula/auth";

// Precalentado desde el formulario al abrirse (ver PasswordForm).
export function GET() {
  return new NextResponse(null, { status: 204, headers: { "Cache-Control": "no-store" } });
}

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

  // El hash se calcula mientras se consume el enlace (en paralelo).
  const [consumido, password_hash] = await Promise.all([consumeToken(info.id), hashPassword(body.password)]);
  if (!consumido) {
    return NextResponse.json({ error: "Este enlace ya se usó." }, { status: 410 });
  }

  // Contraseña, nombre y sesión nueva en una sola escritura.
  const updates: Record<string, unknown> = { password_hash };
  if (info.tipo === "invitacion") updates.nombre = nombre;

  try {
    await startSession({ id: info.student.id, email: info.student.email, loginCount: info.student.loginCount }, updates);
  } catch {
    return NextResponse.json({ error: "No pudimos guardar la contraseña." }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
