"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Clock, MapPin } from "lucide-react";
import type { Terapia } from "@/lib/data/terapias";
import SectionLabel from "@/components/ui/SectionLabel";
import TypewriterText from "@/components/ui/TypewriterText";
import { getWaUrl } from "@/lib/whatsapp";

/** Variante reutilizable de fadeUp con whileInView */
const fadeUp = (delay = 0, duration = 0.7) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 } as const,
  viewport: { once: true, margin: "-60px 0px" } as const,
  transition: {
    duration,
    delay,
    ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
  },
});

/* ═══════════════════════════════════════════════════════════════════════ */
/* LAYOUT ROOT                                                             */
/* ═══════════════════════════════════════════════════════════════════════ */

export default function TerapiaLayout({ terapia }: { terapia: Terapia }) {
  return (
    <article className="overflow-x-hidden">
      <HeroSection terapia={terapia} />
      <QueEsSection terapia={terapia} />
      <ComoFuncionaSection terapia={terapia} />
      <ParaQuienSection terapia={terapia} />
      <DatosSection terapia={terapia} />
      <CtaSection terapia={terapia} />
    </article>
  );
}

/* ═══════════════════════════════════════════════════════════════════════ */
/* SECCIÓN 1 — HERO                                                        */
/* ═══════════════════════════════════════════════════════════════════════ */

