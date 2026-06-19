"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function BlogHero() {
  return (
    <section className="relative min-h-[82vh] flex items-center justify-center overflow-hidden bg-[#2a211a]">
      {/* Noise texture — materiality */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "250px 250px",
          opacity: 0.04,
        }}
      />

      {/* Subtle radial glow from center */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 55%, rgba(196,149,106,0.08) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 w-full max-w-5xl mx-auto px-6 py-24 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-14">
        {/* ── Polaroid de Silvana ── */}
        <motion.div
          initial={{ y: -110, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.72, delay: 0.25, ease: [0.34, 1.18, 0.64, 1] }}
          whileHover={{
            scale: 1.04,
            transition: { duration: 0.22 },
          }}
          className="flex-shrink-0 cursor-default select-none"
          style={{ rotate: "-4deg" }}
        >
          <div
            className="bg-white p-3 pb-10"
            style={{
              boxShadow:
                "0 24px 64px -12px rgba(0,0,0,0.55), 0 4px 16px rgba(0,0,0,0.28)",
            }}
          >
            <div className="relative w-[168px] h-[210px] md:w-[190px] md:h-[238px] overflow-hidden bg-[#ece8e0]">
              <Image
                src="/images/silvanaperfil.png"
                alt="Silvana Fernández"
                fill
                className="object-cover object-top"
                sizes="200px"
                priority
              />
            </div>
            <p
              className="mt-2.5 text-center font-sans tracking-[0.22em] uppercase text-gray-400"
              style={{ fontSize: "9px" }}
            >
              Silvana Fernández
            </p>
          </div>
        </motion.div>

        {/* ── Card de título ── */}
        <motion.div
          initial={{ x: -70, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.48, ease: [0.25, 0.46, 0.45, 0.94] }}
          whileHover={{ y: -5, transition: { duration: 0.22 } }}
          className="max-w-[300px] px-9 py-10 cursor-default select-none"
          style={{
            rotate: "1.8deg",
            backgroundColor: "#e3392a",
            boxShadow:
              "0 22px 56px -10px rgba(227,57,42,0.38), 0 6px 20px rgba(0,0,0,0.28)",
          }}
        >
          <p
            className="font-sans uppercase tracking-[0.28em] text-white/55 mb-3"
            style={{ fontSize: "9px" }}
          >
            Spica Terapias
          </p>
          <h1
            className="font-serif text-white leading-[1.05] mb-4"
            style={{ fontSize: "clamp(2.2rem, 4vw, 2.8rem)" }}
          >
            Blog
          </h1>
          <p className="font-sans text-sm text-white/75 leading-relaxed">
            Astrología, terapias y todo lo que Silvana quiere contarte
          </p>
        </motion.div>

        {/* ── Post-it / etiqueta ── */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{
            duration: 0.38,
            delay: 0.82,
            type: "spring",
            stiffness: 480,
            damping: 18,
          }}
          className="hidden md:block flex-shrink-0 cursor-default select-none"
          style={{ rotate: "13deg" }}
        >
          <div
            className="px-5 py-4 max-w-[130px] text-center"
            style={{
              backgroundColor: "#c4956a",
              boxShadow:
                "0 10px 28px -4px rgba(196,149,106,0.42), 0 2px 8px rgba(0,0,0,0.18)",
            }}
          >
            <p
              className="font-sans text-white/90 leading-snug tracking-wide"
              style={{ fontSize: "11px" }}
            >
              Nueva entrada cada semana
            </p>
          </div>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
      >
        <motion.div
          className="w-px h-8 bg-white/20"
          animate={{ scaleY: [1, 0.3, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}
