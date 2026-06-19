import { NextResponse } from "next/server";
import { requireAuth } from "@/lib/apiAuth";
import { supabaseAdmin } from "@/lib/supabase";

export async function GET() {
  const authError = await requireAuth();
  if (authError) return authError;

  const { data, error } = await supabaseAdmin
    .from("comentarios")
    .select("*, posts(titulo, slug)")
    .order("estado", { ascending: true }) // pendiente primero
    .order("creado_en", { ascending: false });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}
