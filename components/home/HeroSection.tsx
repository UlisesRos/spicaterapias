"use client";

/**
 * HeroSection — hero a pantalla completa, estilo Veinte.
 *
 * Estructura (3 capas):
 *  1. Imagen de fondo absoluta con object-cover (homesil.png).
 *  2. Gradiente oscuro sobre la imagen para legibilidad del texto inferior.
 *  3. Contenido z-10 anclado al fondo: label, MorphingText, descripción, CTAs.
 *
 * Animaciones:
 *  - MorphingText: crossfade con blur + SVG filter para el morphing orgánico.
 *  - Resto del contenido: fade-up escalonado con Framer Motion.
 *
 * Responsive: el layout funciona en mobile y desktop con las mismas
 * clases (flex items-end); solo cambian tamaños de fuente y padding.
 */

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import MorphingText from "@/components/ui/MorphingText";

const WHATSAPP_URL = "https://wa.me/5493416870630?text=Hola%20Silvana%2C%20te%20escribo%20desde%20la%20web%20de%20Spica%20Terapias%20y%20quisiera%20recibir%20m%C3%A1s%20informaci%C3%B3n.";

const MORPHING_TEXTS = [
  "Entendé lo que te pasa.",
  "Transformá lo que sentís.",
  "Conocete. Sanate.",
  "Volvé a vos.",
];

/** Variante reutilizable fade-up */
const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: {
    duration: 0.65,
    delay,
    ease: [0.22, 1, 0.36, 1] as const,
  },
});

export default function HeroSection() {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-end">

      {/* ── Capa 1: imagen de fondo — desktop (lg+) ── */}
      <Image
        src="/images/homesil1.png"
        alt="Spica Terapias — Silvana Fernández, terapeuta holística en Rosario"
        fill
        priority
        quality={95}
        className="hidden lg:block object-cover object-center"
        sizes="100vw"
      />

      {/* ── Capa 1: imagen de fondo — mobile (<lg) ── */}
      <Image
        src="/images/homesil2.png"
        alt="Spica Terapias — Silvana Fernández, terapeuta holística en Rosario"
        fill
        priority
        quality={95}
        className="block lg:hidden object-cover object-center"
        sizes="100vw"
      />

      {/* ── Capa 2: gradiente oscuro (de arriba a abajo) ── */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(42,33,26,0.15) 0%, rgba(42,33,26,0.25) 40%, rgba(42,33,26,0.82) 75%, rgba(42,33,26,0.96) 100%)",
        }}
      />

      {/* ── Capa 3: contenido al fondo ── */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pb-14 sm:pb-16 lg:pb-20">

        {/* Label superior */}
        <motion.p
          {...fadeUp(0.3)}
          className="font-sans text-xs uppercase tracking-widest text-white/55 mb-5"
        >
          Terapias Holísticas · Rosario, Argentina
        </motion.p>

        {/* Título con MorphingText */}
        <motion.h1
          {...fadeUp(0.5)}
          className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl leading-[1.1] tracking-tight text-white mb-6"
        >
          <MorphingText
            texts={MORPHING_TEXTS}
            morphDuration={1.3}
            holdDuration={2.8}
          />
        </motion.h1>

        {/* Descripción */}
        <motion.p
          {...fadeUp(0.75)}
          className="font-sans text-base sm:text-lg text-white/75 leading-relaxed max-w-md mb-9"
        >
          Un espacio donde podés mirar en profundidad tu historia, comprender
          tus emociones y volver a vos desde una mirada consciente e integral.
        </motion.p>

        {/* CTAs */}
        <motion.div
          {...fadeUp(0.95)}
          className="flex flex-wrap items-center gap-4"
        >
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-spica-red hover:bg-spica-red-hover text-white font-sans font-medium text-sm px-7 py-3.5 rounded-xl transition-colors duration-200 whitespace-nowrap"
          >
            Reservar sesión
          </a>
          <Link
            href="/formaciones"
            className="group inline-flex items-center gap-2 font-sans font-medium text-sm text-white/85 hover:text-white transition-colors duration-200"
          >
            Ver terapias
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        </motion.div>

        {/* Nota pequeña */}
        <motion.p
          {...fadeUp(1.1)}
          className="font-sans text-xs text-white/40 mt-6"
        >
          ✦ Sesiones online y presenciales
        </motion.p>
      </div>
    </section>
  );
}
