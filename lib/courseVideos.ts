import { supabaseAdmin } from "./supabase";

type BloqueInput = { titulo?: string; cuerpo?: string };

/**
 * Reemplaza todo el contenido teórico de una clase: borra los bloques
 * existentes e inserta los nuevos. Solo persiste bloques con cuerpo.
 * Server-only (usa la service role key).
 */
export async function replaceContenido(videoId: string, bloques: unknown) {
  await supabaseAdmin.from("course_content").delete().eq("video_id", videoId);

  const arr = Array.isArray(bloques) ? (bloques as BloqueInput[]) : [];
  const rows = arr
    .map((b) => ({
      video_id: videoId,
      titulo: (b.titulo ?? "").trim(),
      cuerpo: (b.cuerpo ?? "").trim(),
    }))
    .filter((b) => b.cuerpo.length > 0);

  if (rows.length === 0) return [];

  const { data } = await supabaseAdmin
    .from("course_content")
    .insert(rows)
    .select("id, video_id, titulo, cuerpo, created_at");

  return data ?? [];
}
