/**
 * Extrae el ID de un video de YouTube a partir de una URL (o del ID pelado).
 * Acepta formatos: watch?v=, youtu.be/, embed/, shorts/ o un ID de 11 chars.
 * Si no puede extraerlo, devuelve el valor recortado tal cual.
 */
export function extractYouTubeId(input: string): string {
  const val = (input ?? "").trim();
  if (!val) return "";

  // Ya es un ID de YouTube (11 caracteres)
  if (/^[a-zA-Z0-9_-]{11}$/.test(val)) return val;

  const patterns = [
    /youtube\.com\/watch\?v=([a-zA-Z0-9_-]{11})/,
    /youtu\.be\/([a-zA-Z0-9_-]{11})/,
    /youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/,
    /youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/,
    /[?&]v=([a-zA-Z0-9_-]{11})/,
  ];

  for (const p of patterns) {
    const m = val.match(p);
    if (m) return m[1];
  }

  return val;
}
