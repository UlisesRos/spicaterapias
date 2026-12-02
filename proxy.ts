import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET!);
const COOKIE_NAME = "spica_admin_session";
// Mismo valor que STUDENT_COOKIE en lib/aula/auth.ts. Se define acá para
// no arrastrar bcrypt/supabase al bundle del proxy.
const STUDENT_COOKIE = "spica_student_session";
const INGRESO_URL = "/aula/ingresar";
// Rutas del aula que no requieren sesión (ingreso, invitación, recuperación).
const AULA_PUBLICAS = ["/aula/ingresar", "/aula/activar", "/aula/recuperar", "/aula/restablecer"];

function withPathnameHeader(request: NextRequest): NextResponse {
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-pathname", request.nextUrl.pathname);
  return NextResponse.next({ request: { headers: requestHeaders } });
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // ── Aula (plataforma de cursos) ──
  // Chequeo optimista de la firma del JWT. La validación completa contra la
  // base (sesión única, inscripción) la hacen las páginas y las API routes.
  if (pathname === "/aula" || pathname.startsWith("/aula/")) {
    if (AULA_PUBLICAS.some((p) => pathname === p || pathname.startsWith(`${p}/`))) {
      return withPathnameHeader(request);
    }

    const token = request.cookies.get(STUDENT_COOKIE)?.value;
    const loginUrl = new URL(INGRESO_URL, request.url);
    if (pathname !== "/aula") loginUrl.searchParams.set("next", pathname);

    if (!token) return NextResponse.redirect(loginUrl);

    try {
      const { payload } = await jwtVerify(token, JWT_SECRET);
      if (typeof payload.studentId !== "string") throw new Error("no student");
      return withPathnameHeader(request);
    } catch {
      const response = NextResponse.redirect(loginUrl);
      response.cookies.delete(STUDENT_COOKIE);
      return response;
    }
  }

  // ── Panel de administración ──
  if (!pathname.startsWith("/admin")) return NextResponse.next();

  if (pathname === "/admin/login") return withPathnameHeader(request);

  const token = request.cookies.get(COOKIE_NAME)?.value;

  if (!token) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }

  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    // Una cookie de alumno firmada con el mismo secreto no habilita el admin.
    if (payload.admin !== true) throw new Error("no admin");
    return withPathnameHeader(request);
  } catch {
    const response = NextResponse.redirect(new URL("/admin/login", request.url));
    response.cookies.delete(COOKIE_NAME);
    return response;
  }
}

export const config = {
  matcher: [
    "/admin/:path*",
    "/aula",
    "/aula/:path*",
  ],
};
