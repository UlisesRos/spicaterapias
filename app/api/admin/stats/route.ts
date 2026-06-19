import { NextResponse } from "next/server";
import { requireAuth } from "@/lib/apiAuth";
import { supabaseAdmin } from "@/lib/supabase";

export async function GET() {
  const authError = await requireAuth();
  if (authError) return authError;

  const [posts, comentarios, pedidos] = await Promise.all([
    supabaseAdmin.from("posts").select("estado"),
    supabaseAdmin.from("comentarios").select("estado"),
    supabaseAdmin.from("pedidos_temas").select("leido"),
  ]);

  const publicados = posts.data?.filter((p) => p.estado === "publicado").length ?? 0;
  const borradores = posts.data?.filter((p) => p.estado === "borrador").length ?? 0;
  const comentariosPendientes = comentarios.data?.filter((c) => c.estado === "pendiente").length ?? 0;
  const pedidosSinLeer = pedidos.data?.filter((p) => !p.leido).length ?? 0;

  return NextResponse.json({ publicados, borradores, comentariosPendientes, pedidosSinLeer });
}
