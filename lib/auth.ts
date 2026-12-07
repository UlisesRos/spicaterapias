import { createHash, timingSafeEqual } from "node:crypto";
import { SignJWT, jwtVerify } from "jose";

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET!);
const COOKIE_NAME = "spica_admin_session";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 30; // 30 días

export async function createSession(): Promise<string> {
  return new SignJWT({ admin: true })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("30d")
    .sign(JWT_SECRET);
}

export async function verifySession(token: string): Promise<boolean> {
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    // El secreto se comparte con las sesiones de alumnos: exigir el claim de admin.
    return payload.admin === true;
  } catch {
    return false;
  }
}

const digest = (v: string) => createHash("sha256").update(v).digest();

/** Compara en tiempo constante. Sin variables configuradas, nadie entra. */
export function validateCredentials(username: unknown, password: unknown): boolean {
  const u = process.env.ADMIN_USERNAME;
  const p = process.env.ADMIN_PASSWORD;
  if (!u || !p || typeof username !== "string" || typeof password !== "string") return false;
  const okU = timingSafeEqual(digest(username), digest(u));
  const okP = timingSafeEqual(digest(password), digest(p));
  return okU && okP;
}

export { COOKIE_NAME, COOKIE_MAX_AGE };
