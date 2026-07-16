import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/apiAuth";
import { supabaseAdmin } from "@/lib/supabase";
import { hashPassword } from "@/lib/courseAuth";

export async function GET() {
  const authError = await requireAuth();
  if (authError) return authError;

  const { data } = await supabaseAdmin
    .from("course_students")
    .select("id, nombre, email, activo, curso_id, last_login, created_at")
    .order("created_at", { ascending: false });

  return NextResponse.json(data ?? []);
}

export async function POST(req: NextRequest) {
  const authError = await requireAuth();
  if (authError) return authError;

  const { nombre, email, password } = await req.json();
  if (!nombre || !email || !password) {
    return NextResponse.json({ error: "Datos incompletos" }, { status: 400 });
  }

  const password_hash = await hashPassword(password);
  const { data, error } = await supabaseAdmin
    .from("course_students")
    .insert({ nombre, email: email.toLowerCase().trim(), password_hash, activo: true })
    .select("id, nombre, email, activo, curso_id, last_login, created_at")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  return NextResponse.json(data, { status: 201 });
}
