import type { VideoProvider } from "./types";

export type ParsedVideo = { provider: VideoProvider; ref: string } | null;

/**
 * Interpreta lo que pega Silvana en el admin: un link de YouTube, un link de
 * Vimeo (incluidos los privados con hash) o el ID pelado de YouTube.
 * Devuelve null si el campo está vacío o no se reconoce.
 */
export function parseVideoInput(input: string): ParsedVideo {
  const val = (input ?? "").trim();
  if (!val) return null;

  // ── Vimeo ── vimeo.com/123456, vimeo.com/123456/abcdef (no listado),
  // player.vimeo.com/video/123456?h=abcdef
  const vimeoPlayer = val.match(/player\.vimeo\.com\/video\/(\d+)(?:\?[^#]*?\bh=([a-zA-Z0-9]+))?/);
  if (vimeoPlayer) {
    return { provider: "vimeo", ref: vimeoPlayer[2] ? `${vimeoPlayer[1]}/${vimeoPlayer[2]}` : vimeoPlayer[1] };
  }
  // ID = primer número de 6+ dígitos en la ruta; el hash (si hay) va justo después.
  // En links de showcase/álbum el video está después de /video/.
  const vimeo =
    val.match(/vimeo\.com\/[^?#]*\/video\/(\d{6,})(?:\/([a-f0-9]{6,}))?/i) ??
    val.match(/vimeo\.com\/(?:[^?#]*?\/)??(\d{6,})(?:\/([a-f0-9]{6,}))?/i);
  if (vimeo) {
    return { provider: "vimeo", ref: vimeo[2] ? `${vimeo[1]}/${vimeo[2]}` : vimeo[1] };
  }

  // ── YouTube ──
  if (/^[a-zA-Z0-9_-]{11}$/.test(val)) return { provider: "youtube", ref: val };
  const patterns = [
    /youtube(?:-nocookie)?\.com\/watch\?(?:.*&)?v=([a-zA-Z0-9_-]{11})/,
    /youtu\.be\/([a-zA-Z0-9_-]{11})/,
    /youtube(?:-nocookie)?\.com\/(?:embed|shorts|live)\/([a-zA-Z0-9_-]{11})/,
  ];
  for (const p of patterns) {
    const m = val.match(p);
    if (m) return { provider: "youtube", ref: m[1] };
  }

  return null;
}

/** URL del reproductor embebido. Solo se construye del lado del servidor. */
export function buildEmbedUrl(provider: VideoProvider, ref: string): string {
  if (provider === "vimeo") {
    const [id, hash] = ref.split("/");
    const params = new URLSearchParams({ title: "0", byline: "0", portrait: "0", dnt: "1" });
    if (hash) params.set("h", hash);
    return `https://player.vimeo.com/video/${id}?${params.toString()}`;
  }
  const params = new URLSearchParams({
    rel: "0",
    modestbranding: "1",
    iv_load_policy: "3",
    playsinline: "1",
  });
  return `https://www.youtube-nocookie.com/embed/${ref}?${params.toString()}`;
}

/** Link legible para mostrar en el admin a partir de lo guardado. */
export function videoDisplayUrl(provider: VideoProvider, ref: string | null): string {
  if (!ref) return "";
  if (provider === "vimeo") return `https://vimeo.com/${ref}`;
  return `https://youtu.be/${ref}`;
}
