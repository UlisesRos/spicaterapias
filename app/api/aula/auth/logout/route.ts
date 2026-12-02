import { NextResponse } from "next/server";
import { endSession, getStudentSession } from "@/lib/aula/auth";
import { supabaseAdmin } from "@/lib/supabase";

export async function POST() {
  const session = await getStudentSession();
  if (session) {
    // Invalida el token en la base: la cookie deja de servir aunque alguien la copie.
    await supabaseAdmin
      .from("course_students")
      .update({ session_token: null })
      .eq("id", session.studentId)
      .eq("session_token", session.sessionToken);
  }
  await endSession();
  return NextResponse.json({ ok: true });
}
