import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { verifyStudentSession, STUDENT_COOKIE } from "@/lib/courseAuth";
import { supabaseAdmin } from "@/lib/supabase";

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get(STUDENT_COOKIE)?.value;
  if (!token) return NextResponse.json({ authenticated: false });

  const session = await verifyStudentSession(token);
  if (!session) return NextResponse.json({ authenticated: false });

  // Traer el nombre para saludar al alumno en el aula
  const { data } = await supabaseAdmin
    .from("course_students")
    .select("nombre")
    .eq("id", session.studentId)
    .single();

  return NextResponse.json({
    authenticated: true,
    email: session.email,
    nombre: data?.nombre ?? null,
  });
}
