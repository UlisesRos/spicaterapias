import { SignJWT, jwtVerify } from "jose";
import bcrypt from "bcryptjs";
import { supabaseAdmin } from "./supabase";
import type { CourseStudent } from "./supabase";

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET!);
export const STUDENT_COOKIE = "spica_student_session";
export const STUDENT_COOKIE_MAX_AGE = 60 * 60 * 24 * 90; // 90 días

export type StudentSession = {
  studentId: string;
  sessionToken: string;
  email: string;
};

/** Crea el JWT de sesión para un alumno */
export async function createStudentSession(
  student: CourseStudent,
  sessionToken: string
): Promise<string> {
  return new SignJWT({
    studentId: student.id,
    sessionToken,
    email: student.email,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("90d")
    .sign(JWT_SECRET);
}

/** Verifica el JWT y valida que el sessionToken siga siendo válido en DB */
export async function verifyStudentSession(
  token: string
): Promise<StudentSession | null> {
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    const session = payload as unknown as StudentSession;

    // Validar contra DB para detectar sesiones invalidadas (otro login)
    const { data } = await supabaseAdmin
      .from("course_students")
      .select("id, session_token, activo")
      .eq("id", session.studentId)
      .single();

    if (!data || !data.activo || data.session_token !== session.sessionToken) {
      return null;
    }

    return session;
  } catch {
    return null;
  }
}

/** Valida email/password y rota el session_token (invalida sesión anterior) */
export async function authenticateStudent(
  email: string,
  password: string
): Promise<{ student: CourseStudent; sessionToken: string } | null> {
  const { data: student } = await supabaseAdmin
    .from("course_students")
    .select("*")
    .eq("email", email.toLowerCase().trim())
    .eq("activo", true)
    .single();

  if (!student) return null;

  const valid = await bcrypt.compare(password, student.password_hash);
  if (!valid) return null;

  // Rotar session_token — invalida cualquier sesión anterior
  const sessionToken = crypto.randomUUID();
  await supabaseAdmin
    .from("course_students")
    .update({ session_token: sessionToken, last_login: new Date().toISOString() })
    .eq("id", student.id);

  return { student, sessionToken };
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12);
}
