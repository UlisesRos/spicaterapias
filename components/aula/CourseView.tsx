"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  Check,
  Clock,
  FileText,
  MessageCircle,
  Play,
  PlayCircle,
  CalendarDays,
} from "lucide-react";
import Constellation from "./Constellation";
import type { EnrolledCourse, LessonSummary } from "@/lib/aula/types";
import ProximaClaseCard from "./ProximaClaseCard";
import { esProxima, formatFecha, pad2 } from "@/lib/aula/format";
import { getWaAulaUrl } from "@/lib/whatsapp";

type Estado = "completada" | "siguiente" | "disponible" | "pendiente";

export function nextLesson(clases: LessonSummary[]) {
  const disponibles = clases.filter((c) => c.tieneVideo || c.tieneMaterial);
  return disponibles.find((c) => !c.completada) ?? null;
}

export default function CourseView({ curso, clases }: { curso: EnrolledCourse; clases: LessonSummary[] }) {
  const reduce = useReducedMotion();
  const completadas = clases.filter((c) => c.completada).length;
  const disponibles = clases.filter((c) => c.tieneVideo || c.tieneMaterial);
  const siguiente = nextLesson(clases);
  const pct = clases.length ? completadas / clases.length : 0;
  const todoVisto = disponibles.length > 0 && !siguiente;

  const cta = siguiente
    ? {
        href: `/aula/${curso.slug}/${siguiente.id}`,
        label: completadas === 0 ? `Empezar con la clase ${pad2(siguiente.orden)}` : `Continuar con la clase ${pad2(siguiente.orden)}`,
      }
    : todoVisto
    ? { href: `/aula/${curso.slug}/${disponibles[0].id}`, label: "Repasar desde el principio" }
    : null;

  const estadoDe = (c: LessonSummary): Estado =>
    c.completada ? "completada" : c.id === siguiente?.id ? "siguiente" : c.tieneVideo || c.tieneMaterial ? "disponible" : "pendiente";

  const seSumoTarde = completadas === 0 && disponibles.length >= 2;

  return (
    <main className="pb-28">
      {/* ── Encabezado ─────────────────────────────────────────── */}
      <section className="relative isolate overflow-hidden bg-spica-night text-spica-star">
        <Constellation
          label={false}
          className="absolute inset-y-0 right-[-35%] -z-10 h-full w-[130%] opacity-25 sm:right-[-8%] sm:w-[62%] sm:opacity-90"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,var(--color-spica-night)_0%,rgba(30,23,18,0.7)_40%,transparent_70%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(60%_80%_at_0%_100%,rgba(227,57,42,0.14),transparent_60%)]"
        />
        <div className="mx-auto max-w-6xl px-4 pb-14 pt-8 sm:px-8 sm:pb-20 sm:pt-12">
          <Link
            href="/aula"
            className="inline-flex items-center gap-1.5 font-sans text-sm text-spica-star/60 transition-colors hover:text-spica-star"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Mis cursos
          </Link>

          <h1 className="aula-rise aula-balance mt-8 max-w-3xl font-serif text-[clamp(2.4rem,6.5vw,4.75rem)] leading-[1.02] tracking-[-0.015em]">
            {curso.titulo}
          </h1>
          {curso.subtitulo && (
            <p
              className="aula-rise aula-pretty mt-4 max-w-xl font-sans text-base leading-relaxed text-spica-star/70 sm:text-lg"
              style={{ "--rise-delay": "100ms" } as React.CSSProperties}
            >
              {curso.subtitulo}
            </p>
          )}

          <div
            className="aula-rise mt-6 flex flex-wrap gap-x-5 gap-y-2 font-sans text-sm text-spica-star/60"
            style={{ "--rise-delay": "160ms" } as React.CSSProperties}
          >
            {curso.modalidad && <span>{curso.modalidad}</span>}
            <span>
              {clases.length} {clases.length === 1 ? "clase" : "clases"}
            </span>
            {curso.fecha_inicio && (
              <span>
                {esProxima(curso.fecha_inicio) ? "Comienza el" : "Comenzó el"} {formatFecha(curso.fecha_inicio)}
              </span>
            )}
          </div>

          {curso.horario && (
            <ProximaClaseCard
              horario={curso.horario}
              className="aula-rise mt-7"
              style={{ "--rise-delay": "190ms" } as React.CSSProperties}
            />
          )}

          {/* Progreso */}
          <div
            className="aula-rise mt-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"
            style={{ "--rise-delay": "220ms" } as React.CSSProperties}
          >
            <div className="w-full max-w-sm">
              <div className="mb-2.5 flex items-baseline justify-between font-sans text-sm">
                <span className="text-spica-star/80">Tu avance</span>
                <span className="tabular-nums text-spica-star/60">
                  {completadas} de {clases.length}
                </span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full origin-left rounded-full bg-spica-red"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: pct }}
                  transition={reduce ? { duration: 0 } : { duration: 1.1, delay: 0.35, ease: [0.23, 1, 0.32, 1] }}
                />
              </div>
            </div>

            {cta && (
              <Link
                href={cta.href}
                className="aula-press inline-flex items-center justify-center gap-2.5 self-start rounded-full bg-spica-red px-6 py-3.5 font-sans text-sm text-white hover:bg-spica-red-hover sm:self-auto"
              >
                <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                {cta.label}
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* ── Recorrido de clases ────────────────────────────────── */}
      <div className="mx-auto grid max-w-6xl gap-14 px-4 pt-12 sm:px-8 sm:pt-16 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-20">
        <section aria-labelledby="recorrido">
          <h2 id="recorrido" className="font-serif text-2xl text-spica-text-primary sm:text-3xl">
            Las clases
          </h2>

          {seSumoTarde && (
            <p className="mt-4 max-w-xl rounded-xl bg-spica-bg-section px-4 py-3.5 font-sans text-[15px] leading-relaxed text-spica-text-secondary">
              ¿Te sumaste con el curso en marcha? Las clases anteriores ya están grabadas con su material: podés ponerte al día a tu ritmo.
            </p>
          )}

          {clases.length === 0 ? (
            <p className="mt-8 font-sans text-spica-text-secondary">
              Las clases van a aparecer acá a medida que se publiquen.
            </p>
          ) : (
            <ol className="mt-8">
              {clases.map((c, i) => (
                <TimelineItem
                  key={c.id}
                  clase={c}
                  estado={estadoDe(c)}
                  href={`/aula/${curso.slug}/${c.id}`}
                  last={i === clases.length - 1}
                  index={i}
                />
              ))}
            </ol>
          )}
        </section>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          {curso.descripcion && (
            <div className="mb-10">
              <h2 className="font-serif text-xl text-spica-text-primary">Sobre el curso</h2>
              <p className="aula-pretty mt-3 whitespace-pre-line font-sans text-[15px] leading-relaxed text-spica-text-secondary">
                {curso.descripcion}
              </p>
            </div>
          )}

          <h2 className="font-serif text-xl text-spica-text-primary">Cómo funciona el aula</h2>
          <ul className="mt-4 space-y-3.5 font-sans text-[15px] leading-relaxed text-spica-text-secondary">
            <li className="flex gap-3">
              <PlayCircle className="mt-0.5 h-4 w-4 shrink-0 text-spica-red" aria-hidden="true" />
              Cada encuentro se graba y se sube con su material de lectura.
            </li>
            <li className="flex gap-3">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-spica-red" aria-hidden="true" />
              Marcá cada clase como vista para seguir tu avance.
            </li>
            <li className="flex gap-3">
              <span className="mt-[7px] h-2 w-2 shrink-0 rounded-full bg-spica-red" aria-hidden="true" />
              Tu cuenta es personal: si se abre en otro dispositivo, la sesión anterior se cierra.
            </li>
          </ul>

          <a
            href={getWaAulaUrl(curso.titulo)}
            target="_blank"
            rel="noopener noreferrer"
            className="aula-press mt-8 inline-flex items-center gap-2 rounded-full border border-spica-border bg-spica-bg-card px-5 py-2.5 font-sans text-sm text-spica-text-primary hover:border-spica-text-muted"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Consultar a Silvana
          </a>
        </aside>
      </div>
    </main>
  );
}

