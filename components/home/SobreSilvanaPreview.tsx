"use client";

import { useRef, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { fadeInLeft, fadeInRight, staggerContainer, fadeInUp } from "@/lib/animations";
import SectionLabel from "@/components/ui/SectionLabel";

function VideoCard() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.93, y: 32 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 1.1, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="relative w-full rounded-2xl overflow-hidden"
      style={{
        aspectRatio: "3 / 4",
        background: "linear-gradient(145deg, #c4956a 0%, #9a7050 45%, #6a4a30 100%)",
        boxShadow: "0 24px 64px rgba(28,20,16,0.22)",
      }}
    >
      <video
        ref={videoRef}
        playsInline
        muted
        loop
        preload="metadata"
        src="/videos/silvana1.mp4"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Gradiente inferior */}
      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/50 to-transparent" />

      {/* Labels superpuestos */}
      <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
        <span className="font-sans text-[10px] font-bold tracking-[0.28em] uppercase text-white/80">
          El alma detrás de Spica
        </span>
        <span className="font-sans text-[10px] tracking-[0.22em] uppercase text-white/55">
          Silvana Fernández
        </span>
      </div>
    </motion.div>
  );
}

export default function SobreSilvanaPreview() {
  return (
    <section className="bg-spica-bg-section py-24 lg:py-32 overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-10 items-center">

          {/* Video Card */}
          <motion.div
            variants={fadeInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="relative w-full max-w-[300px] mx-auto lg:max-w-[400px] lg:mx-0"
          >
            <VideoCard />
            <div
              className="absolute -bottom-4 -right-4 w-32 h-32 rounded-3xl border-2 border-spica-accent-warm/30 -z-10"
              aria-hidden="true"
            />
          </motion.div>

          {/* Texto */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            <motion.div variants={fadeInUp} className="mb-3">
              <SectionLabel>El alma detrás de Spica</SectionLabel>
            </motion.div>

            <motion.h2
              variants={fadeInRight}
              className="font-serif text-4xl lg:text-5xl text-spica-text-primary leading-[1.2] tracking-tight mb-7"
            >
              Soy Silvana, terapeuta holística y creadora de Spica Terapias.
            </motion.h2>

            <motion.div
              variants={fadeInUp}
              className="font-sans text-lg text-spica-text-secondary leading-[1.55] flex flex-col gap-4 mb-8"
            >
              <p>
                Este espacio nace desde la filosofía del Holismo — la
                integralidad del ser: cuerpo, mente, emoción, alma y vínculos.
                No trabajo desde el pensamiento mágico, sino desde procesos
                profundos y psicoeducativos.
              </p>
              <p>
                Acompañar a otra persona es una gran responsabilidad. Por eso
                trabajo desde el compromiso, la conciencia y el amoroso respeto
                por los tiempos de cada uno.
              </p>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Link
                href="/nosotros"
                className="group inline-flex items-center gap-2 font-sans font-medium text-spica-text-primary hover:text-spica-red transition-colors duration-200"
              >
                Conocer más sobre mí
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
