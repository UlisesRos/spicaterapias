import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/apiAuth";
import { supabaseAdmin } from "@/lib/supabase";
import { MATERIALS_BUCKET } from "@/lib/aula/admin";

type Ctx = { params: Promise<{ id: string }> };

/**
 * Paso 1 de la subida: devuelve una URL firmada para que el navegador suba
 * el PDF directo a Supabase Storage (evita el límite de tamaño de las
 * funciones del servidor). Paso 2: PUT para asociarlo a la clase.
 */
export async function POST(req: NextRequest, { params }: Ctx) {
  const authError = await requireAuth();
  if (authError) return authError;
  const { id } = await params;
  const body = await req.json().catch(() => ({}));

  const { data: lesson } = await supabaseAdmin.from("course_lessons").select("id, course_id").eq("id", id).maybeSingle();
  if (!lesson) return NextResponse.json({ error: "Clase no encontrada" }, { status: 404 });

  if (typeof body.size === "number" && body.size > 50 * 1024 * 1024) {
    return NextResponse.json({ error: "El PDF supera los 50 MB." }, { status: 400 });
  }

  const path = `${lesson.course_id}/${lesson.id}/${Date.now()}.pdf`;
  const { data, error } = await supabaseAdmin.storage.from(MATERIALS_BUCKET).createSignedUploadUrl(path);
  if (error || !data) {
    return NextResponse.json(
      { error: "No se pudo preparar la subida. ¿Corriste la migración que crea el bucket course-materials?" },
      { status: 500 }
    );
  }
  return NextResponse.json({ path: data.path, token: data.token });
}

export async function PUT(req: NextRequest, { params }: Ctx) {
  const authError = await requireAuth();
  if (authError) return authError;
  const { id } = await params;
  const body = await req.json().catch(() => ({}));
  const path = typeof body.path === "string" ? body.path : "";
  const nombre = typeof body.nombre === "string" ? body.nombre.trim().slice(0, 160) : "";

  const { data: lesson } = await supabaseAdmin.from("course_lessons").select("id, course_id, pdf_path").eq("id", id).maybeSingle();
  if (!lesson || !path.startsWith(`${lesson.course_id}/${lesson.id}/`)) {
    return NextResponse.json({ error: "Archivo inválido" }, { status: 400 });
  }

  const { error } = await supabaseAdmin
    .from("course_lessons")
    .update({ pdf_path: path, pdf_nombre: nombre || "Material de la clase.pdf", updated_at: new Date().toISOString() })
    .eq("id", id);
  if (error) {
    console.error("[admin]", error.message);
    return NextResponse.json({ error: "No se pudo completar. Probá de nuevo." }, { status: 500 });
  }
  // El archivo anterior se borra recién cuando el nuevo quedó guardado.
  if (lesson.pdf_path && lesson.pdf_path !== path) {
    await supabaseAdmin.storage.from(MATERIALS_BUCKET).remove([lesson.pdf_path]);
  }
  return NextResponse.json({ ok: true, pdf_path: path, pdf_nombre: nombre || "Material de la clase.pdf" });
}

export async function DELETE(_req: NextRequest, { params }: Ctx) {
  const authError = await requireAuth();
  if (authError) return authError;
  const { id } = await params;
  const { data: lesson } = await supabaseAdmin.from("course_lessons").select("pdf_path").eq("id", id).maybeSingle();
  const { error } = await supabaseAdmin.from("course_lessons").update({ pdf_path: null, pdf_nombre: null }).eq("id", id);
  if (error) {
    console.error("[admin]", error.message);
    return NextResponse.json({ error: "No se pudo completar. Probá de nuevo." }, { status: 500 });
  }
  if (lesson?.pdf_path) await supabaseAdmin.storage.from(MATERIALS_BUCKET).remove([lesson.pdf_path]);
  return NextResponse.json({ ok: true });
}

// Vista previa para el admin.
export async function GET(_req: NextRequest, { params }: Ctx) {
  const authError = await requireAuth();
  if (authError) return authError;
  const { id } = await params;
  const { data: lesson } = await supabaseAdmin.from("course_lessons").select("pdf_path").eq("id", id).maybeSingle();
  if (!lesson?.pdf_path) return NextResponse.json({ error: "Sin material" }, { status: 404 });
  const { data } = await supabaseAdmin.storage.from(MATERIALS_BUCKET).createSignedUrl(lesson.pdf_path, 300);
  if (!data) return NextResponse.json({ error: "No se pudo abrir" }, { status: 500 });
  return NextResponse.redirect(data.signedUrl, 302);
}
