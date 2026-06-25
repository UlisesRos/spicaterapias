"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import SectionLabel from "@/components/ui/SectionLabel";

/**
 * SilvanaBioSection — scroll-triggered, sin sticky.
 *
 * Desktop: clip-path abre imagen L→R + texto aparece en sincronía.
 *   Offset end "start 12%": la animación termina cuando el TOP de la sección
 *   está al 12 % del viewport (≈102 px), bien por debajo del navbar (≈80 px).
 *
 * Al completarse la animación (scrollYProgress ≥ 0.93), se bloquea el scroll
 * 2 segundos para que el usuario pueda apreciar el resultado antes de continuar.
 *
 * Mobile: imagen crece 58 % → 100 % + texto en sincronía.
 */

const BIO = [
  "Soy Profesora de Astrología desde 2006 y Licenciada en Filosofía. Durante años viví una doble vida — ocultando mi pasión ante las miradas descalificadoras — hasta que la Astrología me mostró algo que ningún espejo pudo: quién soy en verdad.",
  "Mis maestros Ema Cingolani y Gabriel Borla me transmitieron el idioma sagrado del cielo. La Biodecodificación Rizoma de Violeta Vázquez completó ese proceso: me miré desde adentro, abracé mi historia y recibí la vida a través de todos ellos.",
  "Spica nació de esa transformación. No es cuestión de fe: es de observación. La Astrología es un camino de ida que te conecta con tu sabiduría interior — y una vez ahí, no hay vuelta atrás.",
];

export default function SilvanaBioSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  /**
   * Offset "start 12%":
   *   p0 → sección entra al 88 % del viewport (desde abajo)
   *   p1 → top de sección llega al 12 % del viewport (~102 px)
   *        ⟹ el contenido (py-24 = 96 px más abajo) queda a ~198 px
   *        del top del viewport, bien por debajo del navbar (80 px).
   */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 88%", "start 12%"],
  });

  // ── Desktop ──────────────────────────────────────────────────────────────
  const clipRight   = useTransform(scrollYProgress, [0, 1], [88, 0]);
  const imageClip   = useTransform(
    clipRight,
    (v) => `inset(0 ${v.toFixed(2)}% 0 0 round 20px)`
  );
  const textOpacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const textX       = useTransform(scrollYProgress, [0, 1], [-28, 0]);

  // ── Mobile ───────────────────────────────────────────────────────────────
  const mobileWidthNum   = useTransform(scrollYProgress, [0, 1], [58, 100]);
  const mobileWidth      = useTransform(mobileWidthNum, (v) => `${v.toFixed(1)}%`);
  const mobileTxtOpacity = useTransform(scrollYProgress, [0.25, 1], [0, 1]);
  const mobileTxtY       = useTransform(scrollYProgress, [0.25, 1], [18, 0]);

  return (
    <section
      ref={sectionRef}
      className="bg-spica-bg-section py-24 lg:py-32 overflow-hidden"
      aria-label="Sobre Silvana Fernández"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ════════════════════════ DESKTOP ════════════════════════════════ */}
        <div className="hidden lg:flex items-center gap-10 xl:gap-16">

          {/* Imagen: clip-path L → R */}
          <motion.div
            className="flex-shrink-0 w-[44%]"
            style={{ clipPath: imageClip }}
          >
            <div
              className="relative overflow-hidden rounded-[20px]"
              style={{ aspectRatio: "3/4" }}
            >
              <Image
                src="/images/silvanaperfil.png"
                alt="Silvana Fernández — creadora de Spica Terapias"
                fill
                priority
                quality={95}
                className="object-cover object-[50%_20%]"
                sizes="(max-width: 1280px) 44vw, 560px"
              />
            </div>
          </motion.div>

          {/* Texto: en sincronía con la imagen */}
          <motion.div
            className="flex-1 min-w-0"
            style={{ x: textX, opacity: textOpacity }}
          >
            <div className="mb-4">
              <SectionLabel>Sobre Silvana</SectionLabel>
            </div>
            <h3 className="font-serif text-3xl xl:text-4xl text-spica-text-primary leading-[1.2] tracking-tight mb-7">
              Profesora de Astrología,<br />
              Prof. y Licenciada en Filosofía y Terapeuta Holística.
            </h3>
            <div className="flex flex-col gap-4 mb-8">
              {BIO.map((para, i) => (
                <p
                  key={i}
                  className="font-sans text-base xl:text-lg text-spica-text-secondary leading-[1.6]"
                >
                  {para}
                </p>
              ))}
            </div>
            <p className="font-serif text-lg xl:text-xl text-spica-red italic">
              "YO ME PARÍ gracias a la Astrología."
            </p>
          </motion.div>
        </div>

        {/* ════════════════════════ MOBILE ═════════════════════════════════ */}
        <div className="flex lg:hidden flex-col items-center gap-8">

          {/* Imagen: crece 58 % → 100 % */}
          <motion.div
            className="overflow-hidden rounded-[20px] mx-auto"
            style={{ width: mobileWidth }}
          >
            <div className="relative" style={{ aspectRatio: "1/1" }}>
              <Image
                src="/images/silvanaperfil.png"
                alt="Silvana Fernández — creadora de Spica Terapias"
                fill
                priority
                quality={95}
                className="object-cover object-[50%_20%]"
                sizes="100vw"
              />
            </div>
          </motion.div>

          {/* Texto */}
          <motion.div
            className="w-full"
            style={{ opacity: mobileTxtOpacity, y: mobileTxtY }}
          >
            <div className="mb-3">
              <SectionLabel>Sobre Silvana</SectionLabel>
            </div>
            <h3 className="font-serif text-2xl text-spica-text-primary leading-[1.2] mb-4">
              Profesora de Astrología,<br />
              Prof. y Licenciada en Filosofía y Terapeuta Holística.
            </h3>
            <div className="flex flex-col gap-3">
              {BIO.map((para, i) => (
                <p
                  key={i}
                  className="font-sans text-sm text-spica-text-secondary leading-[1.6]"
                >
                  {para}
                </p>
              ))}
            </div>
            <p className="font-serif text-base text-spica-red italic mt-5">
              "YO ME PARÍ gracias a la Astrología."
            </p>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
