/**
 * Horarios semanales de cursada. Sin dependencias de servidor: se usa en el
 * admin (cliente) y en el aula (servidor).
 *
 * Todo se calcula en hora de Argentina (UTC−3 fijo, sin horario de verano).
 */

export type Horario = {
  id: string;
  /** Día ISO: 1 = lunes … 7 = domingo */
  dia: number;
  /** "HH:MM" */
  hora_inicio: string;
  hora_fin: string;
};

export type HorarioInput = Omit<Horario, "id"> & { id?: string };

export const DIAS = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"] as const;
export const DIAS_CORTOS = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"] as const;

/** "09:00:00" → "09:00" */
export const hhmm = (t: string) => t.slice(0, 5);

export const diaNombre = (dia: number) => DIAS[dia - 1] ?? "";

/** "Martes · 18:00 a 20:00" */
export function formatHorario(h: Pick<Horario, "dia" | "hora_inicio" | "hora_fin">) {
  return `${diaNombre(h.dia)} · ${hhmm(h.hora_inicio)} a ${hhmm(h.hora_fin)}`;
}

/** "Mar 18:00" */
export function formatHorarioCorto(h: Pick<Horario, "dia" | "hora_inicio">) {
  return `${DIAS_CORTOS[h.dia - 1] ?? ""} ${hhmm(h.hora_inicio)}`;
}

export function ordenarHorarios<T extends Pick<Horario, "dia" | "hora_inicio">>(hs: T[]) {
  return [...hs].sort((a, b) => a.dia - b.dia || a.hora_inicio.localeCompare(b.hora_inicio));
}

/* ─── Próxima clase ─────────────────────────────────────────────── */

const OFFSET_MS = 3 * 3_600_000; // Argentina: UTC−3
const DIA_MS = 86_400_000;

const minutos = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
};

export type ProximaClase = {
  /** ISO del comienzo (instante absoluto) */
  inicio: string;
  /** "martes 9 de diciembre" */
  fecha: string;
  /** "Hoy" | "Mañana" | null */
  cuando: "Hoy" | "Mañana" | null;
  /** "18:00 a 20:00" */
  horas: string;
  /** true si la clase está ocurriendo ahora */
  enCurso: boolean;
};

/**
 * Próximo encuentro del horario, a partir de `ahora`. No arranca antes de la
 * fecha de inicio del curso. Devuelve null si el curso terminó.
 */
export function proximaClase(
  h: Pick<Horario, "dia" | "hora_inicio" | "hora_fin">,
  opts: { fechaInicio?: string | null; finalizado?: boolean; ahora?: Date } = {}
): ProximaClase | null {
  if (opts.finalizado) return null;
  const ahora = opts.ahora ?? new Date();

  // "Reloj de pared" de Argentina expresado con getters UTC.
  const local = new Date(ahora.getTime() - OFFSET_MS);
  const hoy = Date.UTC(local.getUTCFullYear(), local.getUTCMonth(), local.getUTCDate());
  const minutoActual = local.getUTCHours() * 60 + local.getUTCMinutes();

  let desde = hoy;
  if (opts.fechaInicio && /^\d{4}-\d{2}-\d{2}$/.test(opts.fechaInicio)) {
    const [y, m, d] = opts.fechaInicio.split("-").map(Number);
    desde = Math.max(desde, Date.UTC(y, m - 1, d));
  }

  const ini = minutos(h.hora_inicio);
  const fin = minutos(h.hora_fin);

  for (let i = 0; i < 15; i++) {
    const dia = desde + i * DIA_MS;
    const isoDow = ((new Date(dia).getUTCDay() + 6) % 7) + 1;
    if (isoDow !== h.dia) continue;
    if (dia === hoy && minutoActual >= fin) continue; // la de hoy ya terminó

    const inicioAbs = new Date(dia + ini * 60_000 + OFFSET_MS);
    const diasDesdeHoy = Math.round((dia - hoy) / DIA_MS);
    const fecha = new Intl.DateTimeFormat("es-AR", {
      weekday: "long",
      day: "numeric",
      month: "long",
      timeZone: "UTC",
    })
      .format(new Date(dia))
      .replace(",", "");

    return {
      inicio: inicioAbs.toISOString(),
      fecha,
      cuando: diasDesdeHoy === 0 ? "Hoy" : diasDesdeHoy === 1 ? "Mañana" : null,
      horas: `${hhmm(h.hora_inicio)} a ${hhmm(h.hora_fin)}`,
      enCurso: dia === hoy && minutoActual >= ini && minutoActual < fin,
    };
  }
  return null;
}

/* ─── Validación (admin) ────────────────────────────────────────── */

const HORA_RE = /^([01]\d|2[0-3]):[0-5]\d$/;

/** Valida y normaliza la lista de horarios que manda el admin. */
export function parseHorarios(raw: unknown): HorarioInput[] {
  if (raw === undefined || raw === null) return [];
  if (!Array.isArray(raw)) throw new Error("Horarios inválidos.");
  if (raw.length > 10) throw new Error("Máximo 10 horarios por curso.");

  const out: HorarioInput[] = raw.map((r: Record<string, unknown>) => {
    const dia = Number(r?.dia);
    const hi = String(r?.hora_inicio ?? "").slice(0, 5);
    const hf = String(r?.hora_fin ?? "").slice(0, 5);
    if (!Number.isInteger(dia) || dia < 1 || dia > 7) throw new Error("Elegí el día de cada horario.");
    if (!HORA_RE.test(hi) || !HORA_RE.test(hf)) throw new Error("Completá la hora de inicio y de fin de cada horario.");
    if (hf <= hi) throw new Error(`En el horario del ${diaNombre(dia).toLowerCase()}, la hora de fin tiene que ser después del inicio.`);
    const id = typeof r?.id === "string" && /^[0-9a-f-]{36}$/i.test(r.id) ? r.id : undefined;
    return { id, dia, hora_inicio: hi, hora_fin: hf };
  });

  const claves = new Set<string>();
  for (const h of out) {
    const k = `${h.dia}-${h.hora_inicio}`;
    if (claves.has(k)) throw new Error(`El horario ${formatHorario(h)} está repetido.`);
    claves.add(k);
  }
  return out;
}
