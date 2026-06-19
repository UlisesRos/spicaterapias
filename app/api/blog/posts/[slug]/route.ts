import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin as supabase } from "@/lib/supabase";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;

  const { data: post, error } = await supabase
    .from("posts")
    .select("*")
    .eq("slug", slug)
    .eq("estado", "publicado")
    .single();

  if (error || !post) {
    return NextResponse.json({ error: "Post no encontrado" }, { status: 404 });
  }

  const [{ data: prevPost }, { data: nextPost }] = await Promise.all([
    supabase
      .from("posts")
      .select("titulo, slug")
      .eq("estado", "publicado")
      .lt("creado_en", post.creado_en)
      .order("creado_en", { ascending: false })
      .limit(1)
      .maybeSingle(),
    supabase
      .from("posts")
      .select("titulo, slug")
      .eq("estado", "publicado")
      .gt("creado_en", post.creado_en)
      .order("creado_en", { ascending: true })
      .limit(1)
      .maybeSingle(),
  ]);

  return NextResponse.json({ post, prev: prevPost ?? null, next: nextPost ?? null });
}
