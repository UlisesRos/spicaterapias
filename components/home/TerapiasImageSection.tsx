"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { staggerContainer, fadeInUp } from "@/lib/animations";
import SectionLabel from "@/components/ui/SectionLabel";
import { useInView } from "@/lib/useInView";

const WHATSAPP_URL = "https://wa.me/5493416870630?text=Hola%20Silvana%2C%20te%20escribo%20desde%20la%20web%20de%20Spica%20Terapias%20y%20quisiera%20recibir%20m%C3%A1s%20informaci%C3%B3n.";

const TERAPIAS = [
  {
    slug: "constelaciones-individuales",
    image: "/images/galeria/constelaciones-individuales-2.png",
    title: "Constelaciones Individuales",
    desc: "Sesión de 1hs 15min. Detectamos el desorden que genera el síntoma y lo reordenamos.",
    fallback: "linear-gradient(145deg, #c4956a 0%, #7a4a28 100%)",
    desktopGrid: { gridColumn: "1", gridRow: "1 / span 2" },
  },
  {
    slug: "carta-natal",
    image: "/images/galeria/carta-natal-2.png",
    title: "Carta Natal y Revolución Solar",
    desc: "Sesión de 2:30hs a 3hs. Conocé tu energía, tu potencial y el mapa de tu vida.",
    fallback: "linear-gradient(145deg, #5a4a8a 0%, #2a1a5a 100%)",
    desktopGrid: { gridColumn: "2", gridRow: "1" },
  },
  {
    slug: "reiki",
    image: "/images/terapias/reiki.jpg",
    title: "Sesión de Reiki",
    desc: "Terapia energética de imposición de manos, 50min. Presencial en Rosario.",
    fallback: "linear-gradient(145deg, #4a7a5a 0%, #1a4a2a 100%)",
    desktopGrid: { gridColumn: "3", gridRow: "1 / span 2" },
  },
  {
    slug: "tarot",
    image: "/images/galeria/tarot-1.png",
    title: "Lectura de Tarot",
    desc: "Sesión de 1hs 15min. Claridad y herramientas de autoconocimiento para tus preguntas.",
    fallback: "linear-gradient(145deg, #8a2a2a 0%, #4a0a0a 100%)",
    desktopGrid: { gridColumn: "2", gridRow: "2" },
  },
  {
    slug: "biodecodificacion",
    image: "/images/galeria/biodecodificacion-2.png",
    title: "Biodecodificación",
    desc: "Tratamiento de 4 a 6 sesiones. Un proceso profundo de indagación y comprensión.",
    fallback: "linear-gradient(145deg, #9a5a3a 0%, #5a2a10 100%)",
    desktopGrid: { gridColumn: "1", gridRow: "3" },
  },
  {
    slug: "constelaciones-grupales",
    image: "/images/galeria/constelaciones-grupales-2.png",
    title: "Constelaciones Grupales",
    desc: "Talleres de 3hs o más con grupos de 6 a 15 personas. Todos constelan.",
    fallback: "linear-gradient(145deg, #6a3a8a 0%, #3a1a5a 100%)",
    desktopGrid: { gridColumn: "2", gridRow: "3" },
  },
  {
    slug: "barras-de-access",
    image: "/images/galeria/barra-access-2.png",
    title: "Barras de Access",
    desc: "Sesión de 50min en camilla. Estimulación de 32 puntos energéticos en la cabeza.",
    fallback: "linear-gradient(145deg, #3a6a8a 0%, #1a3a5a 100%)",
    desktopGrid: { gridColumn: "3", gridRow: "3" },
  },
];

