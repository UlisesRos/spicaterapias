"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { ChevronDown, X } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/5493416870630?text=Hola%20Silvana%2C%20te%20escribo%20desde%20la%20web%20de%20Spica%20Terapias%20y%20quisiera%20recibir%20m%C3%A1s%20informaci%C3%B3n.";

const TERAPIAS = [
  { label: "Constelaciones Individuales", href: "/terapias/constelaciones-individuales" },
  { label: "Carta Natal y Revolución Solar", href: "/terapias/carta-natal" },
  { label: "Sesión de Reiki", href: "/terapias/reiki" },
  { label: "Lectura de Tarot", href: "/terapias/tarot" },
  { label: "Biodecodificación", href: "/terapias/biodecodificacion" },
  { label: "Constelaciones Grupales", href: "/terapias/constelaciones-grupales" },
  { label: "Barras de Access", href: "/terapias/barras-de-access" },
];

const CURSOS = [
  { label: "Astrología — Nivel 1", href: "/formaciones/astrologia" },
  { label: "Astrología — Nivel 2", href: "/formaciones/astrologia" },
  { label: "Astrología — Nivel 3", href: "/formaciones/astrologia" },
  { label: "Biodecodificación", href: "/formaciones/biodecodificacion" },
  { label: "Constelaciones Familiares", href: "/formaciones/constelaciones-familiares" },
  { label: "Tarot Terapéutico", href: "/cursos/tarot-terapeutico" },
];

/* ── Cortina clip-path ──────────────────────────────────────────── */
const overlayVariants: Variants = {
  hidden: { clipPath: "inset(0 0 100% 0)" },
  visible: {
    clipPath: "inset(0 0 0% 0)",
    transition: {
      duration: 0.62,
      ease: [0.4, 0, 0.2, 1] as [number, number, number, number],
    },
  },
  exit: {
    clipPath: "inset(0 0 100% 0)",
    transition: {
      duration: 0.45,
      ease: [0.4, 0, 1, 1] as [number, number, number, number],
    },
  },
};

