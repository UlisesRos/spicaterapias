"use client";

/**
 * TarotLandingPage — landing pública de venta del curso "Tarot Terapéutico".
 *
 * Estética: Editorial Luxury de Spica (Cormorant Garamond + Questrial, cremas
 * cálidas, rojo de marca #e3392a). Hero con imagen del curso.
 * Motion: fadeUp con whileInView (once), curvas custom — consistente con
 * FormacionLayout. Respeta prefers-reduced-motion vía globals.css.
 */

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  Moon,
  ShieldCheck,
  ChevronDown,
  LogIn,
  Clock,
  Infinity as InfinityIcon,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { getWaUrl } from "@/lib/whatsapp";

/* ─── Constantes ──────────────────────────────────────────────── */

const WHATSAPP_NUMBER = "5493416870630";
// Botón "Pedir más información" — consulta general
const WA_INFO = getWaUrl("la Formación en Tarot Terapéutico");
// Botón "Quiero inscribirme" — inicia el contacto; los datos de pago se pasan en privado por WhatsApp
const WA_INSCRIPCION = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hola Silvana! Quiero inscribirme a la Formación en Tarot Terapéutico. ¿Me pasás los datos para reservar mi lugar?"
)}`;

const CLASE_GRATUITA_EMBED = "https://www.youtube.com/embed/AXBzDKcgEnc?rel=0&modestbranding=1";

const MODULOS = [
  { n: 1, titulo: "Introducción" },
  { n: 2, titulo: "El Loco, Ases y 8" },
  { n: 3, titulo: "El Mago, 2 y Sotas" },
  { n: 4, titulo: "La Papisa, la Emperatriz y las Reinas" },
  { n: 5, titulo: "El Emperador, el Papa y los Reyes" },
  { n: 6, titulo: "Los enamorados, El carro, La Justicia y los Caballeros" },
  { n: 7, titulo: "El 3, 4, la Torre y el 5" },
  { n: 8, titulo: "El Colgado, el Ermitaño y el 6" },
  { n: 9, titulo: "Arcano 13, el Diablo, el 7 y la Rueda de la Fortuna" },
  { n: 10, titulo: "La Fuerza, la Templanza y la Luna" },
  { n: 11, titulo: "La Estrella y el Juicio" },
  { n: 12, titulo: "El Sol, El Mundo, el 9 y el 10" },
  { n: 13, titulo: "Tiradas" },
];

const DIFERENCIADORES = [
  "Clases grabadas — estudiás a tu propio ritmo, cuando y donde quieras",
  "Acceso de por vida al contenido, sin fechas límite ni presión de tiempo",
  "Material teórico y ejercicios para profundizar cada clase",
  "Formación 100% online — sin necesidad de coordinar horarios",
  "Acompañamiento de Silvana para consultas durante el proceso",
  "Un enfoque ético y simbólico, alejado de la adivinación",
];

const FAQS = [
  {
    q: "¿Necesito conocimientos previos de Tarot?",
    a: "No. La formación empieza desde los cimientos y avanza de forma progresiva. Está pensada tanto para quien nunca tocó una carta como para quien ya tiene recorrido y busca una mirada terapéutica.",
  },
  {
    q: "¿Las clases son en vivo o grabadas?",
    a: "Son clases grabadas en video, de alta calidad, que podés ver a tu ritmo, las veces que quieras y desde cualquier dispositivo. No hay horarios ni fechas límite.",
  },
  {
    q: "¿Por cuánto tiempo tengo acceso?",
    a: "El acceso es de por vida. Una vez habilitada tu cuenta, el aula queda disponible para que vuelvas a repasar cada clase cuando lo necesites.",
  },
  {
    q: "¿Esto me sirve para leerle el Tarot a otras personas?",
    a: "Sí. Además del autoconocimiento, la formación te da herramientas para acompañar a otros desde un lugar ético, contenedor y alejado de la adivinación.",
  },
  {
    q: "¿Cómo accedo después de pagar?",
    a: "Tras confirmar tu pago por WhatsApp, Silvana te habilita el acceso y te envía un enlace personal para crear tu contraseña. Desde ahí entrás al aula cuando quieras, con todas las clases grabadas y su material.",
  },
];

/* ─── Motion helper (mismo lenguaje que FormacionLayout) ──────── */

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

/* ═══════════════════════════════════════════════════════════════ */

export default function TarotLandingPage() {
  return (
    <article className="overflow-x-hidden">
      <HeroSection />
      <PromesaSection />
      <ClaseGratuitaSection />
      <QueAprenderasSection />
      <DiferenciaSection />
      <FaqSection />
      <InscripcionSection />
    </article>
  );
}

/* ─── Hero (con imagen) ────────────────────────────────────────── */

function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

  return (
    <section ref={ref} className="relative flex items-end min-h-[86vh] overflow-hidden pt-20">
      {/* Imagen de fondo con parallax */}
      <motion.div style={{ y: imageY }} className="absolute inset-0 scale-[1.18]" aria-hidden="true">
        <Image
          src="/images/galeria/curso-tarot-1.png"
          alt="Formación en Tarot Terapéutico — Spica Terapias"
          fill
          priority
          quality={90}
          className="object-cover object-center"
          sizes="100vw"
        />
      </motion.div>

      {/* Overlay cálido para legibilidad */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(42,33,26,0.12) 0%, rgba(42,33,26,0.38) 38%, rgba(42,33,26,0.84) 72%, rgba(42,33,26,0.97) 100%)",
        }}
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pb-16 sm:pb-20 lg:pb-28">
        <motion.p
          {...fadeUp(0.2)}
          className="font-sans text-xs uppercase tracking-[0.2em] text-white/60 mb-6 flex items-center gap-2"
        >
          <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
          Formación 100% Online · Acceso de por vida
        </motion.p>

        <motion.h1
          {...fadeUp(0.35)}
          className="font-serif text-[clamp(2.4rem,6.5vw,5rem)] leading-[1.05] tracking-tight text-white mb-7 max-w-4xl"
        >
          Tarot Terapéutico
        </motion.h1>

        <motion.p
          {...fadeUp(0.55)}
          className="font-sans text-lg sm:text-xl text-white/70 leading-relaxed max-w-xl mb-10"
        >
          El Tarot como lenguaje simbólico y herramienta de autoconocimiento.
          Trece clases en video, a tu ritmo. Una práctica profunda, ética y
          alejada de la adivinación.
        </motion.p>

        <motion.div {...fadeUp(0.72)} className="flex flex-wrap items-center gap-4">
          <a
            href="#inscripcion"
            className="group inline-flex items-center gap-2 bg-spica-red hover:bg-spica-red-hover text-white font-sans font-medium text-sm px-7 py-3.5 rounded-xl transition-colors duration-200 active:scale-[0.98]"
          >
            Inscribirme
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" aria-hidden="true" />
          </a>
          <a
            href={WA_INFO}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 border border-white/30 hover:border-white/60 hover:bg-white/5 text-white font-sans font-medium text-sm px-7 py-3.5 rounded-xl transition-all duration-200 active:scale-[0.98]"
          >
            <FaWhatsapp className="w-4 h-4" aria-hidden="true" />
            Pedir más información
          </a>
          <Link
            href="/aula/ingresar"
            className="group inline-flex items-center gap-2 font-sans font-medium text-sm text-white/70 hover:text-white transition-colors duration-200"
          >
            <LogIn className="w-4 h-4" aria-hidden="true" />
            Ya tengo acceso
          </Link>
        </motion.div>

        <motion.div
          {...fadeUp(0.9)}
          className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-10 font-sans text-[13px] text-white/45"
        >
          <span className="flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" /> 13 clases en video
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" aria-hidden="true" /> A tu ritmo
          </span>
          <span className="flex items-center gap-1.5">
            <InfinityIcon className="w-3.5 h-3.5" aria-hidden="true" /> Para siempre
          </span>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Promesa / enfoque ────────────────────────────────────────── */

function PromesaSection() {
  const pilares = [
    {
      icon: Moon,
      titulo: "Simbólico, no adivinatorio",
      texto:
        "Cada carta es un espejo. Aprendés a leer el Tarot como un lenguaje de arquetipos que ilumina lo que ya vive en vos.",
    },
    {
      icon: ShieldCheck,
      titulo: "Ética y contención",
      texto:
        "Una mirada terapéutica que cuida al otro: límites claros, respeto y responsabilidad en cada lectura.",
    },
    {
      icon: Sparkles,
      titulo: "Práctica y profunda",
      texto:
        "De los Arcanos Mayores a las tiradas con intención. Teoría clara y ejercicios para integrar lo aprendido.",
    },
  ];

  return (
    <section className="bg-spica-bg-base py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <motion.p
          {...fadeUp(0)}
          className="font-sans text-xs uppercase tracking-widest text-spica-text-muted mb-3"
        >
          El enfoque
        </motion.p>
        <motion.h2
          {...fadeUp(0.1)}
          className="font-serif text-[clamp(2rem,4vw,3.25rem)] text-spica-text-primary leading-tight tracking-tight mb-14 max-w-2xl"
        >
          El Tarot como camino de autoconocimiento.
        </motion.h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {pilares.map((p, i) => (
            <motion.div
              key={p.titulo}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px 0px" }}
              transition={{ duration: 0.55, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="p-8 rounded-2xl bg-spica-bg-card border border-spica-border shadow-[0_1px_2px_rgba(52,28,9,0.04)]"
            >
              <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-spica-red/[0.08] mb-6">
                <p.icon className="w-5 h-5 text-spica-red" aria-hidden="true" />
              </span>
              <h3 className="font-serif text-xl text-spica-text-primary mb-2.5">{p.titulo}</h3>
              <p className="font-sans text-[15px] text-spica-text-secondary leading-relaxed">
                {p.texto}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Clase gratuita ───────────────────────────────────────────── */

function ClaseGratuitaSection() {
  return (
    <section className="bg-spica-bg-section py-24 lg:py-32">
      <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-12">
        <motion.p
          {...fadeUp(0)}
          className="font-sans text-xs uppercase tracking-widest text-spica-text-muted mb-3"
        >
          Clase gratuita
        </motion.p>
        <motion.h2
          {...fadeUp(0.1)}
          className="font-serif text-[clamp(2rem,4vw,3rem)] text-spica-text-primary leading-tight tracking-tight mb-4"
        >
          Probá una clase antes de inscribirte.
        </motion.h2>
        <motion.p
          {...fadeUp(0.18)}
          className="font-sans text-lg text-spica-text-secondary leading-relaxed mb-12 max-w-xl"
        >
          Mirá esta clase introductoria gratuita para conocer la propuesta, el
          estilo y el enfoque de la formación.
        </motion.p>
        <motion.div
          {...fadeUp(0.28)}
          className="relative w-full overflow-hidden rounded-2xl shadow-2xl"
          style={{ aspectRatio: "16 / 9" }}
        >
          <iframe
            src={CLASE_GRATUITA_EMBED}
            title="Clase gratuita — Tarot Terapéutico"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 w-full h-full border-0"
          />
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Qué vas a aprender (13 módulos) ──────────────────────────── */

function QueAprenderasSection() {
  return (
    <section className="bg-spica-bg-base py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <motion.p
          {...fadeUp(0)}
          className="font-sans text-xs uppercase tracking-widest text-spica-text-muted mb-3"
        >
          El programa · 13 clases
        </motion.p>
        <motion.h2
          {...fadeUp(0.1)}
          className="font-serif text-[clamp(2rem,4vw,3.25rem)] text-spica-text-primary leading-tight tracking-tight mb-14 max-w-2xl"
        >
          ¿Qué vas a aprender?
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-3">
          {MODULOS.map((m, i) => (
            <motion.div
              key={m.n}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px 0px" }}
              transition={{ duration: 0.45, delay: (i % 2) * 0.05, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="group flex items-center gap-4 p-5 rounded-xl bg-spica-bg-card border border-spica-border transition-colors duration-200 hover:border-spica-red/40"
            >
              <span className="font-serif text-xl text-spica-red leading-none w-7 flex-shrink-0 tabular-nums">
                {String(m.n).padStart(2, "0")}
              </span>
              <h3 className="font-serif text-lg text-spica-text-primary leading-snug">
                {m.titulo}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Lo que hace diferente esta formación ─────────────────────── */

function DiferenciaSection() {
  return (
    <section className="bg-spica-bg-section py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <motion.p
          {...fadeUp(0)}
          className="font-sans text-xs uppercase tracking-widest text-spica-text-muted mb-3"
        >
          Cómo es estudiar con Silvana
        </motion.p>
        <motion.h2
          {...fadeUp(0.1)}
          className="font-serif text-[clamp(2rem,4vw,3rem)] text-spica-text-primary leading-tight tracking-tight mb-14 max-w-xl"
        >
          Lo que hace diferente esta formación.
        </motion.h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {DIFERENCIADORES.map((item, i) => (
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
                className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-spica-red/[0.08] mb-5"
              >
                <span className="text-spica-red text-sm">✦</span>
              </span>
              <p className="font-sans text-base text-spica-text-secondary leading-relaxed">{item}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── FAQ (acordeón) ───────────────────────────────────────────── */

function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="bg-spica-bg-base py-24 lg:py-32">
      <div className="max-w-3xl mx-auto px-6 sm:px-8 lg:px-12">
        <motion.p
          {...fadeUp(0)}
          className="font-sans text-xs uppercase tracking-widest text-spica-text-muted mb-3"
        >
          Preguntas frecuentes
        </motion.p>
        <motion.h2
          {...fadeUp(0.1)}
          className="font-serif text-[clamp(2rem,4vw,3rem)] text-spica-text-primary leading-tight tracking-tight mb-12"
        >
          Antes de empezar.
        </motion.h2>

        <motion.div
          {...fadeUp(0.18)}
          className="divide-y divide-spica-border border border-spica-border rounded-2xl overflow-hidden bg-spica-bg-card"
        >
          {FAQS.map((faq, i) => {
            const isOpen = openIdx === i;
            return (
              <div key={i}>
                <button
                  onClick={() => setOpenIdx(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-4 px-6 sm:px-7 py-5 text-left hover:bg-spica-bg-section/60 transition-colors duration-150"
                  aria-expanded={isOpen}
                >
                  <span className="font-serif text-lg text-spica-text-primary leading-snug">
                    {faq.q}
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
                      transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 sm:px-7 pb-6 pt-1 font-sans text-[15px] text-spica-text-secondary leading-relaxed">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Inscripción / pago ───────────────────────────────────────── */

function InscripcionSection() {
  const pasos = [
    {
      n: 1,
      titulo: "Escribinos",
      texto: "Ponete en contacto por WhatsApp y contanos que querés sumarte a la formación.",
    },
    {
      n: 2,
      titulo: "Coordinamos la inscripción",
      texto: "Te pasamos los datos para la transferencia y coordinamos el pago de forma personal.",
    },
    {
      n: 3,
      titulo: "Recibí tu acceso",
      texto: "Confirmado el pago, te enviamos un enlace personal para crear tu contraseña y entrar al aula.",
    },
  ];

  return (
    <section
      id="inscripcion"
      className="relative bg-spica-bg-dark py-28 lg:py-36 overflow-hidden scroll-mt-24"
    >
      <span
        aria-hidden="true"
        className="absolute -bottom-20 -left-8 font-serif leading-none select-none text-[clamp(140px,22vw,340px)] text-white/[0.03]"
      >
        ✦
      </span>

      <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-8 lg:px-12">
        <motion.p
          {...fadeUp(0)}
          className="font-sans text-xs uppercase tracking-[0.2em] text-spica-accent-warm mb-5 text-center"
        >
          Inscripción
        </motion.p>
        <motion.h2
          {...fadeUp(0.1)}
          className="font-serif text-[clamp(2.2rem,5vw,3.75rem)] text-white leading-[1.08] tracking-tight mb-5 text-center"
        >
          Empezá tu camino en el Tarot.
        </motion.h2>
        <motion.p
          {...fadeUp(0.2)}
          className="font-sans text-lg text-white/55 mb-14 max-w-lg mx-auto leading-relaxed text-center"
        >
          La inscripción es simple y personal. Escribinos y coordinamos todo con vos, paso a paso.
        </motion.p>

        {/* Pasos */}
        <div className="grid sm:grid-cols-3 gap-5 mb-12">
          {pasos.map((p, i) => (
            <motion.div
              key={p.n}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px 0px" }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="rounded-2xl border border-white/10 bg-white/[0.04] p-6"
            >
              <span className="font-serif text-3xl text-spica-red leading-none">
                {String(p.n).padStart(2, "0")}
              </span>
              <h3 className="font-serif text-lg text-white mt-3 mb-1.5">{p.titulo}</h3>
              <p className="font-sans text-sm text-white/50 leading-relaxed">{p.texto}</p>
            </motion.div>
          ))}
        </div>

        {/* CTA de contacto — double bezel */}
        <motion.div
          {...fadeUp(0.15)}
          className="rounded-[1.75rem] bg-white/[0.06] ring-1 ring-white/10 p-2"
        >
          <div className="rounded-[1.4rem] bg-spica-bg-base p-8 sm:p-10 text-center shadow-[inset_0_1px_1px_rgba(255,255,255,0.4)]">
            <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-spica-red/[0.08] mb-6">
              <FaWhatsapp className="w-6 h-6 text-spica-red" aria-hidden="true" />
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl text-spica-text-primary mb-3">
              Reservá tu lugar
            </h3>
            <p className="font-sans text-base text-spica-text-secondary mb-8 max-w-md mx-auto leading-relaxed">
              Escribinos por WhatsApp y coordinamos tu inscripción. Te pasamos los datos para la
              transferencia y te acompañamos en cada paso.
            </p>
            <a
              href={WA_INSCRIPCION}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2.5 bg-spica-red hover:bg-spica-red-hover text-white font-sans font-medium text-base px-8 py-4 rounded-xl transition-colors duration-200 active:scale-[0.99]"
            >
              <FaWhatsapp className="w-5 h-5" aria-hidden="true" />
              Quiero inscribirme
            </a>
            <div className="mt-5">
              <a
                href={WA_INFO}
                target="_blank"
                rel="noopener noreferrer"
                className="font-sans text-sm text-spica-text-muted hover:text-spica-text-primary underline decoration-spica-border underline-offset-4 hover:decoration-spica-red transition-colors"
              >
                o pedir más información primero
              </a>
            </div>
          </div>
        </motion.div>

        {/* Ya tengo acceso */}
        <motion.div {...fadeUp(0.2)} className="text-center mt-12">
          <Link
            href="/aula/ingresar"
            className="group inline-flex items-center gap-2 font-sans text-sm text-white/60 hover:text-white transition-colors duration-200"
          >
            <LogIn className="w-4 h-4" aria-hidden="true" />
            ¿Ya estás inscripto? Iniciá sesión en el aula
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" aria-hidden="true" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