function TerapiaCard({
  slug,
  image,
  title,
  desc,
  fallback,
  index,
  inView,
}: {
  slug: string;
  image: string;
  title: string;
  desc: string;
  fallback: string;
  index: number;
  inView: boolean;
}) {
  const delay = index * 75;
  return (
    /* Capa de reveal: maneja opacity + translateY */
    <div
      className="absolute inset-0"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "none" : "translateY(20px)",
        transition: `opacity 0.6s cubic-bezier(0.25,0.46,0.45,0.94) ${delay}ms, transform 0.6s cubic-bezier(0.25,0.46,0.45,0.94) ${delay}ms`,
      }}
    >
      {/* Capa de hover: maneja scale + fondo */}
      <div
        className="group relative h-full overflow-hidden rounded-2xl cursor-pointer transition-transform duration-300 hover:scale-[1.025]"
        style={{ background: fallback }}
      >
        {/* Imagen optimizada por Next.js — convierte a WebP y redimensiona */}
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 1024px) 50vw, 33vw"
          className="object-cover object-center"
        />

        {/* Overlay gradiente */}
        <div className="absolute inset-0 bg-gradient-to-t from-spica-bg-dark/90 via-spica-bg-dark/30 to-transparent lg:group-hover:from-spica-bg-dark/95 lg:group-hover:via-spica-bg-dark/55 transition-all duration-500" />

        {/* Contenido */}
        <div className="absolute inset-0 p-5 flex flex-col justify-end">
          <h3 className="font-serif text-base text-white leading-snug mb-2">
            {title}
          </h3>
          <p className="hidden lg:block font-sans text-sm text-white/70 leading-relaxed mb-3 max-w-xs opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition-all duration-300">
            {desc}
          </p>
          <Link
            href={`/terapias/${slug}`}
            className="inline-flex items-center gap-1.5 font-sans text-sm font-medium text-white/80 lg:opacity-0 lg:translate-y-3 lg:group-hover:opacity-100 lg:group-hover:translate-y-0 transition-all duration-300 hover:text-white"
            aria-label={`Ver ${title}`}
          >
            Ver terapia
            <ArrowRight className="w-4 h-4 lg:group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function TerapiasImageSection() {
  const [gridRef, gridVisible] = useInView("-40px 0px");

  return (
    <section className="bg-spica-bg-base py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header — Framer Motion solo para estos 3 elementos */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="mb-14 flex flex-col sm:flex-row sm:items-end justify-between gap-6"
        >
          <div className="max-w-xl">
            <motion.div variants={fadeInUp} className="mb-3">
              <SectionLabel>Terapias</SectionLabel>
            </motion.div>
            <motion.h2
              variants={fadeInUp}
              className="font-serif text-4xl lg:text-5xl text-spica-text-primary leading-[1.2] tracking-tight mb-4"
            >
              Sesiones para acompañar tu proceso.
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="font-sans text-lg text-spica-text-secondary leading-[1.55]"
            >
              Autoconocimiento, comprensión, herramientas y sanación — desde una
              mirada integradora que respeta tus tiempos y tu historia.
            </motion.p>
          </div>
        </motion.div>

        {/* Contenedor de grids — UN solo IntersectionObserver para todos los cards */}
        <div ref={gridRef}>

          {/* Grid Mobile/Tablet: 2 columnas */}
          <div className="lg:hidden grid grid-cols-2 gap-4">
            {TERAPIAS.map((t, i) => (
              <div
                key={t.slug}
                className={`relative rounded-2xl overflow-hidden ${i % 3 === 0 ? "col-span-2 h-52" : "h-48"}`}
              >
                <TerapiaCard {...t} index={i} inView={gridVisible} />
              </div>
            ))}
          </div>

          {/* Grid Desktop: masonry 3 columnas */}
          <div
            className="hidden lg:grid gap-4"
            style={{
              gridTemplateColumns: "repeat(3, 1fr)",
              gridTemplateRows: "220px 220px 220px",
            }}
          >
            {TERAPIAS.map((t, i) => (
              <div
                key={t.slug}
                style={t.desktopGrid}
                className="relative overflow-hidden rounded-2xl"
              >
                <TerapiaCard {...t} index={i} inView={gridVisible} />
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-10 text-center">
          <Link
            href="/terapias"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-sans font-medium px-7 py-3.5 border border-spica-text-primary/30 text-spica-text-primary hover:border-spica-red hover:text-spica-red rounded-xl transition-all duration-200"
          >
            Ver todas las terapias
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
