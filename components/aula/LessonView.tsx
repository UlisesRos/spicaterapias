"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  Download,
  ExternalLink,
  FileText,
  Loader2,
  CalendarDays,
} from "lucide-react";
import Constellation from "./Constellation";
import type { LessonSummary } from "@/lib/aula/types";
import type { LessonDetail } from "@/lib/aula/data";
import { esProxima, formatFecha, pad2 } from "@/lib/aula/format";

type Props = {
  curso: { slug: string; titulo: string };
  clase: LessonDetail;
  clases: LessonSummary[];
  alumno: { email: string; nombre: string };
};

const EASE = [0.23, 1, 0.32, 1] as const;

export default function LessonView({ curso, clase, clases: inicial, alumno }: Props) {
  // El padre monta este componente con key={clase.id}: el estado se reinicia al cambiar de clase.
  const [clases, setClases] = useState(inicial);

  const actual = clases.find((c) => c.id === clase.id);
  const idx = clases.findIndex((c) => c.id === clase.id);
  const accesible = (c: LessonSummary) => c.tieneVideo || c.tieneMaterial;
  const anterior = clases.slice(0, Math.max(idx, 0)).reverse().find(accesible) ?? null;
  const siguiente = clases.slice(idx + 1).find(accesible) ?? null;

  const tieneMaterial = !!clase.pdf || clase.contenido.length > 0;
  const [tab, setTab] = useState<"resumen" | "material">(!clase.embedUrl && tieneMaterial ? "material" : "resumen");

  const completadas = clases.filter((c) => c.completada).length;
  const base = `/aula/${curso.slug}`;

  function setCompletada(value: boolean) {
    setClases((prev) => prev.map((c) => (c.id === clase.id ? { ...c, completada: value } : c)));
  }

  return (
    <main className="mx-auto grid w-full max-w-7xl gap-10 px-4 pb-24 pt-6 sm:px-8 sm:pt-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-14">
      <div className="min-w-0">
        <Link
          href={base}
          className="inline-flex items-center gap-1.5 font-sans text-sm text-spica-text-muted transition-colors hover:text-spica-text-primary"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {curso.titulo}
        </Link>

        <header className="aula-rise mt-6">
          <p className="flex flex-wrap items-center gap-x-4 gap-y-1 font-sans text-sm text-spica-text-muted">
            <span className="text-spica-red">Clase {pad2(clase.orden)}</span>
            {clase.duracion && (
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {clase.duracion}
              </span>
            )}
            {clase.fecha_clase && (
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                {formatFecha(clase.fecha_clase, { weekday: true })}
              </span>
            )}
          </p>
          <h1 className="aula-balance mt-3 font-serif text-[clamp(2rem,4.6vw,3.25rem)] leading-[1.06] tracking-[-0.01em] text-spica-text-primary">
            {clase.titulo}
          </h1>
        </header>

        {/* Reproductor */}
        <div className="aula-rise mt-7" style={{ "--rise-delay": "80ms" } as React.CSSProperties}>
          {clase.embedUrl ? (
            <VideoPlayer src={clase.embedUrl} title={clase.titulo} email={alumno.email} />
          ) : (
            <PendingVideo fecha={clase.fecha_clase} />
          )}
        </div>

        {/* Pestañas */}
        <div className="mt-10 flex gap-8 border-b border-spica-border" role="tablist">
          <TabButton active={tab === "resumen"} onClick={() => setTab("resumen")}>
            Sobre la clase
          </TabButton>
          <TabButton active={tab === "material"} onClick={() => setTab("material")} disabled={!tieneMaterial}>
            Material de lectura
            {tieneMaterial && (
              <span className="ml-2 rounded-full bg-spica-bg-section px-1.5 py-0.5 text-[11px] tabular-nums text-spica-text-secondary">
                {(clase.pdf ? 1 : 0) + (clase.contenido.length ? 1 : 0)}
              </span>
            )}
          </TabButton>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={tab}
            role="tabpanel"
            initial={{ opacity: 0, y: 6, filter: "blur(2px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, transition: { duration: 0.12 } }}
            transition={{ duration: 0.28, ease: EASE }}
            className="pt-8"
          >
            {tab === "resumen" ? (
              <div className="max-w-[68ch]">
                {clase.descripcion ? (
                  <p className="aula-pretty whitespace-pre-line font-sans text-[17px] leading-relaxed text-spica-text-secondary">
                    {clase.descripcion}
                  </p>
                ) : (
                  <p className="font-sans text-[15px] text-spica-text-muted">Esta clase no tiene descripción.</p>
                )}
                {tieneMaterial && (
                  <button
                    onClick={() => setTab("material")}
                    className="group mt-6 inline-flex items-center gap-2 font-sans text-sm text-spica-red hover:text-spica-red-hover"
                  >
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    Ir al material de lectura
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            ) : (
              <Material clase={clase} />
            )}
          </motion.div>
        </AnimatePresence>

        {/* Completar + navegación */}
        <div className="mt-14 border-t border-spica-border pt-8">
          <CompleteButton
            lessonId={clase.id}
            completada={!!actual?.completada}
            onChange={setCompletada}
            disabled={!clase.embedUrl && !tieneMaterial}
          />

          <nav className="mt-8 grid gap-3 sm:grid-cols-2" aria-label="Navegación entre clases">
            {anterior ? (
              <NavCard href={`${base}/${anterior.id}`} dir="prev" clase={anterior} />
            ) : (
              <span className="hidden sm:block" />
            )}
            {siguiente && <NavCard href={`${base}/${siguiente.id}`} dir="next" clase={siguiente} highlight={!!actual?.completada} />}
          </nav>
        </div>
      </div>

      {/* Lista de clases */}
      <aside className="lg:sticky lg:top-20 lg:max-h-[calc(100dvh-6rem)] lg:self-start lg:overflow-y-auto lg:pb-6">
        <div className="mb-4 flex items-baseline justify-between">
          <h2 className="font-serif text-xl text-spica-text-primary">Clases</h2>
          <span className="font-sans text-xs tabular-nums text-spica-text-muted">
            {completadas}/{clases.length} vistas
          </span>
        </div>
        <div className="mb-5 h-1 overflow-hidden rounded-full bg-spica-border">
          <div
            className="h-full origin-left rounded-full bg-spica-red transition-transform duration-700"
            style={{
              transform: `scaleX(${clases.length ? completadas / clases.length : 0})`,
              transitionTimingFunction: "var(--ease-out-strong)",
            }}
          />
        </div>
        <ol className="space-y-0.5">
          {clases.map((c) => {
            const isActual = c.id === clase.id;
            const disponible = accesible(c);
            const inner = (
              <>
                <span
                  className={`grid h-7 w-7 shrink-0 place-items-center rounded-full font-sans text-[11px] tabular-nums transition-colors duration-300 ${
                    c.completada
                      ? "bg-spica-red text-white"
                      : isActual
                      ? "border-2 border-spica-red text-spica-red"
                      : disponible
                      ? "border border-spica-border text-spica-text-secondary"
                      : "border border-dashed border-spica-text-muted/50 text-spica-text-muted"
                  }`}
                >
                  {c.completada ? <Check className="h-3.5 w-3.5" strokeWidth={2.5} aria-label="Vista" /> : pad2(c.orden)}
                </span>
                <span className="min-w-0">
                  <span
                    className={`block truncate font-sans text-sm ${
                      isActual ? "text-spica-text-primary" : disponible ? "text-spica-text-secondary" : "text-spica-text-muted"
                    }`}
                  >
                    {c.titulo}
                  </span>
                  {!disponible && <span className="block font-sans text-[11px] text-spica-text-muted">Próximamente</span>}
                </span>
              </>
            );
            return (
              <li key={c.id}>
                {disponible ? (
                  <Link
                    href={`${base}/${c.id}`}
                    aria-current={isActual ? "page" : undefined}
                    className={`flex items-center gap-3 rounded-lg px-2.5 py-2 transition-colors duration-150 ${
                      isActual ? "bg-spica-bg-card ring-1 ring-spica-border" : "hover:bg-spica-bg-section/70"
                    }`}
                  >
                    {inner}
                  </Link>
                ) : (
                  <div className="flex items-center gap-3 px-2.5 py-2">{inner}</div>
                )}
              </li>
            );
          })}
        </ol>
      </aside>
    </main>
  );
}

/* ─── Reproductor con marca de agua ───────────────────────────── */

const WM_POS = [
  "top-3 right-4",
  "bottom-14 left-4",
  "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
  "top-3 left-4",
  "bottom-14 right-4",
];

function VideoPlayer({ src, title, email }: { src: string; title: string; email: string }) {
  const [pos, setPos] = useState(0);

  // La marca de agua cambia de lugar cada 40 s: dificulta recortarla en una grabación de pantalla.
  useEffect(() => {
    const id = setInterval(() => setPos((p) => (p + 1) % WM_POS.length), 40_000);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      onContextMenu={(e) => e.preventDefault()}
      className="relative aspect-video w-full overflow-hidden rounded-2xl bg-spica-night shadow-[0_24px_48px_-28px_rgba(30,23,18,0.55)]"
    >
      <iframe
        src={src}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
        className="absolute inset-0 h-full w-full border-0"
      />
      <AnimatePresence mode="wait">
        <motion.span
          key={pos}
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className={`pointer-events-none absolute z-10 select-none font-sans text-[11px] tracking-wide text-white/40 sm:text-xs ${WM_POS[pos]}`}
          style={{ textShadow: "0 1px 3px rgba(0,0,0,0.6)" }}
        >
          {email}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

function PendingVideo({ fecha }: { fecha: string | null }) {
  const proxima = esProxima(fecha);
  return (
    <div className="relative isolate grid aspect-video w-full place-items-center overflow-hidden rounded-2xl bg-spica-night px-6 text-center text-spica-star">
      <Constellation label={false} className="absolute inset-0 -z-10 h-full w-full opacity-50" />
      <div>
        <p className="font-serif text-2xl sm:text-3xl">La grabación todavía no está.</p>
        <p className="mx-auto mt-2 max-w-sm font-sans text-sm leading-relaxed text-spica-star/65">
          {fecha && proxima
            ? `Este encuentro es el ${formatFecha(fecha, { weekday: true })}. El video se sube después de la clase.`
            : "Silvana la va a subir en breve. Mientras tanto, podés leer el material."}
        </p>
      </div>
    </div>
  );
}

/* ─── Material de lectura ─────────────────────────────────────── */

function Material({ clase }: { clase: LessonDetail }) {
  const src = `/api/aula/material/${clase.id}`;
  return (
    <div className="space-y-12">
      {clase.pdf && (
        <section>
          <div className="flex flex-col gap-4 rounded-xl bg-spica-bg-card p-5 ring-1 ring-spica-border sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-spica-red/[0.08] text-spica-red">
                <FileText className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block truncate font-sans text-[15px] text-spica-text-primary">{clase.pdf.nombre}</span>
                <span className="block font-sans text-xs text-spica-text-muted">PDF · material de la clase</span>
              </span>
            </div>
            <div className="flex gap-2">
              <a
                href={src}
                target="_blank"
                rel="noopener noreferrer"
                className="aula-press inline-flex items-center gap-2 rounded-full bg-spica-red px-4 py-2.5 font-sans text-sm text-white hover:bg-spica-red-hover"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                Abrir
              </a>
              <a
                href={`${src}?descargar=1`}
                className="aula-press inline-flex items-center gap-2 rounded-full border border-spica-border px-4 py-2.5 font-sans text-sm text-spica-text-primary hover:border-spica-text-muted"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Descargar
              </a>
            </div>
          </div>
          {/* Vista previa embebida en pantallas grandes (en celulares se abre aparte) */}
          <iframe
            src={src}
            title={clase.pdf.nombre}
            className="mt-4 hidden h-[78vh] w-full rounded-xl border border-spica-border bg-white md:block"
          />
        </section>
      )}

      {clase.contenido.length > 0 && (
        <article className="max-w-[68ch] space-y-10">
          {clase.contenido.map((b) => (
            <section key={b.id}>
              {b.titulo && (
                <h2 className="mb-3 font-serif text-2xl leading-snug text-spica-text-primary sm:text-[1.65rem]">{b.titulo}</h2>
              )}
              <div className="spica-prose aula-pretty">
                {b.cuerpo.split(/\n{2,}/).map((p, i) => (
                  <p key={i} className="whitespace-pre-line">
                    {p}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </article>
      )}
    </div>
  );
}

/* ─── Marcar como vista ───────────────────────────────────────── */

function CompleteButton({
  lessonId,
  completada,
  onChange,
  disabled,
}: {
  lessonId: string;
  completada: boolean;
  onChange: (v: boolean) => void;
  disabled?: boolean;
}) {
  const reduce = useReducedMotion();
  const [saving, setSaving] = useState(false);
  const [burst, setBurst] = useState(0);
  const [error, setError] = useState(false);

  const particles = useMemo(
    () => Array.from({ length: 8 }, (_, i) => ({ angle: (i / 8) * Math.PI * 2 + 0.3, dist: 30 + (i % 3) * 8 })),
    []
  );

  async function toggle() {
    const next = !completada;
    setSaving(true);
    setError(false);
    onChange(next); // optimista
    if (next && !reduce) setBurst((b) => b + 1);
    const res = await fetch("/api/aula/progreso", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lessonId, completada: next }),
    }).catch(() => null);
    setSaving(false);
    if (!res?.ok) {
      onChange(!next);
      setError(true);
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-4">
      <button
        onClick={toggle}
        disabled={saving || disabled}
        aria-pressed={completada}
        className={`aula-press relative inline-flex items-center gap-2.5 rounded-full px-5 py-3 font-sans text-sm disabled:cursor-not-allowed disabled:opacity-50 ${
          completada
            ? "bg-spica-red/[0.08] text-spica-red hover:bg-spica-red/[0.12]"
            : "bg-spica-text-primary text-spica-bg-base hover:bg-spica-night"
        }`}
      >
        {/* Chispas al completar: evento poco frecuente, merece un detalle */}
        <span className="pointer-events-none absolute left-7 top-1/2" aria-hidden="true">
          {burst > 0 &&
            particles.map((p, i) => (
              <motion.span
                key={`${burst}-${i}`}
                className="absolute h-1 w-1 rounded-full bg-spica-red"
                initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                animate={{ x: Math.cos(p.angle) * p.dist, y: Math.sin(p.angle) * p.dist, opacity: 0, scale: 0.4 }}
                transition={{ duration: 0.7, ease: EASE }}
              />
            ))}
        </span>
        <span className="relative grid h-5 w-5 place-items-center">
          {saving ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <svg viewBox="0 0 20 20" className="h-5 w-5" aria-hidden="true">
              <circle cx="10" cy="10" r="9" fill="none" stroke="currentColor" strokeOpacity={completada ? 1 : 0.5} strokeWidth="1.5" />
              <motion.path
                d="M6 10.2l2.6 2.6L14 7.4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={false}
                animate={{ pathLength: completada ? 1 : 0, opacity: completada ? 1 : 0 }}
                transition={{ duration: reduce ? 0 : 0.35, ease: EASE }}
              />
            </svg>
          )}
        </span>
        {completada ? "Clase vista" : "Marcar como vista"}
      </button>
      {error && <span className="font-sans text-sm text-spica-red">No se pudo guardar. Probá de nuevo.</span>}
      {completada && !error && (
        <motion.span
          initial={{ opacity: 0, x: -4 }}
          animate={{ opacity: 1, x: 0 }}
          className="font-sans text-sm text-spica-text-muted"
        >
          Tu avance quedó guardado.
        </motion.span>
      )}
    </div>
  );
}

/* ─── Piezas chicas ───────────────────────────────────────────── */

function TabButton({
  active,
  onClick,
  disabled,
  children,
}: {
  active: boolean;
  onClick: () => void;
  disabled?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      role="tab"
      aria-selected={active}
      onClick={onClick}
      disabled={disabled}
      className={`relative inline-flex items-center pb-3.5 font-sans text-[15px] transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-40 ${
        active ? "text-spica-text-primary" : "text-spica-text-muted hover:text-spica-text-secondary"
      }`}
    >
      {children}
      {active && (
        <motion.span
          layoutId="aula-tab-underline"
          className="absolute -bottom-px left-0 right-0 h-0.5 rounded-full bg-spica-red"
          transition={{ duration: 0.3, ease: EASE }}
        />
      )}
    </button>
  );
}

function NavCard({
  href,
  dir,
  clase,
  highlight,
}: {
  href: string;
  dir: "prev" | "next";
  clase: LessonSummary;
  highlight?: boolean;
}) {
  const next = dir === "next";
  return (
    <Link
      href={href}
      className={`group flex min-w-0 items-center gap-4 rounded-xl p-4 ring-1 transition-[background-color,box-shadow] duration-200 ${
        next ? "sm:col-start-2 sm:flex-row-reverse sm:text-right" : ""
      } ${
        highlight
          ? "bg-spica-night text-spica-star ring-spica-night"
          : "bg-spica-bg-card ring-spica-border hover:ring-spica-red/40"
      }`}
    >
      <span
        className={`grid h-9 w-9 shrink-0 place-items-center rounded-full ${
          highlight ? "bg-spica-red text-white" : "bg-spica-bg-section text-spica-text-secondary"
        }`}
      >
        {next ? (
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
        ) : (
          <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5" aria-hidden="true" />
        )}
      </span>
      <span className="min-w-0">
        <span className={`block font-sans text-xs ${highlight ? "text-spica-star/60" : "text-spica-text-muted"}`}>
          {next ? "Siguiente" : "Anterior"} · Clase {pad2(clase.orden)}
        </span>
        <span className={`block truncate font-serif text-lg ${highlight ? "text-spica-star" : "text-spica-text-primary"}`}>
          {clase.titulo}
        </span>
      </span>
    </Link>
  );
}