function HeroSection({ terapia }: { terapia: Terapia }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  // Parallax sutil: la imagen sube un 18% mientras scrolleás el hero
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

  return (
    <section
      ref={ref}
      className="relative flex items-end min-h-[82vh] overflow-hidden pt-20"
    >
      {/* ── Imagen parallax ── */}
      <motion.div
        style={{ y: imageY }}
        className="absolute inset-0 scale-[1.18]"
        aria-hidden="true"
      >
        <Image
          src={terapia.heroImage}
          alt={terapia.nombre}
          fill
          priority
          quality={90}
          className="object-cover object-center"
          sizes="100vw"
        />
      </motion.div>

      {/* ── Gradiente oscuro ── */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(42,33,26,0.12) 0%, rgba(42,33,26,0.38) 38%, rgba(42,33,26,0.84) 72%, rgba(42,33,26,0.97) 100%)",
        }}
        aria-hidden="true"
      />

      {/* ── Contenido ── */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pb-16 sm:pb-20 lg:pb-28">
        {/* Badge */}
        <motion.p
          {...fadeUp(0.25)}
          className="font-sans text-xs uppercase tracking-widest text-white/55 mb-5"
        >
          {terapia.badge}
        </motion.p>

        {/* h1 — accesible para SEO + TypewriterText visual */}
        <motion.h1
          {...fadeUp(0.45)}
          className="font-serif text-[clamp(2.2rem,6vw,4.5rem)] leading-[1.08] tracking-tight text-white mb-6 max-w-4xl"
        >
          <span className="sr-only">{terapia.nombre}</span>
          <TypewriterText
            texts={terapia.typewriterTexts}
            aria-hidden
          />
        </motion.h1>

        {/* Subtítulo */}
        <motion.p
          {...fadeUp(0.65)}
          className="font-sans text-lg sm:text-xl text-white/60 leading-relaxed max-w-xl mb-10"
        >
          {terapia.subtitulo}
        </motion.p>

        {/* Chips + CTA */}
        <motion.div {...fadeUp(0.8)} className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
          {/* Chips de duración y modalidad */}
          <div className="flex flex-wrap gap-2.5">
            <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/18 bg-white/6 text-white/65 font-sans text-sm backdrop-blur-sm">
              <Clock className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" />
              {terapia.duracion}
            </span>
            {terapia.modalidad.map((m) => (
              <span
                key={m}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/18 bg-white/6 text-white/65 font-sans text-sm backdrop-blur-sm"
              >
                <MapPin className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" />
                {m}
              </span>
            ))}
          </div>

          {/* CTA WhatsApp */}
          <a
            href={getWaUrl(terapia.nombre)}
            target="_blank"
            rel="noopener noreferrer"
            className="group sm:ml-auto inline-flex items-center justify-center gap-2 bg-spica-red hover:bg-spica-red-hover text-white font-sans font-medium text-sm px-7 py-3.5 rounded-xl transition-colors duration-200"
          >
            Reservar sesión
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" aria-hidden="true" />
          </a>
        </motion.div>

        {/* Nota pie */}
        <motion.p
          {...fadeUp(0.95)}
          className="font-sans text-[11px] uppercase tracking-widest text-white/28 mt-8"
        >
          ✦ Spica Terapias · Rosario, Argentina
        </motion.p>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════ */
/* SECCIÓN 2 — QUÉ ES                                                      */
/* ═══════════════════════════════════════════════════════════════════════ */

function QueEsSection({ terapia }: { terapia: Terapia }) {
  return (
    <section className="bg-spica-bg-base py-24 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-[1fr_400px] gap-16 lg:gap-24 items-start">

          {/* Texto */}
          <div>
            <motion.div {...fadeUp(0)} className="mb-3">
              <SectionLabel>Qué es</SectionLabel>
            </motion.div>

            <motion.h2
              {...fadeUp(0.1)}
              className="font-serif text-[clamp(2rem,4vw,3.25rem)] text-spica-text-primary leading-tight tracking-tight mb-10"
            >
              {terapia.nombre}
            </motion.h2>

            {/* Primer párrafo — lead (tipografía más grande) */}
            {terapia.queEs[0] && (
              <motion.p
                {...fadeUp(0.18)}
                className="font-sans text-xl lg:text-2xl text-spica-text-primary leading-relaxed mb-7 font-normal"
              >
                {terapia.queEs[0]}
              </motion.p>
            )}

            {/* Párrafos restantes */}
            {terapia.queEs.slice(1).map((para, i) => (
              <motion.p
                key={i}
                {...fadeUp(0.24 + i * 0.08)}
                className="font-sans text-lg text-spica-text-secondary leading-[1.6] mb-5 last:mb-0"
              >
                {para}
              </motion.p>
            ))}
          </div>

          {/* Imagen */}
          <motion.div
            {...fadeUp(0.12)}
            className="relative h-[420px] lg:h-[560px] rounded-2xl overflow-hidden"
          >
            <Image
              src={terapia.queEsImage}
              alt={`${terapia.nombre} — sesión con Silvana Fernández`}
              fill
              className="object-cover transition-transform duration-700 ease-out hover:scale-105"
              style={terapia.queEsImagePosition ? { objectPosition: terapia.queEsImagePosition } : undefined}
              sizes="(max-width: 1024px) 100vw, 400px"
            />
            {/* Overlay sutil en el borde inferior de la imagen */}
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-spica-bg-dark/20 to-transparent pointer-events-none" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════ */
/* SECCIÓN 3 — CÓMO FUNCIONA                                              */
/* ═══════════════════════════════════════════════════════════════════════ */

function ComoFuncionaSection({ terapia }: { terapia: Terapia }) {
  return (
    <section className="bg-spica-bg-section py-24 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="lg:grid lg:grid-cols-[380px_1fr] lg:gap-24 items-start">

          {/* Header sticky en desktop */}
          <div className="mb-16 lg:mb-0 lg:sticky lg:top-28">
            <motion.div {...fadeUp(0)} className="mb-3">
              <SectionLabel>Cómo funciona</SectionLabel>
            </motion.div>
            <motion.h2
              {...fadeUp(0.1)}
              className="font-serif text-[clamp(2rem,4vw,3rem)] text-spica-text-primary leading-tight tracking-tight mb-5"
            >
              {terapia.comoFunciona.pasos.length} momentos que definen la sesión.
            </motion.h2>
            <motion.p
              {...fadeUp(0.2)}
              className="font-sans text-lg text-spica-text-secondary leading-relaxed"
            >
              {terapia.comoFunciona.intro}
            </motion.p>
          </div>

          {/* Timeline vertical */}
          <div className="relative">
            {/* Línea conectora */}
            <div
              className="absolute left-6 top-6 bottom-6 w-px bg-spica-border"
              aria-hidden="true"
            />

            {terapia.comoFunciona.pasos.map((paso, i) => (
              <motion.div
                key={paso.numero}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px 0px" }}
                transition={{
                  duration: 0.65,
                  delay: i * 0.1,
                  ease: [0.25, 0.46, 0.45, 0.94],
                }}
                className="relative flex gap-8 pb-14 last:pb-0"
              >
                {/* Indicador numerado */}
                <div className="relative z-10 flex-shrink-0 w-12 h-12 rounded-full bg-spica-bg-base border border-spica-border flex items-center justify-center">
                  <span className="font-sans text-[11px] font-semibold text-spica-accent-warm">
                    {paso.numero}
                  </span>
                </div>

                {/* Contenido del paso */}
                <div className="pt-2.5 min-w-0">
                  <h3 className="font-serif text-xl lg:text-2xl text-spica-text-primary mb-2.5">
                    {paso.titulo}
                  </h3>
                  <p className="font-sans text-base lg:text-lg text-spica-text-secondary leading-relaxed">
                    {paso.descripcion}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════ */
/* SECCIÓN 4 — PARA QUIÉN                                                 */
/* ═══════════════════════════════════════════════════════════════════════ */

function ParaQuienSection({ terapia }: { terapia: Terapia }) {
  return (
    <section className="bg-spica-bg-base py-24 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div {...fadeUp(0)} className="mb-3">
          <SectionLabel>Para quién es</SectionLabel>
        </motion.div>
        <motion.h2
          {...fadeUp(0.1)}
          className="font-serif text-[clamp(2rem,4vw,3.25rem)] text-spica-text-primary leading-tight tracking-tight mb-14 max-w-2xl"
        >
          Situaciones y malestares que esta terapia trabaja.
        </motion.h2>

        {/* Tags con hover de fondo deslizante */}
        <div className="flex flex-wrap gap-3">
          {terapia.paraQuien.map((situacion, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px 0px" }}
              transition={{
                duration: 0.5,
                delay: i * 0.06,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
              className="group relative inline-flex items-center gap-2.5 px-5 py-3 rounded-full border border-spica-border overflow-hidden cursor-default select-none"
            >
              {/* Fondo que desliza desde la izquierda en hover */}
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-spica-accent-warm/10 -translate-x-full group-hover:translate-x-0 transition-transform duration-350 ease-out"
              />
              {/* Punto decorativo */}
              <span
                aria-hidden="true"
                className="relative w-1.5 h-1.5 rounded-full bg-spica-accent-warm flex-shrink-0"
              />
              <span className="relative font-sans text-sm text-spica-text-secondary">
                {situacion}
              </span>
            </motion.span>
          ))}
        </div>

        {/* Nota sobre el concepto de síntoma */}
        <motion.p
          {...fadeUp(0.3)}
          className="font-sans text-sm text-spica-text-muted mt-10 max-w-xl leading-relaxed"
        >
          ✦ Por "síntoma" se entiende cualquier malestar: físico, emocional, vincular, laboral o económico.
        </motion.p>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════ */
/* SECCIÓN 5 — DATOS CONCRETOS                                             */
/* ═══════════════════════════════════════════════════════════════════════ */

function DatosSection({ terapia }: { terapia: Terapia }) {
  return (
    <section className="py-24 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div {...fadeUp(0)} className="mb-3">
          <SectionLabel>Información práctica</SectionLabel>
        </motion.div>
        <motion.h2
          {...fadeUp(0.1)}
          className="font-serif text-[clamp(2rem,4vw,3rem)] text-spica-text-primary mb-14"
        >
          Todo lo que necesitás saber.
        </motion.h2>

        {/* Grid de datos */}
        <div className="grid grid-cols-2 gap-3 lg:gap-0 lg:grid-cols-4 lg:border lg:border-spica-border lg:rounded-2xl lg:overflow-hidden lg:divide-x lg:divide-spica-border">
          {terapia.datos.map((dato, i) => (
            <motion.div
              key={dato.label}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-40px 0px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="p-6 lg:p-10 rounded-xl border border-spica-border bg-spica-bg-section lg:rounded-none lg:border-0 lg:bg-spica-bg-base"
            >
              <p className="font-sans text-[10px] uppercase tracking-[0.12em] text-spica-text-muted mb-3">
                {dato.label}
              </p>
              <p className="font-serif text-xl lg:text-2xl text-spica-text-primary leading-snug">
                {dato.valor}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════ */
/* SECCIÓN 6 — CTA                                                         */
/* ═══════════════════════════════════════════════════════════════════════ */

function CtaSection({ terapia }: { terapia: Terapia }) {
  return (
    <section className="bg-spica-bg-dark py-28 lg:py-36 relative overflow-hidden">
      {/* Decoración sutil de fondo */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.03] pointer-events-none select-none flex items-center justify-center overflow-hidden"
      >
        <span className="font-serif text-[22rem] leading-none text-white whitespace-nowrap">
          ✦
        </span>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
        <motion.p
          {...fadeUp(0)}
          className="font-sans text-[11px] uppercase tracking-widest text-white/30 mb-7"
        >
          ¿Listo para dar el primer paso?
        </motion.p>

        <motion.h2
          {...fadeUp(0.12)}
          className="font-serif text-[clamp(2.2rem,5.5vw,4.5rem)] text-white leading-[1.08] tracking-tight mb-7"
        >
          {terapia.nombre}
        </motion.h2>

        <motion.p
          {...fadeUp(0.22)}
          className="font-sans text-lg text-white/50 mb-14 max-w-md mx-auto leading-relaxed"
        >
          Escribime para coordinar tu sesión o resolver cualquier consulta.
        </motion.p>

        <motion.div
          {...fadeUp(0.32)}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          {/* Botón principal */}
          <a
            href={getWaUrl(terapia.nombre)}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-2.5 bg-spica-red hover:bg-spica-red-hover text-white font-sans font-medium px-9 py-4 rounded-xl transition-colors duration-200"
          >
            Reservar mi sesión
            <ArrowRight
              className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200"
              aria-hidden="true"
            />
          </a>

          {/* Botón secundario */}
          <Link
            href="/contacto"
            className="group inline-flex items-center justify-center gap-2 border border-white/20 hover:border-white/45 text-white/65 hover:text-white font-sans font-medium px-9 py-4 rounded-xl transition-all duration-200"
          >
            Hacer una consulta
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
