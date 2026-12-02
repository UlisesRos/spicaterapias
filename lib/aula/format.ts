/** Fecha "YYYY-MM-DD" (sin zona horaria) → Date local, sin corrimientos. */
function parseLocal(date: string) {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function formatFecha(date: string | null, opts: { weekday?: boolean } = {}) {
  if (!date) return null;
  return new Intl.DateTimeFormat("es-AR", {
    weekday: opts.weekday ? "long" : undefined,
    day: "numeric",
    month: "long",
  }).format(parseLocal(date));
}

/** true si la fecha es hoy o posterior. */
export function esProxima(date: string | null) {
  if (!date) return false;
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);
  return parseLocal(date) >= hoy;
}

export const pad2 = (n: number) => String(n).padStart(2, "0");
