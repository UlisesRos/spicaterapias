import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { nombre, tema } = body;

  if (!nombre?.trim() || !tema?.trim()) {
    return NextResponse.json(
      { error: "Nombre y tema son obligatorios" },
      { status: 400 }
    );
  }

  const { error } = await supabaseAdmin.from("pedidos_temas").insert([
    {
      nombre: nombre.trim().slice(0, 100),
      tema: tema.trim().slice(0, 500),
      leido: false,
    },
  ]);

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true }, { status: 201 });
}