/* ─── Un paso del recorrido ───────────────────────────────────── */

function TimelineItem({
  clase,
  estado,
  href,
  last,
  index,
}: {
  clase: LessonSummary;
  estado: Estado;
  href: string;
  last: boolean;
  index: number;
}) {
  const pendiente = estado === "pendiente";
  const fecha = formatFecha(clase.fecha_clase, { weekday: true });
  const proxima = esProxima(clase.fecha_clase);

  const body = (
    <>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-sans text-[13px] text-spica-text-muted">
        <span className={estado === "siguiente" ? "text-spica-red" : undefined}>
          Clase {pad2(clase.orden)}
          {estado === "siguiente" && " · Te toca esta"}
        </span>
        {clase.duracion && (
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3 w-3" aria-hidden="true" />
            {clase.duracion}
          </span>
        )}
        {fecha && (pendiente || proxima) && (
          <span className="inline-flex items-center gap-1">
            <CalendarDays className="h-3 w-3" aria-hidden="true" />
            {fecha}
          </span>
        )}
      </div>
      <h3
        className={`mt-1.5 font-serif text-xl leading-snug sm:text-[1.4rem] ${
          pendiente ? "text-spica-text-muted" : "text-spica-text-primary group-hover:text-spica-red"
        } transition-colors duration-200`}
      >
        {clase.titulo}
      </h3>
      {clase.descripcion && (
        <p className="aula-pretty mt-1.5 line-clamp-2 max-w-xl font-sans text-[15px] leading-relaxed text-spica-text-secondary">
          {clase.descripcion}
        </p>
      )}
      <div className="mt-3 flex flex-wrap gap-2 font-sans text-xs">
        {pendiente ? (
          <span className="text-spica-text-muted">
            {proxima ? "La grabación se sube después del encuentro" : "Grabación disponible pronto"}
          </span>
        ) : (
          <>
            {clase.tieneVideo && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-spica-bg-section px-2.5 py-1 text-spica-text-secondary">
                <PlayCircle className="h-3.5 w-3.5" aria-hidden="true" />
                Video
              </span>
            )}
            {clase.tieneMaterial && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-spica-bg-section px-2.5 py-1 text-spica-text-secondary">
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                Material
              </span>
            )}
          </>
        )}
      </div>
    </>
  );

  return (
    <li
      className="aula-rise relative grid grid-cols-[40px_minmax(0,1fr)] gap-4 sm:gap-6"
      style={{ "--rise-delay": `${Math.min(index, 10) * 45}ms` } as React.CSSProperties}
    >
      {/* Línea que une los nodos */}
      {!last && (
        <span
          aria-hidden="true"
          className={`absolute bottom-0 left-[19.5px] top-11 w-px ${
            estado === "completada" ? "bg-spica-red/50" : "bg-spica-border"
          }`}
        />
      )}

      <Node estado={estado} orden={clase.orden} />

      {pendiente ? (
        <div className="pb-10 pt-1.5">{body}</div>
      ) : (
        <Link
          href={href}
          className="group -mx-3 mb-6 rounded-xl px-3 pb-4 pt-1.5 transition-colors duration-200 hover:bg-spica-bg-card"
        >
          {body}
        </Link>
      )}
    </li>
  );
}

function Node({ estado, orden }: { estado: Estado; orden: number }) {
  if (estado === "completada") {
    return (
      <span className="relative z-10 grid h-10 w-10 place-items-center rounded-full bg-spica-red text-white">
        <Check className="h-4 w-4" strokeWidth={2.5} aria-label="Completada" />
      </span>
    );
  }
  if (estado === "siguiente") {
    return (
      <span className="relative z-10 grid h-10 w-10 place-items-center">
        <span aria-hidden="true" className="aula-node-halo absolute inset-0 rounded-full bg-spica-red/40" />
        <span className="relative grid h-10 w-10 place-items-center rounded-full border-2 border-spica-red bg-spica-bg-base font-sans text-sm tabular-nums text-spica-red">
          {pad2(orden)}
        </span>
      </span>
    );
  }
  return (
    <span
      className={`relative z-10 grid h-10 w-10 place-items-center rounded-full bg-spica-bg-base font-sans text-sm tabular-nums ${
        estado === "pendiente"
          ? "border border-dashed border-spica-text-muted/50 text-spica-text-muted"
          : "border border-spica-border text-spica-text-primary"
      }`}
    >
      {pad2(orden)}
    </span>
  );
}
