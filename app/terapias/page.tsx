import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TERAPIAS_DATA } from "@/lib/data/terapias";
import SectionLabel from "@/components/ui/SectionLabel";

export const metadata: Metadata = {
  title: "Terapias",
  description:
    "Terapias holísticas con Silvana Fernández en Rosario: Constelaciones Familiares, Biodecodificación, Carta Natal, Tarot, Reiki y Barras de Access. Sesiones presenciales y online.",
};

const FALLBACKS: Record<string, string> = {
  "constelaciones-individuales": "linear-gradient(145deg, #c4956a 0%, #7a4a28 100%)",
  "constelaciones-grupales": "linear-gradient(145deg, #6a3a8a 0%, #3a1a5a 100%)",
  biodecodificacion: "linear-gradient(145deg, #9a5a3a 0%, #5a2a10 100%)",
  "carta-natal": "linear-gradient(145deg, #5a4a8a 0%, #2a1a5a 100%)",
  tarot: "linear-gradient(145deg, #8a2a2a 0%, #4a0a0a 100%)",
  reiki: "linear-gradient(145deg, #4a7a5a 0%, #1a4a2a 100%)",
  "barras-de-access": "linear-gradient(145deg, #3a6a8a 0%, #1a3a5a 100%)",
};

export default function TerapiasPage() {
  return (
    <main className="bg-spica-bg-base min-h-screen pt-24 pb-32">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">

        {/* Header */}
        <div className="mb-16 lg:mb-20 max-w-3xl">
          <SectionLabel className="mb-4 block">Terapias</SectionLabel>
          <h1 className="font-serif text-[clamp(2.5rem,5.5vw,4rem)] text-spica-text-primary leading-tight tracking-tight mb-6">
            Sesiones para acompañar tu proceso
          </h1>
          <p className="font-sans text-xl text-spica-text-secondary leading-relaxed">
            Cada terapia es una puerta diferente hacia el mismo lugar: entenderte, sanar y volver a vos.
          </p>
        </div>

        {/* Grid de terapias */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TERAPIAS_DATA.map((terapia) => (
            <Link
              key={terapia.slug}
              href={`/terapias/${terapia.slug}`}
              className="group relative overflow-hidden rounded-2xl aspect-[4/3] block"
              style={{ background: FALLBACKS[terapia.slug] ?? "#2a211a" }}
            >
              {/* Imagen */}
              <Image
                src={terapia.heroImage}
                alt={terapia.nombre}
                fill
                className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-spica-bg-dark/90 via-spica-bg-dark/30 to-transparent" />

              {/* Badge */}
              <div className="absolute top-4 left-4">
                <span className="inline-block px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/15 font-sans text-[10px] uppercase tracking-widest text-white/70">
                  {terapia.badge}
                </span>
              </div>

              {/* Content */}
              <div className="absolute inset-x-0 bottom-0 p-6">
                <h2 className="font-serif text-xl text-white leading-snug mb-1.5">
                  {terapia.nombre}
                </h2>
                <p className="font-sans text-sm text-white/55 mb-4">
                  {terapia.duracion} · {terapia.modalidad[0]}
                  {terapia.modalidad.length > 1 && " · +"}
                </p>
                <span className="inline-flex items-center gap-1.5 font-sans text-sm font-medium text-white/75 group-hover:text-white transition-colors duration-200">
                  Ver terapia
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-20 text-center">
          <p className="font-sans text-lg text-spica-text-secondary mb-6">
            ¿No sabés por dónde empezar?
          </p>
          <a
            href="https://wa.me/5493416870630?text=Hola%20Silvana%2C%20te%20escribo%20desde%20la%20web%20de%20Spica%20Terapias%20y%20quisiera%20recibir%20m%C3%A1s%20informaci%C3%B3n."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-spica-red hover:bg-spica-red-hover text-white font-sans font-medium px-8 py-4 rounded-xl transition-colors duration-200"
          >
            Escribime y lo vemos juntas
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </main>
  );
}
