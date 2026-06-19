"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import SectionLabel from "@/components/ui/SectionLabel";

const GALERIA = [
  { id: 1, src: "/images/galeria/foto-1.jpg",  alt: "Spica Terapias — espacio de sesiones" },
  { id: 2, src: "/images/galeria/foto-2.webp", alt: "Spica Terapias — ambiente terapéutico" },
  { id: 3, src: "/images/galeria/foto-3.jpg",  alt: "Spica Terapias — sesión individual" },
  { id: 4, src: "/images/galeria/foto-4.webp", alt: "Spica Terapias — constelaciones grupales" },
  { id: 5, src: "/images/galeria/foto-5.jpg",  alt: "Spica Terapias — materiales de trabajo" },
  { id: 6, src: "/images/galeria/foto-6.jpg",  alt: "Spica Terapias — espacio holístico" },
  { id: 7, src: "/images/galeria/foto-7.jpg",  alt: "Spica Terapias — biodecodificación" },
  { id: 8, src: "/images/galeria/foto-8.webp", alt: "Spica Terapias — barras de access" },
];

const GALERIA_REV = [...GALERIA].reverse();

const FALLBACK_COLORS = [
  "linear-gradient(135deg, #c4956a 0%, #7a4a28 100%)",
  "linear-gradient(135deg, #5a4a8a 0%, #2a1a5a 100%)",
  "linear-gradient(135deg, #4a7a5a 0%, #1a4a2a 100%)",
  "linear-gradient(135deg, #8a2a2a 0%, #4a0a0a 100%)",
  "linear-gradient(135deg, #9a5a3a 0%, #5a2a10 100%)",
  "linear-gradient(135deg, #6a3a8a 0%, #3a1a5a 100%)",
  "linear-gradient(135deg, #3a6a8a 0%, #1a3a5a 100%)",
  "linear-gradient(135deg, #8a6a2a 0%, #5a3a0a 100%)",
];

function GaleriaImage({
  item,
  colorIndex,
  onClick,
}: {
  item: (typeof GALERIA)[0];
  colorIndex: number;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="relative flex-none w-[280px] h-[200px] rounded-2xl overflow-hidden cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-spica-accent-warm"
      aria-label={`Ver ${item.alt}`}
      style={{ background: FALLBACK_COLORS[colorIndex % 8] }}
    >
      <Image
        src={item.src}
        alt={item.alt}
        fill
        sizes="280px"
        className="object-cover"
      />
      {/* Overlay hover */}
      <div className="absolute inset-0 bg-spica-bg-dark/0 group-hover:bg-spica-bg-dark/35 transition-colors duration-400 flex items-center justify-center">
        <div className="opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-300">
          <div className="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center">
            <svg className="w-5 h-5 text-spica-text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
            </svg>
          </div>
        </div>
      </div>
    </button>
  );
}

export default function GaleriaCarrusel() {
  const [isPaused, setIsPaused] = useState(false);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const openLightbox = (idx: number) => setSelectedIdx(idx);
  const closeLightbox = () => setSelectedIdx(null);
  const prevImage = () =>
    setSelectedIdx((i) => (i === null ? 0 : (i - 1 + GALERIA.length) % GALERIA.length));
  const nextImage = () =>
    setSelectedIdx((i) => (i === null ? 0 : (i + 1) % GALERIA.length));

  return (
    <section className="bg-spica-bg-base py-24 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="max-w-2xl"
        >
          <motion.div variants={fadeInUp} className="mb-3">
            <SectionLabel>Galería</SectionLabel>
          </motion.div>
          <motion.h2
            variants={fadeInUp}
            className="font-serif text-4xl lg:text-5xl text-spica-text-primary leading-[1.2] tracking-tight"
          >
            Momentos de Spica
          </motion.h2>
        </motion.div>
      </div>

      {/* Carrusel */}
      <div
        className="flex flex-col gap-4"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Fila 1: izquierda */}
        <div className="overflow-hidden">
          <div
            className="flex gap-4"
            style={{
              width: "max-content",
              animation: "marquee-left 40s linear infinite",
              animationPlayState: isPaused ? "paused" : "running",
              willChange: "transform",
            }}
          >
            {[...GALERIA, ...GALERIA].map((item, i) => (
              <GaleriaImage
                key={`row1-${i}`}
                item={item}
                colorIndex={i % 8}
                onClick={() => openLightbox(GALERIA.indexOf(item))}
              />
            ))}
          </div>
        </div>

        {/* Fila 2: derecha */}
        <div className="overflow-hidden">
          <div
            className="flex gap-4"
            style={{
              width: "max-content",
              animation: "marquee-right 45s linear infinite",
              animationPlayState: isPaused ? "paused" : "running",
              willChange: "transform",
            }}
          >
            {[...GALERIA_REV, ...GALERIA_REV].map((item, i) => (
              <GaleriaImage
                key={`row2-${i}`}
                item={item}
                colorIndex={(i + 4) % 8}
                onClick={() => openLightbox(GALERIA.indexOf(item))}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center"
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label="Imagen ampliada"
          >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/90 backdrop-blur-sm" />

            {/* Imagen */}
            <motion.div
              initial={{ scale: 0.82, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.82, opacity: 0 }}
              transition={{ type: "spring", damping: 24, stiffness: 190 }}
              className="relative z-10 max-w-5xl w-full mx-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className="relative w-full rounded-2xl overflow-hidden shadow-2xl"
                style={{
                  aspectRatio: "4/3",
                  background: FALLBACK_COLORS[selectedIdx % 8],
                }}
              >
                <Image
                  src={GALERIA[selectedIdx].src}
                  alt={GALERIA[selectedIdx].alt}
                  fill
                  sizes="(max-width: 768px) 90vw, 80vw"
                  className="object-cover"
                />
              </div>

              {/* Controles */}
              <button
                onClick={closeLightbox}
                className="absolute -top-4 -right-4 w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-lg hover:bg-spica-bg-section transition-colors duration-200 cursor-pointer"
                aria-label="Cerrar"
              >
                <X className="w-5 h-5 text-spica-text-primary" />
              </button>

              <button
                onClick={prevImage}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 flex items-center justify-center shadow-lg hover:bg-white transition-colors duration-200 cursor-pointer"
                aria-label="Imagen anterior"
              >
                <ChevronLeft className="w-5 h-5 text-spica-text-primary" />
              </button>

              <button
                onClick={nextImage}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 flex items-center justify-center shadow-lg hover:bg-white transition-colors duration-200 cursor-pointer"
                aria-label="Imagen siguiente"
              >
                <ChevronRight className="w-5 h-5 text-spica-text-primary" />
              </button>

              {/* Contador */}
              <p className="text-center mt-4 font-sans text-sm text-white/60">
                {selectedIdx + 1} / {GALERIA.length}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
