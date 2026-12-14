import { createHash, randomBytes } from "node:crypto";
import { cookies, headers } from "next/headers";
import { NextResponse } from "next/server";
import { cache } from "react";
import { SignJWT, jwtVerify } from "jose";
import bcrypt from "bcryptjs";
import { supabaseAdmin } from "@/lib/supabase";

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET!);

export const STUDENT_COOKIE = "spica_student_session";
export const STUDENT_COOKIE_MAX_AGE = 60 * 60 * 24 * 60; // 60 días

const MAX_INTENTOS = 5;
const BLOQUEO_MINUTOS = 15;

export const INVITACION_TTL_HORAS = 24 * 14;
export const RECUPERACION_TTL_HORAS = 2;

export type StudentSession = {
  studentId: string;
  sessionToken: string;
  email: string;
  nombre: string;
};

/* ─── Contraseñas ─────────────────────────────────────────────── */

// Costo 10: ~4 veces más rápido que 12 en las funciones de Vercel y sigue
// dentro de lo recomendado. Los hashes viejos (costo 12) se actualizan solos
// la próxima vez que el alumno ingresa (ver necesitaRehash).
const BCRYPT_COST = 10;

export function hashPassword(password: string) {
  return bcrypt.hash(password, BCRYPT_COST);
}

export function necesitaRehash(hash: string) {
  try {
    return bcrypt.getRounds(hash) !== BCRYPT_COST;
  } catch {
    return false;
  }
}

export function validarPassword(password: unknown): string | null {
  if (typeof password !== "string" || password.length < 8) {
    return "La contraseña tiene que tener al menos 8 caracteres.";
  }
  if (password.length > 200) return "La contraseña es demasiado larga.";
  return null;
}

/* ─── Sesión ──────────────────────────────────────────────────── */

async function signSession(studentId: string, sessionToken: string, email: string) {
  return new SignJWT({ studentId, sessionToken, email })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("60d")
    .sign(JWT_SECRET);
}

/**
 * Inicia una sesión nueva para el alumno. Rota el session_token en la base:
 * cualquier otra sesión abierta (otra computadora, otro celular) queda
 * invalidada en el acto. Es la regla de "una sola sesión activa".
 */
export async function startSession(
  student: { id: string; email: string; loginCount?: number | null },
  extra: Record<string, unknown> = {}
) {
  const sessionToken = crypto.randomUUID();
  const h = await headers();
  const ip = (h.get("x-forwarded-for") ?? "").split(",")[0].trim() || null;
  const ua = h.get("user-agent")?.slice(0, 300) ?? null;

  // Una sola escritura (antes eran una lectura + una escritura): cada viaje a
  // la base suma demora al ingreso.
  const { error } = await supabaseAdmin
    .from("course_students")
    .update({
      ...extra,
      session_token: sessionToken,
      last_login: new Date().toISOString(),
      last_seen_at: new Date().toISOString(),
      login_count: (student.loginCount ?? 0) + 1,
      failed_attempts: 0,
      locked_until: null,
      last_ip: ip,
      last_user_agent: ua,
    })
    .eq("id", student.id);
  if (error) throw new Error("No pudimos iniciar la sesión. Probá de nuevo.");

  const jwt = await signSession(student.id, sessionToken, student.email);
  const cookieStore = await cookies();
  cookieStore.set(STUDENT_COOKIE, jwt, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: STUDENT_COOKIE_MAX_AGE,
    path: "/",
  });
}

export async function endSession() {
  const cookieStore = await cookies();
  cookieStore.delete(STUDENT_COOKIE);
}

/**
 * Devuelve la sesión del alumno si el JWT es válido Y coincide con el
 * session_token vigente en la base Y la cuenta está activa.
 */
// cache(): el layout y la página del aula comparten una sola consulta por pedido.
export const getStudentSession = cache(async function getStudentSession(): Promise<StudentSession | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(STUDENT_COOKIE)?.value;
  if (!token) return null;

  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    const studentId = payload.studentId as string;
    const sessionToken = payload.sessionToken as string;
    if (!studentId || !sessionToken) return null;

    const { data } = await supabaseAdmin
      .from("course_students")
      .select("id, email, nombre, session_token, activo")
      .eq("id", studentId)
      .single();

    if (!data || !data.activo || data.session_token !== sessionToken) return null;

    return { studentId: data.id, sessionToken, email: data.email, nombre: data.nombre };
  } catch {
    return null;
  }
});

/** Para route handlers: devuelve la sesión o una respuesta 401 lista. */
export async function requireStudent(): Promise<
  { session: StudentSession; error: null } | { session: null; error: NextResponse }
> {
  const session = await getStudentSession();
  if (!session) {
    return {
      session: null,
      error: NextResponse.json({ error: "Sesión inválida" }, { status: 401 }),
    };
  }
  return { session, error: null };
}

/* ─── Login con bloqueo por intentos fallidos ─────────────────── */

// Hash bcrypt real (costo 12) de una contraseña descartable: igualar tiempos
// cuando el email no existe, sin calcularlo en el primer pedido.
const DUMMY_HASH = "$2b$12$jdj4hi6RjAmxruQD6MUwnufVobE0cQixsRZXOazYC9jjE14obRt7a";
const dummyHash = async () => DUMMY_HASH;

export type LoginResult =
  | { ok: true; student: { id: string; email: string; loginCount: number | null }; rehash: boolean }
  | { ok: false; error: string; status: number };

