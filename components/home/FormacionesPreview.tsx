"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { staggerContainer, fadeInUp } from "@/lib/animations";
import SectionLabel from "@/components/ui/SectionLabel";

const FORMACIONES = [
  {
    slug: "astrologia",
    label: "Astrología",
    image:
      "https://spicaterapias.com.ar/wp-content/uploads/2022/04/astrologia.webp",
    estado: "Inscripciones abiertas",
    abierto: true,
  },
  {
    slug: "barras-de-acces",
    label: "Barras de Acces",
    image:
      "https://spicaterapias.com.ar/wp-content/uploads/2022/04/barras-de-acces.webp",
    estado: "Inscripciones abiertas",
    abierto: true,
  },
  {
    slug: "biodecodificacion",
    label: "Biodecodificación",
    image:
      "https://spicaterapias.com.ar/wp-content/uploads/2022/05/biodecodificacion-spica.webp",
    estado: "Inscripciones abiertas",
    abierto: true,
  },
  {
    slug: "reiki-usui",
    label: "Reiki Usui",
    image:
      "https://spicaterapias.com.ar/wp-content/uploads/2022/04/reiki.webp",
    estado: "Próximamente",
    abierto: false,
  },
  {
    slug: "tarot",
    label: "Tarot",
    image:
      "https://spicaterapias.com.ar/wp-content/uploads/2022/04/tarot.webp",
    estado: "Inscripciones abiertas",
    abierto: true,
  },
];

export default function FormacionesPreview() {
  return (
    <section className="bg-spica-bg-dark py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="mb-14 flex flex-col sm:flex-row sm:items-end justify-between gap-6"
        >
          <div>
            <motion.div variants={fadeInUp} className="mb-3">
              <SectionLabel light className="text-spica-text-muted/70">
                Formaciones
              </SectionLabel>
            </motion.div>
            <motion.h2
              variants={fadeInUp}
              className="font-serif text-4xl lg:text-5xl text-spica-text-inverse leading-[1.2] tracking-tight"
            >
              Formación y cursos online
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="font-sans text-lg text-spica-text-muted mt-4 max-w-xl"
            >
              Aprendé herramientas terapéuticas para tu proceso personal o
              profesional.
            </motion.p>
          </div>
        </motion.div>

        {/* Grid / scroll horizontal en mobile */}
        {/* El wrapper con márgenes negativos cancela el px del padre y contiene el overflow */}
        <div className="-mx-4 sm:-mx-6 lg:mx-0 overflow-hidden lg:overflow-visible">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 px-4 sm:px-6 lg:px-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:pb-0 scrollbar-hide"
        >
          {FORMACIONES.map(({ slug, label, image, estado, abierto }) => (
            <motion.div
              key={slug}
              variants={fadeInUp}
              className="group relative snap-start flex-none w-64 lg:w-auto h-80 lg:h-96 rounded-2xl overflow-hidden cursor-pointer"
            >
              <Image
                src={image}
                alt={`Formación de ${label} — Spica Terapias`}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 1024px) 256px, 20vw"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-spica-bg-dark/65 group-hover:bg-spica-bg-dark/45 transition-colors duration-400" />

              {/* Contenido */}
              <div className="absolute inset-0 p-5 flex flex-col justify-end">
                <span
                  className={`self-start font-sans text-xs font-medium px-2.5 py-1 rounded-full mb-3 ${
                    abierto
                      ? "bg-spica-accent-sage/30 text-spica-accent-sage"
                      : "bg-spica-text-muted/30 text-spica-text-muted"
                  }`}
                >
                  {estado}
                </span>
                <h3 className="font-serif text-xl text-white leading-snug mb-3">
                  {label}
                </h3>
                <Link
                  href={`/formaciones/${slug}`}
                  className="inline-flex items-center gap-1.5 font-sans text-sm font-medium text-white/80 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 hover:text-white"
                  aria-label={`Ver formación de ${label}`}
                >
                  Ver formación
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
        </div>

        {/* CTA sección */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="mt-10 text-center lg:text-left"
        >
          <Link
            href="/formaciones"
            className="inline-flex items-center gap-2 font-sans font-medium px-7 py-3.5 border border-white/40 text-white hover:border-white hover:bg-white hover:text-spica-bg-dark rounded-full transition-all duration-200"
          >
            Ver todas las formaciones
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
