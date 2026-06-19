import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin as supabase } from "@/lib/supabase";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const pagina = Math.max(1, parseInt(searchParams.get("pagina") ?? "1", 10));
  const categoria = searchParams.get("categoria");
  const limite = 9;
  const from = (pagina - 1) * limite;
  const to = from + limite - 1;

  let query = supabase
    .from("posts")
    .select(
      "id, titulo, slug, imagen_url, extracto, categoria, fecha_publicacion, creado_en",
      { count: "exact" }
    )
    .eq("estado", "publicado")
    .order("creado_en", { ascending: false })
    .range(from, to);

  if (categoria && categoria !== "Todos") {
    query = query.eq("categoria", categoria);
  }

  const { data, error, count } = await query;

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  const totalPages = Math.max(1, Math.ceil((count ?? 0) / limite));
  return NextResponse.json({ posts: data ?? [], total: count ?? 0, totalPages, pagina });
}
