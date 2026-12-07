import { CalendarDays } from "lucide-react";
import type { HorarioAlumno } from "@/lib/aula/types";

/**
 * Próximo encuentro en vivo del alumno, sobre fondo nocturno.
 * Los datos llegan ya calculados desde el servidor (hora de Argentina).
 */
export default function ProximaClaseCard({
  horario,
  curso,
  className = "",
  style,
}: {
  horario: HorarioAlumno;
  /** Nombre del curso, cuando la tarjeta se muestra fuera de él. */
  curso?: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const p = horario.proxima;
  const fecha = p ? (p.cuando ? p.fecha : p.fecha.charAt(0).toUpperCase() + p.fecha.slice(1)) : "";

  return (
    <div
      className={`inline-flex max-w-full items-start gap-3.5 rounded-2xl bg-white/[0.06] px-4 py-3.5 ring-1 ring-white/10 backdrop-blur-sm sm:px-5 ${className}`}
      style={style}
    >
      <span className="relative mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-spica-red/15 text-[#f3b9a6]">
        {p?.enCurso && <span className="aula-node-halo absolute inset-0 rounded-full" aria-hidden="true" />}
        <CalendarDays className="h-4 w-4" aria-hidden="true" />
      </span>
      <div className="min-w-0 font-sans">
        <p className="text-[12px] uppercase tracking-widest text-spica-star/50">
          {p?.enCurso ? "Clase en vivo ahora" : p ? "Tu próxima clase" : "Tu horario"}
          {curso && <span className="normal-case tracking-normal text-spica-star/40"> · {curso}</span>}
        </p>
        {p ? (
          <p className="mt-1 text-[15px] leading-snug text-spica-star sm:text-base">
            {p.cuando && <span className="text-[#f3b9a6]">{p.cuando}, </span>}
            {fecha}
            <span className="text-spica-star/50"> · </span>
            <span className="whitespace-nowrap tabular-nums">{p.horas} hs</span>
          </p>
        ) : (
          <p className="mt-1 text-[15px] leading-snug text-spica-star sm:text-base">{horario.texto}</p>
        )}
        {p && <p className="mt-0.5 text-[13px] text-spica-star/50">Tu horario: {horario.texto}</p>}
      </div>
    </div>
  );
}
