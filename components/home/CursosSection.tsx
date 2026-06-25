"use client";

import Link from "next/link";
import { useRef, useEffect, useState } from "react";
import { ArrowRight, MapPin, Video, Play, Globe } from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";

const WHATSAPP_URL = "https://wa.me/5493416870630?text=Hola%20Silvana%2C%20te%20escribo%20desde%20la%20web%20de%20Spica%20Terapias%20y%20quisiera%20recibir%20m%C3%A1s%20informaci%C3%B3n.";

interface Curso {
  id: string;
  badge: string;
  title: string;
  description: string;
  href: string;
  /** Solid background color for the card */
  bg: string;
  /** Lighter accent for the badge and subtle accents */
  accent: string;
  onlineOnly?: boolean;
}

const CURSOS: Curso[] = [
  {
    id: "astro-1",
    badge: "Astrología · Nivel 1",
    title: "Leer el mapa del cielo.",
    description:
      "Aprendés a interpretar una Carta Natal de forma descriptiva: signos, planetas y casas como el mapa del cielo en el momento exacto de tu nacimiento.",
    href: "/formaciones/astrologia",
    bg: "#2c1a0e",
    accent: "#c4956a",
  },
  {
    id: "astro-2",
    badge: "Astrología · Nivel 2",
    title: "La variable del tiempo.",
    description:
      "Profundizamos en la dimensión temporal del mapa astral. Técnicas para resignificar hechos vividos y encontrar el aprendizaje dispuesto en tu cielo natal.",
    href: "/formaciones/astrologia",
    bg: "#7a2e14",
    accent: "#e8a080",
  },
  {
    id: "astro-3",
    badge: "Astrología · Nivel 3",
    title: "Hacia la consulta.",
    description:
      "Preparación para acompañar a otros. Herramientas de investigación astrológica con perspectiva psicológica y terapéutica.",
    href: "/formaciones/astrologia",
    bg: "#1e2b1a",
    accent: "#8a9e8a",
  },
  {
    id: "biodeco",
    badge: "Formación",
    title: "Biodecodificación.",
    description:
      "Método de indagación que comprende que cada síntoma —físico, emocional o vincular— tiene un origen profundo. Explorás su sentido para transformarlo.",
    href: "/formaciones/biodecodificacion",
    bg: "#c0301e",
    accent: "#f0a090",
  },
  {
    id: "conste",
    badge: "Formación",
    title: "Constelaciones Familiares.",
    description:
      "Terapia sistémica que trabaja los síntomas como desórdenes en el campo familiar. Cuatro técnicas: grupal, individual, virtual y autoconstelación.",
    href: "/formaciones/constelaciones-familiares",
    bg: "#3d2010",
    accent: "#c4956a",
  },
  {
    id: "tarot",
    badge: "Formación · Online",
    title: "Tarot Terapéutico.",
    description:
      "El Tarot como lenguaje simbólico y herramienta de autoconocimiento. 4 módulos grabados, acceso de por vida. Una práctica profunda, ética y alejada de la adivinación.",
    href: "/formaciones/tarot-terapeutico",
    bg: "#1c1242",
    accent: "#9b85d4",
    onlineOnly: true,
  },
];

const N = CURSOS.length;
const STACK_FACTOR = 0.07;
const Z_DEPTH = 40;
const ROTATE_MAX = 14;

/* ─── Progress dots ──────────────────────────────────────────── */
function Dots({ index }: { index: number }) {
  return (
    <div className="flex items-center gap-1.5">
      {Array.from({ length: N }).map((_, i) => (
        <div
          key={i}
          className={`rounded-full transition-all ${
            i === index ? "w-5 h-1.5 bg-white" : "w-1.5 h-1.5 bg-white/30"
          }`}
        />
      ))}
    </div>
  );
}

