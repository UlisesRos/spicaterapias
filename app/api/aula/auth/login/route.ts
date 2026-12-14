import { NextRequest, NextResponse, after } from "next/server";
import { authenticate, hashPassword, startSession } from "@/lib/aula/auth";
import { supabaseAdmin } from "@/lib/supabase";

// El formulario de ingreso lo llama al abrirse: despierta la función para que
// el ingreso real no pague el arranque en frío.
export function GET() {
  return new NextResponse(null, { status: 204, headers: { "Cache-Control": "no-store" } });
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const email = typeof body.email === "string" ? body.email : "";
  const password = typeof body.password === "string" ? body.password : "";
  if (!email || !password) {
    return NextResponse.json({ error: "Completá tu email y tu contraseña." }, { status: 400 });
  }

  const result = await authenticate(email, password);
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: result.status });
  }

  try {
    await startSession(result.student);
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 500 });
  }

  // Contraseñas guardadas con el costo anterior: se re-guardan con el actual
  // después de responder, así el próximo ingreso ya es más rápido.
  if (result.rehash) {
    const id = result.student.id;
    after(async () => {
      try {
        const password_hash = await hashPassword(password);
        await supabaseAdmin.from("course_students").update({ password_hash }).eq("id", id);
      } catch (e) {
        console.error("[aula] rehash:", (e as Error).message);
      }
    });
  }

  return NextResponse.json({ ok: true });
}
