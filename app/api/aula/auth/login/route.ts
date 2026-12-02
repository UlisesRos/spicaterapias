import { NextRequest, NextResponse } from "next/server";
import { authenticate, startSession } from "@/lib/aula/auth";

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

  await startSession(result.student);
  return NextResponse.json({ ok: true });
}
