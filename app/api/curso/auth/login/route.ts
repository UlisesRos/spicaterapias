import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import {
  authenticateStudent,
  createStudentSession,
  STUDENT_COOKIE,
  STUDENT_COOKIE_MAX_AGE,
} from "@/lib/courseAuth";

export async function POST(req: NextRequest) {
  const { email, password } = await req.json();
  if (!email || !password) {
    return NextResponse.json({ error: "Datos incompletos" }, { status: 400 });
  }

  const result = await authenticateStudent(email, password);
  if (!result) {
    return NextResponse.json(
      { error: "Email o contraseña incorrectos, o cuenta inactiva" },
      { status: 401 }
    );
  }

  const jwt = await createStudentSession(result.student, result.sessionToken);
  const cookieStore = await cookies();
  cookieStore.set(STUDENT_COOKIE, jwt, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: STUDENT_COOKIE_MAX_AGE,
    path: "/",
  });

  return NextResponse.json({ ok: true });
}
