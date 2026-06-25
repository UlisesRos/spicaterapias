"use client";

import { useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

const CURSOS = [
  {
    nombre: "Astrología — Nivel 1",
    href: "/formaciones/astrologia",
    image: "/images/galeria/astrologia-1.jpg",
  },
  {
    nombre: "Astrología — Nivel 2",
    href: "/formaciones/astrologia",
    image: "/images/galeria/astrologia-3.png",
  },
  {
    nombre: "Astrología — Nivel 3",
    href: "/formaciones/astrologia",
    image: "/images/galeria/astrologia-4.png",
  },
  {
    nombre: "Biodecodificación",
    href: "/formaciones/biodecodificacion",
    image: "/images/galeria/biodecodificacion-2.png",
  },
  {
    nombre: "Constelaciones Familiares",
    href: "/formaciones/constelaciones-familiares",
    image: "/images/galeria/constelaciones-familiares-2.png",
  },
  {
    nombre: "Tarot Terapéutico",
    href: "/formaciones/tarot-terapeutico",
    image: "/images/galeria/curso-tarot-2.png",
  },
];

/* ─── Variantes ──────────────────────────────────────────────────── */
const panelVariants: Variants = {
  hidden: {
    clipPath: "inset(0 0 100% 0 round 0 0 0.5rem 0.5rem)",
    opacity: 0,
  },
  visible: {
    clipPath: "inset(0 0 0% 0 round 0 0 0.5rem 0.5rem)",
    opacity: 1,
    transition: {
      clipPath: {
        duration: 0.52,
        ease: [0.4, 0, 0.2, 1] as [number, number, number, number],
      },
      opacity: { duration: 0.22 },
    },
  },
  exit: {
    clipPath: "inset(0 0 100% 0 round 0 0 0.5rem 0.5rem)",
    opacity: 0,
    transition: {
      clipPath: {
        duration: 0.34,
        ease: [0.4, 0, 1, 1] as [number, number, number, number],
      },
      opacity: { duration: 0.2 },
    },
  },
};

const listVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.07, delayChildren: 0.18 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.28,
      ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
    },
  },
};

interface Props {
  onClose: () => void;
}

export default function CursosDropdown({ onClose }: Props) {
  const [hoveredItem, setHoveredItem] = useState(CURSOS[0]);

  return (
    <motion.div
      variants={panelVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="absolute top-full left-0 right-0 z-50 overflow-hidden rounded-b-lg bg-spica-bg-card shadow-[0_8px_24px_rgba(0,0,0,0.1)] border border-t-0 border-spica-border min-w-[560px]"
    >
      {/* Two-column main content */}
      <div className="flex">
        {/* Left column: navigation list */}
        <motion.div
          variants={listVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col py-4 px-5 min-w-[220px]"
        >
          <div>
            {CURSOS.map((c, i) => (
              <motion.div key={c.nombre} variants={itemVariants}>
                <Link
                  href={c.href}
                  onClick={onClose}
                  onMouseEnter={() => setHoveredItem(c)}
                  className="block py-2 font-sans text-xs font-medium uppercase tracking-widest text-spica-text-primary
                             hover:text-spica-red transition-colors duration-150 whitespace-nowrap"
                >
                  {c.nombre}
                </Link>
                {i < CURSOS.length - 1 && (
                  <div className="border-t border-spica-border" />
                )}
              </motion.div>
            ))}
          </div>

          <motion.div
            variants={itemVariants}
            className="border-t border-spica-border mt-3 pt-3 pb-1"
          >
            <Link
              href="/#cursos"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 font-sans text-sm
                         text-spica-text-muted hover:text-spica-red
                         transition-colors duration-150 group font-bold"
            >
              Ver todas las formaciones
              <span className="inline-block transition-transform duration-150 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </motion.div>
        </motion.div>

        {/* Right column: reactive image on hover */}
        <div className="flex-1 min-w-[200px] relative overflow-hidden bg-spica-bg-section">
          <AnimatePresence mode="wait">
            <motion.div
              key={hoveredItem.nombre}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.32 }}
              className="absolute inset-0"
            >
              <Image
                src={hoveredItem.image}
                alt={`Formación: ${hoveredItem.nombre} — Spica Terapias`}
                fill
                className="object-cover"
                sizes="30vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-spica-bg-dark/70 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5">
                <p className="font-sans text-xs uppercase tracking-widest text-white/60 mb-1">
                  Formación
                </p>
                <p className="font-serif text-xl text-white leading-snug">
                  {hoveredItem.nombre}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-spica-border bg-spica-bg-base px-6 py-4">
        <p className="font-sans text-xs text-spica-text-muted">
          ✦ Presencial · Zoom sincrónico · Asincrónico — clases grabadas
        </p>
      </div>
    </motion.div>
  );
}
