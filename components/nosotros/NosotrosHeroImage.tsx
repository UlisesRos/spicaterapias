"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";

const BOUNCE_Y = [-700, 0, -52, 0, -15, 0];
const BOUNCE_OPACITY = [0, 1, 1, 1, 1, 1];
const BOUNCE_SCALE = [1, 1, 0.965, 1, 0.988, 1];
const BOUNCE_TIMES = [0, 0.5, 0.64, 0.76, 0.87, 1];
const BOUNCE_DURATION = 1.25;

export default function NosotrosHeroImage() {
  const reduced = useReducedMotion();

  const yKf       = reduced ? [0, 0]    : BOUNCE_Y;
  const opKf      = reduced ? [1, 1]    : BOUNCE_OPACITY;
  const scKf      = reduced ? [1, 1]    : BOUNCE_SCALE;
  const times     = reduced ? [0, 1]    : BOUNCE_TIMES;
  const duration  = reduced ? 0         : BOUNCE_DURATION;

  return (
    <section
      className="relative bg-spica-bg-base pt-28 pb-20 px-4 flex flex-col items-center gap-10 overflow-hidden"
      aria-label="Qué es Spica Terapias"
    >
      {/* ── Título — cae primero ── */}
      <motion.h2
        className="font-serif text-5xl lg:text-6xl text-spica-text-primary text-center leading-[1.15] tracking-tight"
        style={{ rotate: -1.5 }}
        initial={reduced ? undefined : { y: -700, opacity: 0 }}
        animate={{ y: yKf, opacity: opKf, scale: scKf }}
        transition={{ duration, times, delay: 0.15 }}
      >
        Qué es Spica Terapias
      </motion.h2>

      {/* ── Imagen — cae después ── */}
      <motion.div
        className="relative z-10 overflow-hidden rounded-[22px]"
        style={{
          rotate: -3,
          width: "min(900px, 92vw)",
          boxShadow: "6px 6px 0px 0px rgba(30, 41, 59, 1)",
        }}
        initial={reduced ? undefined : { y: -700, opacity: 0 }}
        animate={{ y: yKf, opacity: opKf, scale: scKf }}
        transition={{ duration, times, delay: reduced ? 0 : 1.45 }}
      >
        <div className="relative" style={{ aspectRatio: "4/3" }}>
          <Image
            src="/images/galeria/foto-6.jpg"
            alt="Silvana Fernández y su equipo en Spica Terapias"
            fill
            priority
            className="object-cover"
            sizes="(max-width: 768px) 92vw, 900px"
          />
        </div>
      </motion.div>
    </section>
  );
}
