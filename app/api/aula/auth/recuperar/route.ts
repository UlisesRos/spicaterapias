import { NextRequest, NextResponse, after } from "next/server";
import { createToken, siteOrigin } from "@/lib/aula/auth";
import { sendRecuperacion } from "@/lib/aula/mail";
import { supabaseAdmin } from "@/lib/supabase";

// Siempre responde lo mismo, exista o no el email (no revela cuentas).
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const email = typeof body.email === "string" ? body.email.toLowerCase().trim() : "";

  if (email) {
    // El origen se resuelve ahora (puede leer headers); el resto corre después
    // de responder, así el tiempo de respuesta no revela si la cuenta existe.
    const origin = await siteOrigin();
    after(() => enviarRecuperacion(email, origin).catch((e) => console.error("[aula] recuperar:", e)));
  }

  return NextResponse.json({ ok: true });
}

async function enviarRecuperacion(email: string, origin: string) {
  {
    const { data: s } = await supabaseAdmin
      .from("course_students")
      .select("id, email, nombre, activo, password_hash")
      .eq("email", email)
      .maybeSingle();

    if (s && s.activo && s.password_hash) {
      // Evita spam: como máximo un enlace cada 2 minutos por cuenta.
      const { data: reciente } = await supabaseAdmin
        .from("course_tokens")
        .select("id")
        .eq("student_id", s.id)
        .eq("tipo", "recuperacion")
        .gt("created_at", new Date(Date.now() - 120_000).toISOString())
        .limit(1);

      if (!reciente?.length) {
        const token = await createToken(s.id, "recuperacion");
        const url = `${origin}/aula/restablecer?token=${token}`;
        await sendRecuperacion({ to: s.email, nombre: s.nombre, url });
      }
    }
  }
}