export async function authenticate(emailRaw: string, password: string): Promise<LoginResult> {
  const email = emailRaw.toLowerCase().trim();
  const generic = { ok: false as const, error: "El email o la contraseña no coinciden.", status: 401 };

  const { data: student } = await supabaseAdmin
    .from("course_students")
    .select("id, email, password_hash, activo, failed_attempts, locked_until, login_count")
    .eq("email", email)
    .maybeSingle();

  if (!student) {
    // Igualamos el tiempo de respuesta para no revelar qué emails existen.
    await bcrypt.compare(password, await dummyHash());
    return generic;
  }

  // Sin contraseña todavía (invitación pendiente): misma respuesta que un email inexistente.
  if (!student.password_hash) {
    await bcrypt.compare(password, await dummyHash());
    return generic;
  }

  const bloqueada = !!student.locked_until && new Date(student.locked_until) > new Date();
  if (bloqueada) {
    // Mientras dure el bloqueo no se evalúa la contraseña: la respuesta es la
    // misma sea correcta o no, así no se puede seguir probando.
    await bcrypt.compare(password, await dummyHash());
    return {
      ok: false,
      status: 429,
      error: `Por seguridad pausamos el ingreso tras varios intentos fallidos. Probá de nuevo en ${BLOQUEO_MINUTOS} minutos o restablecé tu contraseña.`,
    };
  }

  const valid = await bcrypt.compare(password, student.password_hash);
  if (!valid) {
    // Incremento atómico en la base (evita saltear el límite con pedidos en paralelo).
    const { error } = await supabaseAdmin.rpc("aula_login_fallido", {
      p_student: student.id,
      p_max: MAX_INTENTOS,
      p_minutos: BLOQUEO_MINUTOS,
    });
    if (error) console.error("[aula] aula_login_fallido:", error.message);
    return generic;
  }

  if (!student.activo) {
    return {
      ok: false,
      status: 403,
      error: "Tu cuenta está pausada. Escribile a Silvana para reactivarla.",
    };
  }

  return {
    ok: true,
    student: { id: student.id, email: student.email, loginCount: student.login_count },
    rehash: necesitaRehash(student.password_hash),
  };
}

/* ─── Enlaces de un solo uso ──────────────────────────────────── */

export type TokenTipo = "invitacion" | "recuperacion";

function sha256(value: string) {
  return createHash("sha256").update(value).digest("hex");
}

/** Crea un enlace nuevo e invalida los anteriores del mismo tipo. */
export async function createToken(studentId: string, tipo: TokenTipo): Promise<string> {
  const raw = randomBytes(32).toString("base64url");
  const ttl = tipo === "invitacion" ? INVITACION_TTL_HORAS : RECUPERACION_TTL_HORAS;

  await supabaseAdmin
    .from("course_tokens")
    .update({ used_at: new Date().toISOString() })
    .eq("student_id", studentId)
    .eq("tipo", tipo)
    .is("used_at", null);

  const { error } = await supabaseAdmin.from("course_tokens").insert({
    student_id: studentId,
    token_hash: sha256(raw),
    tipo,
    expires_at: new Date(Date.now() + ttl * 3_600_000).toISOString(),
  });
  if (error) throw new Error("No se pudo generar el enlace. Intentá de nuevo.");

  return raw;
}

export type TokenInfo = {
  id: string;
  tipo: TokenTipo;
  student: { id: string; email: string; nombre: string; tienePassword: boolean; loginCount: number | null };
};

/** Valida un enlace sin consumirlo (para mostrar el formulario). */
export async function peekToken(raw: string | undefined | null): Promise<TokenInfo | null> {
  if (!raw || raw.length < 20 || raw.length > 100) return null;

  const { data } = await supabaseAdmin
    .from("course_tokens")
    .select("id, tipo, expires_at, used_at, course_students(id, email, nombre, password_hash, activo, login_count)")
    .eq("token_hash", sha256(raw))
    .maybeSingle();

  if (!data || data.used_at || new Date(data.expires_at) < new Date()) return null;
  const s = data.course_students as unknown as {
    id: string;
    email: string;
    nombre: string;
    password_hash: string | null;
    activo: boolean;
    login_count: number | null;
  } | null;
  if (!s || !s.activo) return null;

  return {
    id: data.id,
    tipo: data.tipo as TokenTipo,
    student: { id: s.id, email: s.email, nombre: s.nombre, tienePassword: !!s.password_hash, loginCount: s.login_count },
  };
}

/** Marca el enlace como usado. Devuelve false si alguien lo usó antes. */
export async function consumeToken(tokenId: string): Promise<boolean> {
  const { data } = await supabaseAdmin
    .from("course_tokens")
    .update({ used_at: new Date().toISOString() })
    .eq("id", tokenId)
    .is("used_at", null)
    .select("id");
  return !!data && data.length > 0;
}

/**
 * Origen público del sitio para armar los enlaces de invitación/recuperación.
 * Nunca se deriva de los headers en producción: un Host falsificado podría
 * hacer que el email lleve el token a un dominio ajeno.
 */
export async function siteOrigin(): Promise<string> {
  // En los deploys de prueba de Vercel el enlace tiene que volver a la misma
  // versión de prueba (el dominio real todavía puede no tener estos cambios).
  // VERCEL_BRANCH_URL / VERCEL_URL las define Vercel, no el visitante.
  if (process.env.VERCEL_ENV === "preview") {
    const host = process.env.VERCEL_BRANCH_URL ?? process.env.VERCEL_URL;
    if (host) return `https://${host}`;
  }
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  if (process.env.NODE_ENV === "production") return "https://spicaterapias.com.ar";
  const h = await headers();
  return `http://${h.get("host") ?? "localhost:3000"}`;
}
