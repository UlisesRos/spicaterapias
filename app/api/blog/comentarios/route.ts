import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin, supabaseAdmin as supabase } from "@/lib/supabase";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const postId = searchParams.get("post_id");

  if (!postId) return NextResponse.json([]);

  const { data, error } = await supabase
    .from("comentarios")
    .select("id, nombre_autor, texto, creado_en")
    .eq("post_id", postId)
    .eq("estado", "aprobado")
    .order("creado_en", { ascending: true });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data ?? []);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { post_id, nombre_autor, email_autor, texto } = body;

  if (!post_id || !nombre_autor?.trim() || !texto?.trim()) {
    return NextResponse.json({ error: "Nombre y comentario son obligatorios" }, { status: 400 });
  }

  // Verify the post exists and is published
  const { data: post } = await supabase
    .from("posts")
    .select("id")
    .eq("id", post_id)
    .eq("estado", "publicado")
    .maybeSingle();

  if (!post) return NextResponse.json({ error: "Post no encontrado" }, { status: 404 });

  // Insert as pending — admin must approve before it's visible
  const { error } = await supabaseAdmin.from("comentarios").insert([
    {
      post_id,
      nombre_autor: nombre_autor.trim().slice(0, 100),
      email_autor: (email_autor ?? "").trim().slice(0, 200),
      texto: texto.trim().slice(0, 2000),
      estado: "pendiente",
    },
  ]);

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true }, { status: 201 });
}
