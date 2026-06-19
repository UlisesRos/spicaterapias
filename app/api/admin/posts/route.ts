import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/apiAuth";
import { supabaseAdmin } from "@/lib/supabase";

export async function GET() {
  const authError = await requireAuth();
  if (authError) return authError;

  try {
    const { data, error } = await supabaseAdmin
      .from("posts")
      .select("id, titulo, slug, categoria, estado, fecha_publicacion, creado_en")
      .order("creado_en", { ascending: false });

    if (error) {
      console.error("[GET /api/admin/posts] Supabase error:", error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    return NextResponse.json(data);
  } catch (err) {
    console.error("[GET /api/admin/posts] Unhandled exception:", err);
    const message = err instanceof Error ? err.message : "Error interno del servidor";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const authError = await requireAuth();
  if (authError) return authError;

  try {
    const body = await request.json();
    const { data, error } = await supabaseAdmin
      .from("posts")
      .insert(body)
      .select()
      .single();

    if (error) {
      console.error("[POST /api/admin/posts] Supabase error:", error);
      return NextResponse.json({ error: error.message, details: error.details, code: error.code }, { status: 500 });
    }
    return NextResponse.json(data, { status: 201 });
  } catch (err) {
    console.error("[POST /api/admin/posts] Unhandled exception:", err);
    const message = err instanceof Error ? err.message : "Error interno del servidor";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
