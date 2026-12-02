import { NextResponse } from "next/server";
import { getStudentSession } from "@/lib/aula/auth";
import { supabaseAdmin } from "@/lib/supabase";

// Consultado periódicamente por el aula: si otra sesión desplazó a esta,
// responde authenticated:false y el cliente vuelve al ingreso.
export async function GET() {
  const session = await getStudentSession();
  if (!session) {
    return NextResponse.json({ authenticated: false }, { headers: { "Cache-Control": "no-store" } });
  }
  await supabaseAdmin
    .from("course_students")
    .update({ last_seen_at: new Date().toISOString() })
    .eq("id", session.studentId);
  return NextResponse.json({ authenticated: true }, { headers: { "Cache-Control": "no-store" } });
}
