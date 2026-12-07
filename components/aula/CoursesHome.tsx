"use client";

import Link from "next/link";
import { ArrowRight, Play, MessageCircle } from "lucide-react";
import Constellation from "./Constellation";
import ProgressRing from "./ProgressRing";
import ProximaClaseCard from "./ProximaClaseCard";
import type { StudentCourse } from "@/lib/aula/types";
import { getWaAulaUrl } from "@/lib/whatsapp";

export default function CoursesHome({
  saludo,
  nombre,
  cursos,
}: {
  saludo: string;
  nombre: string;
  cursos: StudentCourse[];
}) {
  // El curso tocado más recientemente, para "retomar donde lo dejaste"
  const reciente = [...cursos]
    .filter((c) => c.ultimaClase)
    .sort((a, b) => (b.ultimaVista ?? "").localeCompare(a.ultimaVista ?? ""))[0];
  const primero = cursos.find((c) => c.totalClases > 0);
  // El encuentro en vivo más cercano entre todos sus cursos
  const enVivo = cursos
    .filter((c) => c.horario?.proxima)
    .sort((a, b) => a.horario!.proxima!.inicio.localeCompare(b.horario!.proxima!.inicio))[0];

  return (
    <main className="pb-24">
      {/* ── Cielo ───────────────────────────────────────────── */}
      <section className="relative isolate overflow-hidden bg-spica-night text-spica-star">
        <Constellation className="absolute inset-y-0 right-[-20%] -z-10 h-full w-[120%] opacity-30 sm:right-[-6%] sm:w-[70%] sm:opacity-100" />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,var(--color-spica-night)_0%,rgba(30,23,18,0.7)_40%,transparent_70%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(70%_90%_at_0%_100%,rgba(227,57,42,0.16),transparent_60%)]"
        />
        <div className="mx-auto max-w-6xl px-4 pb-28 pt-14 sm:px-8 sm:pb-32 sm:pt-20">
          <h1
            className="aula-rise aula-balance max-w-2xl font-serif text-[clamp(2.4rem,6vw,4.25rem)] leading-[1.04] tracking-[-0.015em]"
          >
            {saludo}, <span className="italic text-[#f3b9a6]">{nombre}</span>.
          </h1>
          <p
            className="aula-rise aula-pretty mt-5 max-w-md font-sans text-base leading-relaxed text-spica-star/70 sm:text-lg"
            style={{ "--rise-delay": "120ms" } as React.CSSProperties}
          >
            Tus cursos y todas sus clases grabadas, para verlas a tu ritmo y volver cuando lo necesites.
          </p>
          {enVivo && (
            <ProximaClaseCard
              horario={enVivo.horario!}
              curso={cursos.length > 1 ? enVivo.titulo : undefined}
              className="aula-rise mt-8"
              style={{ "--rise-delay": "200ms" } as React.CSSProperties}
            />
          )}
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        {/* ── Retomar ─────────────────────────────────────────── */}
        {(reciente || primero) && (
          <ContinueCard
            href={
              reciente
                ? `/aula/${reciente.slug}/${reciente.ultimaClase!.id}`
                : `/aula/${primero!.slug}`
            }
            etiqueta={reciente ? "Retomá donde lo dejaste" : "Empezá tu recorrido"}
            curso={(reciente ?? primero)!.titulo}
            detalle={
              reciente
                ? `Clase ${String(reciente.ultimaClase!.orden).padStart(2, "0")} · ${reciente.ultimaClase!.titulo}`
                : `${primero!.totalClases} ${primero!.totalClases === 1 ? "clase disponible" : "clases disponibles"}`
            }
            cta={reciente ? "Continuar" : "Ver las clases"}
          />
        )}

        {/* ── Cursos ──────────────────────────────────────────── */}
        <section className={reciente || primero ? "mt-16" : "mt-12"}>
          <div className="mb-2 flex items-baseline justify-between gap-4">
            <h2 className="font-serif text-2xl text-spica-text-primary sm:text-3xl">Tus cursos</h2>
            {cursos.length > 0 && (
              <span className="font-sans text-sm text-spica-text-muted">
                {cursos.length} {cursos.length === 1 ? "curso" : "cursos"}
              </span>
            )}
          </div>

          {cursos.length === 0 ? (
            <EmptyState />
          ) : (
            <ul>
              {cursos.map((c, i) => (
                <li
                  key={c.id}
                  className="aula-rise border-t border-spica-border last:border-b"
                  style={{ "--rise-delay": `${200 + i * 70}ms` } as React.CSSProperties}
                >
                  <CourseRow curso={c} />
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
}

function ContinueCard({
  href,
  etiqueta,
  curso,
  detalle,
  cta,
}: {
  href: string;
  etiqueta: string;
  curso: string;
  detalle: string;
  cta: string;
}) {
  return (
    <Link
      href={href}
      className="aula-rise group relative -mt-14 flex flex-col gap-5 rounded-2xl bg-spica-bg-card p-6 shadow-[0_2px_4px_rgba(42,33,26,0.04),0_8px_8px_-4px_rgba(42,33,26,0.06)] ring-1 ring-spica-border transition-shadow duration-300 hover:ring-spica-red/30 sm:flex-row sm:items-center sm:justify-between sm:p-8"
      style={{ "--rise-delay": "180ms" } as React.CSSProperties}
    >
      <div className="min-w-0">
        <p className="font-sans text-sm text-spica-red">{etiqueta}</p>
        <p className="mt-2 font-serif text-2xl leading-tight text-spica-text-primary sm:text-[1.75rem]">{curso}</p>
        <p className="mt-1.5 truncate font-sans text-[15px] text-spica-text-secondary">{detalle}</p>
      </div>
      <span className="aula-press inline-flex shrink-0 items-center justify-center gap-2.5 self-start rounded-full bg-spica-red px-6 py-3.5 font-sans text-sm text-white group-hover:bg-spica-red-hover sm:self-auto">
        <Play className="h-4 w-4 fill-current" aria-hidden="true" />
        {cta}
      </span>
    </Link>
  );
}

function CourseRow({ curso }: { curso: StudentCourse }) {
  const pct = curso.totalClases ? curso.completadas / curso.totalClases : 0;
  return (
    <Link
      href={`/aula/${curso.slug}`}
      className="group grid grid-cols-[1fr_auto] items-center gap-5 py-7 sm:gap-10 sm:py-9"
    >
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-sans text-[13px] text-spica-text-muted">
          {curso.modalidad && <span>{curso.modalidad}</span>}
          {curso.modalidad && <span aria-hidden="true">·</span>}
          <span>
            {curso.totalClases} {curso.totalClases === 1 ? "clase" : "clases"}
          </span>
          {curso.horario && (
            <>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{curso.horario.texto}</span>
            </>
          )}
          {curso.estado === "finalizado" && (
            <span className="rounded-full bg-spica-bg-section px-2 py-0.5 text-[11px] text-spica-text-secondary">
              Curso finalizado
            </span>
          )}
        </div>
        <h3 className="mt-2 font-serif text-[1.75rem] leading-[1.1] text-spica-text-primary transition-colors duration-200 group-hover:text-spica-red sm:text-[2.25rem]">
          {curso.titulo}
        </h3>
        {curso.subtitulo && (
          <p className="aula-pretty mt-2 max-w-xl font-sans text-[15px] leading-relaxed text-spica-text-secondary">
            {curso.subtitulo}
          </p>
        )}
      </div>

      <div className="flex items-center gap-4 sm:gap-6">
        <div className="flex flex-col items-center gap-1.5">
          <ProgressRing value={pct} size={60}>
            <span className="font-sans text-[13px] tabular-nums text-spica-text-primary">{Math.round(pct * 100)}%</span>
          </ProgressRing>
          <span className="hidden font-sans text-[11px] tabular-nums text-spica-text-muted sm:block">
            {curso.completadas}/{curso.totalClases} vistas
          </span>
        </div>
        <span className="hidden h-11 w-11 place-items-center rounded-full border border-spica-border text-spica-text-secondary transition-[background-color,border-color,color] duration-200 group-hover:border-spica-red group-hover:bg-spica-red group-hover:text-white sm:grid">
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}

function EmptyState() {
  return (
    <div className="mt-6 rounded-2xl border border-dashed border-spica-border bg-spica-bg-card px-6 py-14 text-center">
      <p className="font-serif text-2xl text-spica-text-primary">Todavía no tenés cursos habilitados.</p>
      <p className="mx-auto mt-2 max-w-sm font-sans text-[15px] leading-relaxed text-spica-text-secondary">
        Si ya te inscribiste y confirmaste el pago, Silvana te va a habilitar el acceso en breve.
      </p>
      <a
        href={getWaAulaUrl("no veo mi curso")}
        target="_blank"
        rel="noopener noreferrer"
        className="aula-press mt-6 inline-flex items-center gap-2 rounded-full border border-spica-border px-5 py-2.5 font-sans text-sm text-spica-text-primary hover:border-spica-text-muted"
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        Escribile a Silvana
      </a>
    </div>
  );
}
