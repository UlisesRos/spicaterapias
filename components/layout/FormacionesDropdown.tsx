"use client";

import { useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

const TERAPIAS = [
  {
    nombre: "Constelaciones Individuales",
    href: "/terapias/constelaciones-individuales",
    image: "/images/galeria/constelaciones-individuales-2.png",
  },
  {
    nombre: "Carta Natal y Revolución Solar",
    href: "/terapias/carta-natal",
    image: "/images/galeria/carta-natal-2.png",
  },
  {
    nombre: "Sesión de Reiki",
    href: "/terapias/reiki",
    image: "/images/terapias/reiki.jpg",
  },
  {
    nombre: "Lectura de Tarot",
    href: "/terapias/tarot",
    image: "/images/terapias/lectura-tarot.jpg",
  },
  {
    nombre: "Biodecodificación",
    href: "/terapias/biodecodificacion",
    image: "/images/galeria/biodecodificacion-1.png",
  },
  {
    nombre: "Constelaciones Grupales",
    href: "/terapias/constelaciones-grupales",
    image: "/images/galeria/constelaciones-grupales-2.png",
  },
  {
    nombre: "Barras de Access",
    href: "/terapias/barras-de-access",
    image: "/images/galeria/barra-access-2.png",
  },
];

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

export default function FormacionesDropdown({ onClose }: Props) {
  const [hoveredItem, setHoveredItem] = useState(TERAPIAS[0]);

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
            {TERAPIAS.map((f, i) => (
              <motion.div key={f.nombre} variants={itemVariants}>
                <Link
                  href={f.href}
                  onClick={onClose}
                  onMouseEnter={() => setHoveredItem(f)}
                  className="block py-2 font-sans text-xs font-medium uppercase tracking-widest text-spica-text-primary
                             hover:text-spica-red transition-colors duration-150 whitespace-nowrap"
                >
                  {f.nombre}
                </Link>
                {i < TERAPIAS.length - 1 && (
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
              href="/terapias"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 font-sans text-sm
                         text-spica-text-muted hover:text-spica-red
                         transition-colors duration-150 group font-bold"
            >
              Ver todas las terapias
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
              key={hoveredItem.href}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.32 }}
              className="absolute inset-0"
            >
              <Image
                src={hoveredItem.image}
                alt={`Terapia de ${hoveredItem.nombre} — Spica Terapias`}
                fill
                className="object-cover"
                sizes="50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-spica-bg-dark/70 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5">
                <p className="font-sans text-xs uppercase tracking-widest text-white/60 mb-1">
                  Terapia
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
          ✦ Sesiones online y presenciales · Rosario, Argentina
        </p>
      </div>
    </motion.div>
  );
}