/* ── Splitting Text ─────────────────────────────────────────────── */
function SplittingText({
  text,
  baseDelay = 0,
}: {
  text: string;
  baseDelay?: number;
}) {
  return (
    <span aria-label={text} role="text" className="inline-flex flex-wrap justify-center">
      {text.split("").map((char, i) => (
        <span key={i} className="inline-block overflow-hidden leading-[1.18]">
          <motion.span
            className="inline-block"
            initial={{ y: "108%" }}
            animate={{ y: 0 }}
            transition={{
              duration: 0.58,
              ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
              delay: baseDelay + i * 0.026,
            }}
          >
            {char === " " ? "\u00a0" : char}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/* ── Componente principal ────────────────────────────────────────── */
interface Props {
  onClose: () => void;
}

export default function MobileMenu({ onClose }: Props) {
  const [formOpen, setFormOpen] = useState(false);
  const [cursosOpen, setCursosOpen] = useState(false);

  return (
    <motion.div
      variants={overlayVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="fixed inset-0 z-50 bg-spica-bg-base flex flex-col overflow-x-hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Menú de navegación"
    >
      {/* ── Top bar ── */}
      <div className="w-full px-5 flex-shrink-0">
        <div className="relative flex items-center h-16">
          <motion.button
            onClick={onClose}
            initial={{ opacity: 0, rotate: -90 }}
            animate={{ opacity: 1, rotate: 0 }}
            transition={{ duration: 0.28, ease: "easeOut", delay: 0.12 }}
            className="p-2 text-spica-text-primary"
            aria-label="Cerrar menú"
          >
            <X className="w-6 h-6" />
          </motion.button>

          {/* Logo — absolutamente centrado */}
          <div className="absolute left-0 right-0 flex justify-center pointer-events-none">
            <Link
              href="/"
              onClick={onClose}
              aria-label="Spica Terapias — Inicio"
              className="pointer-events-auto"
            >
              <Image
                src="/images/logo.png"
                alt="Spica Terapias"
                width={860}
                height={948}
                className="h-10 w-auto"
              />
            </Link>
          </div>

          <div className="ml-auto w-10 h-10" aria-hidden="true" />
        </div>
      </div>

      {/* ── Divisor ── */}
      <div className="border-t border-spica-border flex-shrink-0" />

      {/* ── Navegación — centrada vertical y horizontalmente ── */}
      <nav
        className="flex-1 overflow-y-auto overflow-x-hidden"
        aria-label="Menú de navegación"
      >
        {/* min-h-full + justify-center centra el bloque cuando hay espacio */}
        <div className="min-h-full flex flex-col justify-center px-5 py-10">

          {/* Ítems principales — sin líneas divisoras */}
          <div className="flex flex-col">

            {/* Inicio */}
            <Link
              href="/"
              onClick={onClose}
              className="flex justify-center py-4 font-serif text-4xl uppercase tracking-wide text-spica-text-primary hover:text-spica-red transition-colors duration-200"
            >
              <SplittingText text="Inicio" baseDelay={0.22} />
            </Link>

            {/* Nosotros */}
            <Link
              href="/nosotros"
              onClick={onClose}
              className="flex justify-center py-4 font-serif text-4xl uppercase tracking-wide text-spica-text-primary hover:text-spica-red transition-colors duration-200"
            >
              <SplittingText text="Nosotros" baseDelay={0.28} />
            </Link>

            {/* Formaciones — acordeón */}
            <div>
              <button
                onClick={() => setFormOpen((v) => !v)}
                aria-expanded={formOpen}
                className="relative w-full flex items-center justify-center py-4 text-spica-text-primary"
              >
                <span className="font-serif text-4xl uppercase tracking-wide">
                  <SplittingText text="Terapias" baseDelay={0.34} />
                </span>
                <motion.span
                  animate={{ rotate: formOpen ? 180 : 0 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                  className="absolute right-0 top-1/2 -translate-y-1/2"
                >
                  <ChevronDown className="w-6 h-6 text-spica-text-muted" />
                </motion.span>
              </button>

              <AnimatePresence initial={false}>
                {formOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="flex flex-col pb-2">
                      {TERAPIAS.map((f) => (
                        <Link
                          key={f.label}
                          href={f.href}
                          onClick={onClose}
                          className="py-2.5 text-center font-sans text-sm font-medium uppercase tracking-wide text-spica-text-secondary hover:text-spica-red transition-colors duration-150"
                        >
                          {f.label}
                        </Link>
                      ))}
                      <Link
                        href="/terapias"
                        onClick={onClose}
                        className="group flex justify-center items-center gap-1.5 pt-3 pb-2 font-sans text-sm text-spica-text-muted hover:text-spica-red transition-colors duration-150"
                      >
                        Ver todas las terapias
                        <span className="inline-block transition-transform duration-150 group-hover:translate-x-1">
                          →
                        </span>
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Cursos — acordeón */}
            <div>
              <button
                onClick={() => setCursosOpen((v) => !v)}
                aria-expanded={cursosOpen}
                className="relative w-full flex items-center justify-center py-4 text-spica-text-primary"
              >
                <span className="font-serif text-4xl uppercase tracking-wide">
                  <SplittingText text="Cursos" baseDelay={0.40} />
                </span>
                <motion.span
                  animate={{ rotate: cursosOpen ? 180 : 0 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                  className="absolute right-0 top-1/2 -translate-y-1/2"
                >
                  <ChevronDown className="w-6 h-6 text-spica-text-muted" />
                </motion.span>
              </button>

              <AnimatePresence initial={false}>
                {cursosOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="flex flex-col pb-2">
                      {CURSOS.map((c) => (
                        <Link
                          key={c.label}
                          href={c.href}
                          onClick={onClose}
                          className="py-2.5 text-center font-sans text-sm font-medium uppercase tracking-wide text-spica-text-secondary hover:text-spica-red transition-colors duration-150"
                        >
                          {c.label}
                        </Link>
                      ))}
                      <Link
                        href="/#cursos"
                        onClick={onClose}
                        className="group flex justify-center items-center gap-1.5 pt-3 pb-2 font-sans text-sm text-spica-text-muted hover:text-spica-red transition-colors duration-150"
                      >
                        Ver todas las formaciones
                        <span className="inline-block transition-transform duration-150 group-hover:translate-x-1">
                          →
                        </span>
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Blog */}
            <Link
              href="/blog"
              onClick={onClose}
              className="flex justify-center py-4 font-serif text-4xl uppercase tracking-wide text-spica-text-primary hover:text-spica-red transition-colors duration-200"
            >
              <SplittingText text="Blog" baseDelay={0.46} />
            </Link>

            {/* Contacto */}
            <Link
              href="/contacto"
              onClick={onClose}
              className="flex justify-center py-4 font-serif text-4xl uppercase tracking-wide text-spica-text-primary hover:text-spica-red transition-colors duration-200"
            >
              <SplittingText text="Contacto" baseDelay={0.52} />
            </Link>

            {/* Aula virtual */}
            <Link
              href="/aula"
              onClick={onClose}
              className="flex justify-center py-4 font-serif text-4xl uppercase tracking-wide text-spica-text-primary hover:text-spica-red transition-colors duration-200"
            >
              <SplittingText text="Aula virtual" baseDelay={0.56} />
            </Link>
          </div>

          {/* CTA WhatsApp */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.52,
              ease: [0.25, 0.46, 0.45, 0.94],
              delay: 0.54,
            }}
            className="mt-12"
          >
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="block text-center bg-spica-red hover:bg-spica-red-hover text-white font-sans text-base font-medium px-6 py-4 rounded-lg transition-colors duration-200"
            >
              Reservar sesión por WhatsApp
            </a>
          </motion.div>
        </div>
      </nav>
    </motion.div>
  );
}
