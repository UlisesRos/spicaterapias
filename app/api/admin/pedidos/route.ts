import { NextResponse } from "next/server";
import { requireAuth } from "@/lib/apiAuth";
import { supabaseAdmin } from "@/lib/supabase";

export async function GET() {
  const authError = await requireAuth();
  if (authError) return authError;

  const { data, error } = await supabaseAdmin
    .from("pedidos_temas")
    .select("*")
    .order("leido", { ascending: true }) // no leídos primero
    .order("creado_en", { ascending: false });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}
