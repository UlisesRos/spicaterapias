"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle, XCircle, ChevronDown } from "lucide-react";
import type { Curso, CursoAstrologia, CursoLineal, AstrologiaNivel } from "@/lib/data/cursos";
import SectionLabel from "@/components/ui/SectionLabel";
import TypewriterText from "@/components/ui/TypewriterText";
import { getWaUrl } from "@/lib/whatsapp";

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

export default function FormacionLayout({ curso }: { curso: Curso }) {
  return (
    <article className="overflow-x-hidden">
      <HeroSection curso={curso} />
      <PorQueLoEnseñaSection curso={curso} />
      {curso.claseGratuitaUrl && <ClaseGratuitaSection url={curso.claseGratuitaUrl} />}
      <ParaQuienSection curso={curso} />
      <EstructuraSection curso={curso} />
      <ComoEsEstudiarSection curso={curso} />
      <DatosSection curso={curso} />
      <CtaSection curso={curso} />
    </article>
  );
}

/* ═══════════════════════════════════════════════════════════════════════ */
/* HERO                                                                    */
/* ═══════════════════════════════════════════════════════════════════════ */

function HeroSection({ curso }: { curso: Curso }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

  return (
    <section ref={ref} className="relative flex items-end min-h-[82vh] overflow-hidden pt-20">
      <motion.div style={{ y: imageY }} className="absolute inset-0 scale-[1.18]" aria-hidden="true">
        <Image src={curso.heroImage} alt={curso.nombre} fill priority quality={90}
          className="object-cover object-center" sizes="100vw" />
      </motion.div>

      <div className="absolute inset-0" style={{
        background: "linear-gradient(to bottom, rgba(42,33,26,0.12) 0%, rgba(42,33,26,0.38) 38%, rgba(42,33,26,0.84) 72%, rgba(42,33,26,0.97) 100%)",
      }} aria-hidden="true" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pb-16 sm:pb-20 lg:pb-28">
        <motion.p
          {...fadeUp(0.25)}
          className="font-sans text-xs uppercase tracking-widest text-white/55 mb-5"
        >
          {curso.badge}
        </motion.p>

        <motion.h1 {...fadeUp(0.45)}
          className="font-serif text-[clamp(2.2rem,6vw,4.5rem)] leading-[1.08] tracking-tight text-white mb-6 max-w-4xl"
        >
          <span className="sr-only">{curso.nombre}</span>
          <TypewriterText texts={curso.typewriterTexts} aria-hidden />
        </motion.h1>

        <motion.p {...fadeUp(0.65)}
          className="font-sans text-lg sm:text-xl text-white/60 leading-relaxed max-w-xl mb-10"
        >
          {curso.subtitulo}
        </motion.p>

        <motion.div {...fadeUp(0.8)} className="flex flex-wrap gap-4">
          <a href={getWaUrl(curso.nombre)} target="_blank" rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 bg-spica-red hover:bg-spica-red-hover text-white font-sans font-medium text-sm px-7 py-3 rounded-xl transition-colors duration-200"
          >
            Consultar sobre la formación
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" aria-hidden="true" />
          </a>
        </motion.div>

        <motion.p {...fadeUp(0.95)} className="font-sans text-[11px] uppercase tracking-widest text-white/28 mt-8">
          ✦ Spica Terapias · Rosario, Argentina
        </motion.p>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════ */
/* POR QUÉ LO ENSEÑA                                                       */
/* ═══════════════════════════════════════════════════════════════════════ */

function PorQueLoEnseñaSection({ curso }: { curso: Curso }) {
  return (
    <section className="bg-spica-bg-base py-24 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-[1fr_380px] gap-16 lg:gap-24 items-start">
          <div>
            <motion.div {...fadeUp(0)} className="mb-3">
              <SectionLabel>Por qué lo enseña</SectionLabel>
            </motion.div>
            <motion.h2 {...fadeUp(0.1)}
              className="font-serif text-[clamp(2rem,4vw,3.25rem)] text-spica-text-primary leading-tight tracking-tight mb-10"
            >
              {curso.nombre}
            </motion.h2>

            {curso.porQueLoEnseña[0] && (
              <motion.p {...fadeUp(0.18)}
                className="font-sans text-xl lg:text-2xl text-spica-text-primary leading-relaxed mb-7"
              >
                {curso.porQueLoEnseña[0]}
              </motion.p>
            )}
            {curso.porQueLoEnseña.slice(1).map((para, i) => (
              <motion.p key={i} {...fadeUp(0.24 + i * 0.08)}
                className="font-sans text-lg text-spica-text-secondary leading-[1.6] mb-5 last:mb-0"
              >
                {para}
              </motion.p>
            ))}
          </div>

          <motion.div {...fadeUp(0.12)}
            className="relative h-[420px] lg:h-[540px] rounded-2xl overflow-hidden"
          >
            <Image src={curso.queEsImage} alt={`Silvana Fernández — ${curso.nombre}`} fill
              className="object-cover hover:scale-105 transition-transform duration-700 ease-out"
              style={curso.queEsImagePosition ? { objectPosition: curso.queEsImagePosition } : undefined}
              sizes="(max-width: 1024px) 100vw, 380px" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════ */
/* CLASE GRATUITA                                                          */
/* ═══════════════════════════════════════════════════════════════════════ */

function ClaseGratuitaSection({ url }: { url: string }) {
  const embedUrl = url.replace("watch?v=", "embed/");
  return (
    <section className="bg-spica-bg-section py-24 lg:py-32">
      <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div {...fadeUp(0)} className="mb-3">
          <SectionLabel>Clase gratuita</SectionLabel>
        </motion.div>
        <motion.h2 {...fadeUp(0.1)}
          className="font-serif text-[clamp(2rem,4vw,3rem)] text-spica-text-primary leading-tight tracking-tight mb-4"
        >
          Probá una clase antes de inscribirte.
        </motion.h2>
        <motion.p {...fadeUp(0.18)}
          className="font-sans text-lg text-spica-text-secondary leading-relaxed mb-12 max-w-xl"
        >
          Mirá esta clase introductoria gratuita para conocer la propuesta, el estilo y el enfoque de la formación.
        </motion.p>
        <motion.div
          {...fadeUp(0.28)}
          className="relative w-full overflow-hidden rounded-2xl shadow-2xl"
          style={{ aspectRatio: "16/9" }}
        >
          <iframe
            src={embedUrl}
            title="Clase gratuita"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 w-full h-full border-0"
          />
        </motion.div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════ */
/* PARA QUIÉN (SÍ / NO)                                                   */
/* ═══════════════════════════════════════════════════════════════════════ */

function ParaQuienSection({ curso }: { curso: Curso }) {
  return (
    <section className="bg-spica-bg-section py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div {...fadeUp(0)} className="mb-3">
          <SectionLabel>Para quién es</SectionLabel>
        </motion.div>
        <motion.h2 {...fadeUp(0.1)}
          className="font-serif text-[clamp(2rem,4vw,3rem)] text-spica-text-primary leading-tight tracking-tight mb-14 max-w-2xl"
        >
          Esta formación es para vos si...
        </motion.h2>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Para quién SÍ */}
          <motion.div {...fadeUp(0.15)}>
            <div className="flex items-center gap-3 mb-6">
              <CheckCircle className="w-5 h-5 text-spica-accent-sage flex-shrink-0" aria-hidden="true" />
              <h3 className="font-serif text-xl text-spica-text-primary">Esta formación es para vos.</h3>
            </div>
            <ul className="space-y-4">
              {curso.paraQuien.map((item, i) => (
                <motion.li key={i}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px 0px" }}
                  transition={{ duration: 0.5, delay: i * 0.07, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className="flex items-start gap-3"
                >
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-spica-accent-sage flex-shrink-0" aria-hidden="true" />
                  <span className="font-sans text-base text-spica-text-secondary leading-relaxed">{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Para quién NO */}
          <motion.div {...fadeUp(0.25)}>
            <div className="flex items-center gap-3 mb-6">
              <XCircle className="w-5 h-5 text-spica-text-muted flex-shrink-0" aria-hidden="true" />
              <h3 className="font-serif text-xl text-spica-text-primary">Esta formación no es para vos si</h3>
            </div>
            <ul className="space-y-4">
              {curso.paraQuienNo.map((item, i) => (
                <motion.li key={i}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px 0px" }}
                  transition={{ duration: 0.5, delay: i * 0.07, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className="flex items-start gap-3"
                >
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-spica-text-muted/50 flex-shrink-0" aria-hidden="true" />
                  <span className="font-sans text-base text-spica-text-muted leading-relaxed">{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════ */
/* ESTRUCTURA DEL PROGRAMA                                                */
/* ═══════════════════════════════════════════════════════════════════════ */

function EstructuraSection({ curso }: { curso: Curso }) {
  return (
    <section className="bg-spica-bg-base py-24 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div {...fadeUp(0)} className="mb-3">
          <SectionLabel>Estructura del programa</SectionLabel>
        </motion.div>
        <motion.h2 {...fadeUp(0.1)}
          className="font-serif text-[clamp(2rem,4vw,3rem)] text-spica-text-primary leading-tight tracking-tight mb-14"
        >
          Qué vas a aprender.
        </motion.h2>

        {curso.tipo === "astrologia" ? (
          <AstrologiaNivelesTabs curso={curso} />
        ) : (
          <ModulosAcordeon curso={curso} />
        )}
      </div>
    </section>
  );
}

/* ─── Tabs para Astrología ──────────────────────────────────────────── */

function AstrologiaNivelesTabs({ curso }: { curso: CursoAstrologia }) {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <div>
      {/* Tab buttons */}
      <div className="flex gap-2 mb-10 overflow-x-auto scrollbar-hide">
        {curso.niveles.map((nivel, i) => (
          <button
            key={nivel.numero}
            onClick={() => setActiveIdx(i)}
            className={`relative flex-shrink-0 px-6 py-3 rounded-xl font-sans text-sm font-medium transition-all duration-200 ${
              activeIdx === i
                ? "bg-spica-text-primary text-spica-text-inverse"
                : "bg-spica-bg-section text-spica-text-secondary hover:text-spica-text-primary"
            }`}
          >
            Nivel {nivel.numero}
            {activeIdx === i && (
              <motion.span
                layoutId="tab-indicator"
                className="absolute inset-0 bg-spica-text-primary rounded-xl -z-10"
                transition={{ type: "spring", stiffness: 380, damping: 36 }}
              />
            )}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeIdx}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <NivelContent nivel={curso.niveles[activeIdx]} />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function NivelContent({ nivel }: { nivel: AstrologiaNivel }) {
  return (
    <div className="grid lg:grid-cols-[1fr_300px] gap-10 lg:gap-16">
      <div>
        <h3 className="font-serif text-2xl lg:text-3xl text-spica-text-primary mb-4">
          {nivel.titulo}
        </h3>
        <p className="font-sans text-lg text-spica-text-secondary leading-relaxed mb-8">
          {nivel.descripcion}
        </p>

        <h4 className="font-sans text-xs uppercase tracking-widest text-spica-text-muted mb-5">
          Temario
        </h4>
        <ul className="space-y-3">
          {nivel.temas.map((tema, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="mt-2 w-1.5 h-1.5 rounded-full bg-spica-accent-warm flex-shrink-0" aria-hidden="true" />
              <span className="font-sans text-base text-spica-text-secondary leading-relaxed">{tema}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="space-y-6">
        <div className="p-6 rounded-2xl bg-spica-bg-section border border-spica-border">
          <p className="font-sans text-[10px] uppercase tracking-widest text-spica-text-muted mb-2">Duración</p>
          <p className="font-serif text-2xl text-spica-text-primary">{nivel.duracion}</p>
        </div>
        <div className="p-6 rounded-2xl bg-spica-bg-section border border-spica-border">
          <p className="font-sans text-[10px] uppercase tracking-widest text-spica-text-muted mb-2">Clases</p>
          <p className="font-serif text-2xl text-spica-text-primary">{nivel.clases}</p>
        </div>
      </div>
    </div>
  );
}

/* ─── Acordeón para cursos lineales ────────────────────────────────── */

function ModulosAcordeon({ curso }: { curso: CursoLineal }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="divide-y divide-spica-border border border-spica-border rounded-2xl overflow-hidden">
      {curso.modulos.map((modulo, i) => {
        const isOpen = openIdx === i;
        return (
          <div key={i}>
            <button
              onClick={() => setOpenIdx(isOpen ? null : i)}
              className="w-full flex items-center justify-between gap-4 px-7 py-6 text-left bg-spica-bg-base hover:bg-spica-bg-section transition-colors duration-150"
              aria-expanded={isOpen}
            >
              <span className="flex items-center gap-4">
                <span className="font-sans text-[11px] font-semibold text-spica-accent-warm">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-serif text-lg text-spica-text-primary">{modulo.titulo}</span>
              </span>
              <motion.span
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="flex-shrink-0"
              >
                <ChevronDown className="w-5 h-5 text-spica-text-muted" aria-hidden="true" />
              </motion.span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.32, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className="overflow-hidden"
                >
                  <ul className="px-7 pb-6 pt-2 space-y-2.5">
                    {modulo.temas.map((tema, j) => (
                      <li key={j} className="flex items-start gap-3">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-spica-accent-warm flex-shrink-0" aria-hidden="true" />
                        <span className="font-sans text-sm text-spica-text-secondary leading-relaxed">{tema}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════ */
/* CÓMO ES ESTUDIAR CON SILVANA                                            */
/* ═══════════════════════════════════════════════════════════════════════ */

function ComoEsEstudiarSection({ curso }: { curso: Curso }) {
  return (
    <section className="bg-spica-bg-section py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div {...fadeUp(0)} className="mb-3">
          <SectionLabel>Cómo es estudiar con Silvana</SectionLabel>
        </motion.div>
        <motion.h2 {...fadeUp(0.1)}
          className="font-serif text-[clamp(2rem,4vw,3rem)] text-spica-text-primary leading-tight tracking-tight mb-14 max-w-xl"
        >
          Lo que hace diferente esta formación.
        </motion.h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {curso.comoEsEstudiar.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px 0px" }}
              transition={{ duration: 0.55, delay: i * 0.09, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="p-7 rounded-2xl bg-spica-bg-base border border-spica-border"
            >
              <span
                aria-hidden="true"
                className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-spica-accent-warm/15 mb-5"
              >
                <span className="text-spica-accent-warm text-sm">✦</span>
              </span>
              <p className="font-sans text-base text-spica-text-secondary leading-relaxed">{item}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════ */
/* DATOS CONCRETOS                                                         */
/* ═══════════════════════════════════════════════════════════════════════ */

function DatosSection({ curso }: { curso: Curso }) {
  return (
    <section className="py-24 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div {...fadeUp(0)} className="mb-3">
          <SectionLabel>Información práctica</SectionLabel>
        </motion.div>
        <motion.h2 {...fadeUp(0.1)}
          className="font-serif text-[clamp(2rem,4vw,3rem)] text-spica-text-primary mb-14"
        >
          Todo lo que necesitás saber.
        </motion.h2>

        <div className="grid grid-cols-2 gap-3 lg:gap-0 lg:grid-cols-4 lg:border lg:border-spica-border lg:rounded-2xl lg:overflow-hidden lg:divide-x lg:divide-spica-border">
          {curso.datos.map((dato, i) => (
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
/* CTA                                                                     */
/* ═══════════════════════════════════════════════════════════════════════ */

function CtaSection({ curso }: { curso: Curso }) {
  return (
    <section className="bg-spica-bg-dark py-28 lg:py-36 relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.03] pointer-events-none flex items-center justify-center"
      >
        <span className="font-serif text-[22rem] leading-none text-white">✦</span>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
        <motion.p {...fadeUp(0)} className="font-sans text-[11px] uppercase tracking-widest text-white/30 mb-7">
          ¿Te interesa esta formación?
        </motion.p>
        <motion.h2 {...fadeUp(0.12)}
          className="font-serif text-[clamp(2.2rem,5.5vw,4.5rem)] text-white leading-[1.08] tracking-tight mb-7"
        >
          {curso.nombre}
        </motion.h2>
        <motion.p {...fadeUp(0.22)} className="font-sans text-lg text-white/50 mb-14 max-w-md mx-auto leading-relaxed">
          Escribime para consultar fechas, aranceles y toda la información que necesitás.
        </motion.p>

        <motion.div {...fadeUp(0.32)} className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={getWaUrl(curso.nombre)}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-2.5 bg-spica-red hover:bg-spica-red-hover text-white font-sans font-medium px-9 py-4 rounded-xl transition-colors duration-200"
          >
            Consultar sobre la formación
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" aria-hidden="true" />
          </a>
          <Link
            href="/contacto"
            className="group inline-flex items-center justify-center gap-2 border border-white/20 hover:border-white/45 text-white/65 hover:text-white font-sans font-medium px-9 py-4 rounded-xl transition-all duration-200"
          >
            Ir al formulario de contacto
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
