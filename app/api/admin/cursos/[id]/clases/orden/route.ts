import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/apiAuth";
import { supabaseAdmin } from "@/lib/supabase";

// Recibe los ids de las clases en el orden nuevo y renumera 1..N.
export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const authError = await requireAuth();
  if (authError) return authError;
  const { id } = await params;
  const body = await req.json().catch(() => ({}));
  const ids: string[] = Array.isArray(body.ids) ? body.ids.filter((x: unknown) => typeof x === "string") : [];
  if (!ids.length) return NextResponse.json({ error: "Orden vacío" }, { status: 400 });

  const res = await Promise.all(
    ids.map((lessonId, i) =>
      supabaseAdmin.from("course_lessons").update({ orden: i + 1 }).eq("id", lessonId).eq("course_id", id)
    )
  );
  const error = res.find((r) => r.error)?.error;
  if (error) {
    console.error("[admin]", error.message);
    return NextResponse.json({ error: "No se pudo completar. Probá de nuevo." }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
