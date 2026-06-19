import { cookies } from "next/headers";
import { verifySession, COOKIE_NAME } from "./auth";
import { NextResponse } from "next/server";

export async function requireAuth(): Promise<NextResponse | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;

  if (!token || !(await verifySession(token))) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  return null;
}
