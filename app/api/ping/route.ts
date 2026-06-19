import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

// GET /api/ping — consulta mínima para mantener Supabase activo
// Llamar este endpoint cada 4-5 días desde cron-job.org
export async function GET() {
  const { error } = await supabase
    .from("posts")
    .select("id")
    .limit(1);

  if (error) {
    return NextResponse.json({ ok: false, error: error.message }, { status: 503 });
  }

  return NextResponse.json({ ok: true, ts: new Date().toISOString() });
}
