import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET!);
const COOKIE_NAME = "spica_admin_session";
// Mismo valor que STUDENT_COOKIE en lib/courseAuth.ts — se define aquí para
// no arrastrar bcrypt/supabase al bundle del proxy.
const STUDENT_COOKIE = "spica_student_session";
const ACCESO_URL = "/cursos/tarot-terapeutico/acceso";

function withPathnameHeader(request: NextRequest): NextResponse {
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-pathname", request.nextUrl.pathname);
  return NextResponse.next({ request: { headers: requestHeaders } });
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // ── Aula del curso: requiere sesión de alumno ──
  // Chequeo optimista de la firma del JWT. La validación completa contra la DB
  // (sesión única) la hacen las API routes al pedir los videos/contenido.
  if (pathname.startsWith("/cursos/tarot-terapeutico/aula")) {
    const token = request.cookies.get(STUDENT_COOKIE)?.value;

    if (!token) {
      return NextResponse.redirect(new URL(ACCESO_URL, request.url));
    }

    try {
      await jwtVerify(token, JWT_SECRET);
      return NextResponse.next();
    } catch {
      const response = NextResponse.redirect(new URL(ACCESO_URL, request.url));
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
    await jwtVerify(token, JWT_SECRET);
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
    "/cursos/tarot-terapeutico/aula",
    "/cursos/tarot-terapeutico/aula/:path*",
  ],
};
