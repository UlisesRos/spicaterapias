"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

type Props = {
  imagenUrl: string | null;
  titulo: string;
  fecha: string;
  categoria: string;
  tiempoLectura: number;
};

export default function PostHeroImage({
  imagenUrl,
  titulo,
  fecha,
  categoria,
  tiempoLectura,
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  const yImg = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const scaleImg = useTransform(scrollYProgress, [0, 1], [1, 1.14]);

  return (
    <div
      ref={containerRef}
      className="relative overflow-hidden"
      style={{
        height: "clamp(380px, 58vh, 620px)",
        backgroundColor: "#2a211a",
      }}
    >
      {imagenUrl ? (
        <motion.div
          className="absolute inset-0"
          style={{ y: yImg, scale: scaleImg }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imagenUrl}
            alt=""
            aria-hidden
            className="w-full h-full object-cover"
          />
        </motion.div>
      ) : (
        /* Gradient fallback when no image */
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 40% 50%, #3d2e24 0%, #2a211a 100%)",
          }}
        />
      )}

      {/* Overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, rgba(28,20,16,0.86) 0%, rgba(28,20,16,0.38) 50%, rgba(28,20,16,0.1) 100%)",
        }}
      />

      {/* Texto sobre la imagen */}
      <div className="absolute inset-0 flex flex-col justify-end px-6 sm:px-10 pb-10 max-w-4xl mx-auto left-0 right-0">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-4">
            <span
              className="font-sans uppercase tracking-[0.24em] text-white/65"
              style={{ fontSize: "10px" }}
            >
              {categoria}
            </span>
            <span className="text-white/30" aria-hidden>
              ·
            </span>
            <span
              className="font-sans text-white/65"
              style={{ fontSize: "11px" }}
            >
              {fecha}
            </span>
            <span className="text-white/30" aria-hidden>
              ·
            </span>
            <span
              className="font-sans text-white/65"
              style={{ fontSize: "11px" }}
            >
              {tiempoLectura} min de lectura
            </span>
          </div>

          <h1
            className="font-serif text-white leading-[1.1] capitalize"
            style={{ fontSize: "clamp(1.8rem, 4vw, 3.2rem)" }}
          >
            {titulo}
          </h1>
        </motion.div>
      </div>
    </div>
  );
}
