import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { STUDENT_COOKIE } from "@/lib/courseAuth";

export async function POST() {
  const cookieStore = await cookies();
  cookieStore.delete(STUDENT_COOKIE);
  return NextResponse.json({ ok: true });
}