/* ─── Main section ────────────────────────────────────────────── */
export default function CursosSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (!mounted) return;
    let rafId: number;

    const tick = () => {
      const container = scrollRef.current;
      if (!container) { rafId = requestAnimationFrame(tick); return; }

      const vh = window.innerHeight;
      const rect = container.getBoundingClientRect();
      const totalScroll = N * vh;
      const scrolled = -rect.top;
      const progress = Math.max(0, Math.min(1, scrolled / totalScroll));

      cardRefs.current.forEach((el, i) => {
        if (!el) return;
        const depth = i - progress * N;
        let ty = 0, rx = 0, tz = 0;

        if (depth >= 0) {
          ty = Math.min(depth, 4) * vh * STACK_FACTOR;
          tz = depth * -Z_DEPTH;
        } else if (depth > -1) {
          ty = depth * vh;
          rx = Math.min(-depth, 1) * ROTATE_MAX;
        } else {
          ty = -vh;
          rx = ROTATE_MAX;
        }
        el.style.transform = `translateY(${ty}px) rotateX(${rx}deg) translateZ(${tz}px)`;
      });

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [mounted]);

  return (
    <section id="cursos" className="bg-spica-bg-section">

      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-10 lg:pt-32 lg:pb-14">
        <SectionLabel>Formaciones</SectionLabel>
        <h2 className="font-serif text-4xl lg:text-5xl text-spica-text-primary leading-[1.2] tracking-tight mt-3 mb-4">
          Formaciones para ir más profundo.
        </h2>
        <p className="font-sans text-lg text-spica-text-secondary leading-[1.55] max-w-2xl">
          Programas de aprendizaje vivencial en astrología, biodecodificación y
          constelaciones. Presencial, zoom sincrónico o asincrónico — todas las
          clases se graban.
        </p>
      </div>

      {/* Scroll-driven card deck */}
      <div ref={scrollRef} style={{ height: `${N * 100}vh` }}>
        <div
          className="sticky top-0 h-screen"
          style={{ perspective: "1200px", overflow: "hidden" }}
        >
          {CURSOS.map((card, i) => (
            <div
              key={card.id}
              ref={(el) => { cardRefs.current[i] = el; }}
              style={{
                position: "absolute",
                inset: 0,
                zIndex: N - i,
                willChange: "transform",
                transform: `translateY(${i * (typeof window !== "undefined" ? window.innerHeight : 800) * STACK_FACTOR}px) translateZ(${i * -Z_DEPTH}px)`,
              }}
            >
              {/*
                Desktop: more generous padding → card ~78vh tall × ~68vw wide
                Mobile: max-h cap → card is more like a widget, not full screen
              */}
              <div className="h-full flex flex-col px-5 sm:px-14 lg:px-24 pt-20 pb-10 sm:pb-20 lg:pb-24">
                <div
                  className="relative flex-1 max-h-[58vh] sm:max-h-none rounded-2xl lg:rounded-3xl overflow-hidden shadow-2xl"
                  style={{ backgroundColor: card.bg }}
                >
                  {/* Decorative large ordinal number (background) */}
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-8 -right-4 font-serif leading-none select-none pointer-events-none"
                    style={{
                      fontSize: "clamp(100px, 18vw, 220px)",
                      color: "rgba(255,255,255,0.05)",
                    }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  {/* Card content */}
                  <div className="absolute inset-0 p-6 sm:p-8 lg:p-12 flex flex-col justify-between">

                    {/* Top: badge + dots */}
                    <div className="flex items-start justify-between gap-4">
                      <span
                        className="font-sans text-xs uppercase tracking-widest rounded-full px-3.5 py-1.5"
                        style={{
                          background: "rgba(255,255,255,0.12)",
                          color: card.accent,
                        }}
                      >
                        {card.badge}
                      </span>
                      <Dots index={i} />
                    </div>

                    {/* Bottom: title + description + CTA */}
                    <div>
                      <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-white leading-[1.1] tracking-tight mb-3 max-w-2xl">
                        {card.title}
                      </h2>
                      <p className="font-sans text-sm sm:text-base text-white/70 leading-relaxed max-w-xl mb-6 sm:mb-8">
                        {card.description}
                      </p>
                      <div className="flex flex-wrap items-center gap-4 sm:gap-5">
                        {/* Modalities */}
                        <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-white/45 text-xs sm:text-sm">
                          {card.onlineOnly ? (
                            <>
                              <span className="flex items-center gap-1.5">
                                <Globe className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> 100% Online
                              </span>
                              <span className="flex items-center gap-1.5">
                                <Play className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> A tu ritmo
                              </span>
                            </>
                          ) : (
                            <>
                              <span className="flex items-center gap-1.5">
                                <MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> Presencial
                              </span>
                              <span className="flex items-center gap-1.5">
                                <Video className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> Zoom
                              </span>
                              <span className="flex items-center gap-1.5">
                                <Play className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> Asincrónico
                              </span>
                            </>
                          )}
                        </div>
                        {/* CTA */}
                        <Link
                          href={card.href}
                          className="inline-flex items-center gap-2 font-sans text-sm font-medium bg-white/15 hover:bg-white text-white hover:text-spica-text-primary rounded-xl px-4 py-2 sm:px-5 sm:py-2.5 transition-all duration-200"
                        >
                          Ir al curso
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer info bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="inline-flex flex-wrap items-center gap-x-4 gap-y-2 font-sans text-xs text-spica-text-muted bg-spica-bg-card border border-spica-border rounded-xl px-5 py-3">
          <span className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
            Presencial en Callao 1342, Rosario — A/C, café y mate
          </span>
          <span className="hidden sm:block text-spica-border" aria-hidden="true">·</span>
          <span className="flex items-center gap-1.5">
            <Video className="w-3.5 h-3.5 flex-shrink-0" />
            Zoom sincrónico disponible
          </span>
          <span className="hidden sm:block text-spica-border" aria-hidden="true">·</span>
          <span className="flex items-center gap-1.5">
            <Play className="w-3.5 h-3.5 flex-shrink-0" />
            Clases grabadas para repasar
          </span>
        </div>
      </div>
    </section>
  );
}
