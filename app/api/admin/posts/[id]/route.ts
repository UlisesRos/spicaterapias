import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/apiAuth";
import { supabaseAdmin } from "@/lib/supabase";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const authError = await requireAuth();
  if (authError) return authError;

  try {
    const { id } = await params;
    const { data, error } = await supabaseAdmin.from("posts").select("*").eq("id", id).single();

    if (error) return NextResponse.json({ error: error.message }, { status: 404 });
    return NextResponse.json(data);
  } catch (err) {
    console.error("[GET /api/admin/posts/[id]] Unhandled exception:", err);
    const message = err instanceof Error ? err.message : "Error interno del servidor";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const authError = await requireAuth();
  if (authError) return authError;

  try {
    const { id } = await params;
    const body = await request.json();

    const { data, error } = await supabaseAdmin
      .from("posts")
      .update(body)
      .eq("id", id)
      .select()
      .single();

    if (error) {
      console.error("[PUT /api/admin/posts/[id]] Supabase error:", error);
      return NextResponse.json({ error: error.message, details: error.details, code: error.code }, { status: 500 });
    }
    return NextResponse.json(data);
  } catch (err) {
    console.error("[PUT /api/admin/posts/[id]] Unhandled exception:", err);
    const message = err instanceof Error ? err.message : "Error interno del servidor";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const authError = await requireAuth();
  if (authError) return authError;

  try {
    const { id } = await params;
    const { error } = await supabaseAdmin.from("posts").delete().eq("id", id);

    if (error) {
      console.error("[DELETE /api/admin/posts/[id]] Supabase error:", error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    return new NextResponse(null, { status: 204 });
  } catch (err) {
    console.error("[DELETE /api/admin/posts/[id]] Unhandled exception:", err);
    const message = err instanceof Error ? err.message : "Error interno del servidor";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
