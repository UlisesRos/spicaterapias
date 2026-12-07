import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/apiAuth";
import { getHorarios, syncHorarios } from "@/lib/aula/admin";
import { parseHorarios } from "@/lib/aula/horarios";

type Ctx = { params: Promise<{ id: string }> };

export async function GET(_req: NextRequest, { params }: Ctx) {
  const authError = await requireAuth();
  if (authError) return authError;
  const { id } = await params;
  return NextResponse.json(await getHorarios(id));
}

// Reemplaza la lista completa de horarios del curso.
export async function PUT(req: NextRequest, { params }: Ctx) {
  const authError = await requireAuth();
  if (authError) return authError;
  const { id } = await params;
  const body = await req.json().catch(() => ({}));
  try {
    return NextResponse.json(await syncHorarios(id, parseHorarios(body.horarios)));
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 400 });
  }
}
