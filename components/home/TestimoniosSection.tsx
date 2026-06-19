"use client";

import type { CSSProperties } from "react";
import { motion } from "framer-motion";
import { staggerContainer, fadeInUp } from "@/lib/animations";
import SectionLabel from "@/components/ui/SectionLabel";
import { useInView } from "@/lib/useInView";

/* ── Google icon ── */
function GoogleIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-label="Google">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
    </svg>
  );
}

function Stars({ count = 5, size = "md" }: { count?: number; size?: "sm" | "md" }) {
  const sz = size === "sm" ? "w-3.5 h-3.5" : "w-4 h-4";
  return (
    <div className="flex gap-0.5" aria-label={`${count} estrellas`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} className={`${sz} ${i < count ? "text-yellow-400" : "text-gray-200"}`} fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function Avatar({ initials, size = "md" }: { initials: string; size?: "sm" | "md" | "lg" }) {
  const sz = { sm: "w-8 h-8 text-xs", md: "w-10 h-10 text-sm", lg: "w-14 h-14 text-base" }[size];
  return (
    <div
      className={`${sz} rounded-full flex items-center justify-center font-sans font-bold text-white flex-shrink-0`}
      style={{ background: "linear-gradient(135deg, #c4956a, #8a5a3a)" }}
      aria-hidden="true"
    >
      {initials}
    </div>
  );
}

/* ── Estilos de reveal compartidos ── */
function revealStyle(inView: boolean, delay: number): CSSProperties {
  return {
    opacity: inView ? 1 : 0,
    transform: inView ? "none" : "translateY(24px)",
    transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
  };
}

/* ══════════════════════════════════════════════════
   TIPOS DE CARDS — sin Framer Motion
   ══════════════════════════════════════════════════ */

function BigQuoteCard({ name, initials, text, date, inView, delay }: { name: string; initials: string; text: string; date: string; inView: boolean; delay: number }) {
  return (
    <div style={revealStyle(inView, delay)}>
      <div className="bg-spica-bg-card border border-spica-border rounded-2xl p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-[transform,box-shadow] duration-300 relative overflow-hidden">
        <span className="absolute top-3 left-5 font-serif text-7xl leading-none text-spica-accent-warm/20 select-none" aria-hidden="true">&ldquo;</span>
        <span className="absolute bottom-10 right-5 font-serif text-7xl leading-none text-spica-accent-warm/20 select-none" aria-hidden="true">&rdquo;</span>
        <div className="relative z-10 pt-6">
          <blockquote className="font-sans text-sm text-spica-text-secondary leading-[1.6] mb-6">{text}</blockquote>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Avatar initials={initials} size="sm" />
              <div>
                <p className="font-sans text-xs font-semibold text-spica-text-primary">{name}</p>
                <p className="font-sans text-[10px] text-spica-text-muted">{date}</p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 px-2 py-1 rounded-lg" style={{ background: "#f8f9fa" }}>
              <GoogleIcon />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function HighlightCard({ name, initials, highlight, text, date, inView, delay }: { name: string; initials: string; highlight: string; text: string; date: string; inView: boolean; delay: number }) {
  return (
    <div style={revealStyle(inView, delay)}>
      <div className="bg-spica-bg-card border border-spica-border rounded-2xl p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-[transform,box-shadow] duration-300">
        <Stars count={5} />
        <h3 className="font-serif text-2xl text-spica-text-primary leading-tight mt-3 mb-3">{highlight}</h3>
        <blockquote className="font-sans text-sm text-spica-text-secondary leading-[1.6] mb-5">{text}</blockquote>
        <div className="flex items-center justify-between border-t border-spica-border pt-4">
          <div className="flex items-center gap-2.5">
            <Avatar initials={initials} size="sm" />
            <p className="font-sans text-xs font-semibold text-spica-text-primary">{name}</p>
          </div>
          <p className="font-sans text-[10px] uppercase tracking-wide text-spica-text-muted">Reseña de Google</p>
        </div>
      </div>
    </div>
  );
}

function FeaturedCard({ name, initials, text, date, inView, delay }: { name: string; initials: string; text: string; date: string; inView: boolean; delay: number }) {
  return (
    <div style={{ ...revealStyle(inView, delay), height: "100%" }}>
      <div className="rounded-2xl overflow-hidden shadow-md h-full flex flex-col" style={{ background: "#f0e8d8" }}>
        <div
          className="flex-1 flex items-center justify-center relative overflow-hidden"
          style={{ minHeight: "200px", background: "linear-gradient(145deg, #c4956a 0%, #9a7050 45%, #6a4a30 100%)" }}
          aria-hidden="true"
        >
          <div className="text-center">
            <div
              className="w-20 h-20 rounded-full mx-auto mb-3 flex items-center justify-center text-xl font-bold text-white"
              style={{ background: "rgba(255,255,255,0.15)" }}
            >
              {initials}
            </div>
          </div>
          <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl" style={{ background: "rgba(255,255,255,0.92)" }}>
            <GoogleIcon size={14} />
            <span className="font-sans text-[10px] font-semibold text-gray-700">Google</span>
          </div>
        </div>
        <div className="p-5 flex flex-col gap-3">
          <Stars count={5} />
          <blockquote className="font-sans text-sm text-spica-text-secondary leading-[1.6] italic flex-1">&ldquo;{text}&rdquo;</blockquote>
          <div className="border-t border-spica-accent-warm/20 pt-3">
            <p className="font-serif text-base text-spica-text-primary">{name}</p>
            <p className="font-sans text-[11px] text-spica-text-muted">{date}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function GoodJobCard({ name, initials, highlight, text, date, inView, delay }: { name: string; initials: string; highlight: string; text: string; date: string; inView: boolean; delay: number }) {
  return (
    <div style={revealStyle(inView, delay)}>
      <div className="bg-spica-bg-card border border-spica-border rounded-2xl p-5 shadow-sm hover:shadow-md hover:-translate-y-1 transition-[transform,box-shadow] duration-300">
        <div className="flex items-start justify-between mb-2">
          <div>
            <p className="font-sans text-xs font-bold text-spica-text-primary uppercase tracking-wide">{highlight}</p>
            <Stars count={5} size="sm" />
          </div>
          <Avatar initials={initials} size="sm" />
        </div>
        <blockquote className="font-sans text-sm text-spica-text-secondary leading-[1.55] mt-3 mb-3">{text}</blockquote>
        <div className="flex items-center justify-between">
          <p className="font-sans text-xs font-semibold text-spica-text-primary">{name}</p>
          <div className="flex items-center gap-1 px-2 py-1 rounded-lg" style={{ background: "#f8f9fa" }}>
            <GoogleIcon size={14} />
          </div>
        </div>
      </div>
    </div>
  );
}

function ClassicCard({ name, initials, text, date, inView, delay }: { name: string; initials: string; text: string; date: string; inView: boolean; delay: number }) {
  return (
    <div style={revealStyle(inView, delay)}>
      <div className="bg-spica-bg-card border border-spica-border rounded-2xl p-5 shadow-sm hover:shadow-md hover:-translate-y-1 transition-[transform,box-shadow] duration-300">
        <div className="flex items-start gap-3 mb-3">
          <Avatar initials={initials} size="sm" />
          <div>
            <p className="font-sans text-xs font-semibold text-spica-text-primary">{name}</p>
            <p className="font-sans text-[10px] text-spica-text-muted">{date}</p>
          </div>
          <div className="ml-auto flex items-center gap-1 px-1.5 py-1 rounded-lg" style={{ background: "#f8f9fa" }}>
            <GoogleIcon size={14} />
          </div>
        </div>
        <Stars count={5} size="sm" />
        <blockquote className="font-sans text-sm text-spica-text-secondary leading-[1.55] mt-3">&ldquo;{text}&rdquo;</blockquote>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════
   DATOS
   ══════════════════════════════════════════════════ */
const LEFT_TOP = { name: "María G.", initials: "MG", date: "hace 2 semanas", text: "La experiencia con Silvana fue transformadora. Las constelaciones me ayudaron a ver mi situación desde una perspectiva completamente distinta. Muy profesional y contenedora." };
const LEFT_BTM = { name: "Romina P.", initials: "RP", date: "hace 1 mes", highlight: "¡Me sorprendió muchísimo!", text: "La sesión de tarot fue clarísima y muy sanadora. Silvana tiene una forma de acompañar que te hace sentir comprendida desde el primer momento." };
const CENTER  = { name: "Carla B.", initials: "CB", date: "hace 1 mes", text: "Hice la lectura de carta natal y fue increíble. Me conocí a un nivel profundo que jamás había podido ver. Recomiendo a Silvana 100%." };
const RIGHT_T  = { name: "Laura M.", initials: "LM", date: "hace 3 semanas", highlight: "¡Excelente!", text: "El tratamiento de biodecodificación me cambió la vida. Encontré el origen de lo que me afectaba hace años." };
const RIGHT_M  = { name: "Andrea S.", initials: "AS", date: "hace 2 meses", text: "Hice las Barras de Access y fue una sesión de paz y relajación profunda. Lo recomiendo a cualquiera que necesite soltar tensiones." };
const RIGHT_B  = { name: "Patricia L.", initials: "PL", date: "hace 3 meses", text: "Silvana es una profesional increíble. Su enfoque desde el holismo es exactamente lo que necesitaba. La gente que llega, no se va." };

/* ══════════════════════════════════════════════════
   SECCIÓN PRINCIPAL
   ══════════════════════════════════════════════════ */
export default function TestimoniosSection() {
  const [cardsRef, cardsVisible] = useInView("-40px 0px");

  return (
    <section className="bg-spica-bg-section py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header — Framer Motion solo para 3 elementos */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="mb-14 max-w-2xl"
        >
          <motion.div variants={fadeInUp} className="mb-3">
            <SectionLabel>Testimonios</SectionLabel>
          </motion.div>
          <motion.h2 variants={fadeInUp} className="font-serif text-4xl lg:text-5xl text-spica-text-primary leading-[1.2] tracking-tight mb-4">
            La voz de nuestra comunidad.
          </motion.h2>
          <motion.p variants={fadeInUp} className="font-sans text-lg text-spica-text-secondary leading-[1.55]">
            El impacto de Spica a través de los ojos de nuestra comunidad.
          </motion.p>
        </motion.div>

        {/* Cards — UN solo IntersectionObserver para todas */}
        <div ref={cardsRef}>

          {/* Mobile: 1 col */}
          <div className="lg:hidden flex flex-col gap-5">
            <BigQuoteCard  {...LEFT_TOP} inView={cardsVisible} delay={0} />
            <FeaturedCard  {...CENTER}   inView={cardsVisible} delay={80} />
            <HighlightCard {...LEFT_BTM} inView={cardsVisible} delay={160} />
            <GoodJobCard   {...RIGHT_T}  inView={cardsVisible} delay={240} />
            <ClassicCard   {...RIGHT_M}  inView={cardsVisible} delay={320} />
            <ClassicCard   {...RIGHT_B}  inView={cardsVisible} delay={400} />
          </div>

          {/* Desktop: 3 columnas */}
          <div className="hidden lg:grid grid-cols-[1fr_1.15fr_1fr] gap-5 items-start">
            <div className="flex flex-col gap-5">
              <BigQuoteCard  {...LEFT_TOP} inView={cardsVisible} delay={0} />
              <HighlightCard {...LEFT_BTM} inView={cardsVisible} delay={100} />
            </div>
            <FeaturedCard {...CENTER} inView={cardsVisible} delay={50} />
            <div className="flex flex-col gap-4">
              <GoodJobCard {...RIGHT_T} inView={cardsVisible} delay={150} />
              <ClassicCard {...RIGHT_M} inView={cardsVisible} delay={250} />
              <ClassicCard {...RIGHT_B} inView={cardsVisible} delay={350} />
            </div>
          </div>
        </div>

        {/* Invitación a reseña */}
        <div
          className="mt-12 rounded-2xl border border-spica-border px-6 py-8 sm:px-10 flex flex-col sm:flex-row items-center justify-between gap-6"
          style={{ background: "linear-gradient(135deg, #fdfaf7 0%, #f5ede2 100%)" }}
        >
          <div className="text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-2 mb-2">
              <GoogleIcon size={18} />
              <Stars count={5} />
            </div>
            <p className="font-serif text-xl text-spica-text-primary leading-snug mb-1">¿Ya formaste parte de Spica?</p>
            <p className="font-sans text-sm text-spica-text-secondary leading-relaxed max-w-md">
              Tu experiencia puede inspirar a alguien que todavía está buscando dar el primer paso. Dejanos tu reseña en Google.
            </p>
          </div>
          <a
            href="https://g.page/r/CdFFv2WGjN5lEBM/review"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 inline-flex items-center gap-2.5 font-sans font-medium text-sm px-6 py-3 rounded-xl bg-white border border-spica-border text-spica-text-primary hover:border-spica-red hover:text-spica-red shadow-sm hover:shadow-md transition-all duration-200 whitespace-nowrap"
          >
            <GoogleIcon size={16} />
            Dejar mi reseña
          </a>
        </div>
      </div>
    </section>
  );
}
