"use client";

import { motion } from "framer-motion";
import SectionLabel from "@/components/ui/SectionLabel";
import { staggerContainer, fadeInUp } from "@/lib/animations";

const DISCIPLINES = [
  "Astrología Clásica",
  "Psicología Astrológica Método Huber",
  "Biodecodificación Integral",
  "Tarot Terapéutico",
  "Reiki Usui",
  "Barras de Access",
  "Terapia Floral",
];

export default function SobreSpicaSection() {
  return (
    <section className="bg-spica-bg-section py-20 lg:py-28 px-4">
      <motion.div
        className="max-w-3xl mx-auto"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
      >
        {/* Label */}
        <motion.div variants={fadeInUp} className="mb-4">
          <SectionLabel>El espacio</SectionLabel>
        </motion.div>

        {/* Founding paragraph */}
        <motion.p
          variants={fadeInUp}
          className="font-sans text-lg text-spica-text-secondary leading-[1.6] mb-8"
        >
          Spica Terapias es un{" "}
          <strong className="text-spica-text-primary font-medium">
            Espacio de Desarrollo Integral y Terapias Holísticas Complementarias
          </strong>
          . Fue creado el 11 de Marzo de 2018.
        </motion.p>

        {/* Name origin — pull quote */}
        <motion.blockquote
          variants={fadeInUp}
          className="relative my-10 pl-6 border-l-2 border-spica-red"
        >
          <p className="font-serif text-xl lg:text-[1.45rem] text-spica-text-primary leading-[1.6] italic">
            Su nombre representa una estrella:{" "}
            <span className="not-italic font-medium">Spica</span>, la más
            brillante de la constelación de Virgo. Ubicada en la mano izquierda
            de la Virgen, simboliza{" "}
            <span className="text-spica-text-secondary">
              "la espiga de trigo dorado que sostiene el fruto de la cosecha,
              brillante como el oro y listo para ser repartido."
            </span>
          </p>
        </motion.blockquote>

        {/* Mission paragraph */}
        <motion.p
          variants={fadeInUp}
          className="font-sans text-lg text-spica-text-secondary leading-[1.6] mb-6"
        >
          Es un Espacio que surge del deseo de compartir y transmitir las
          enseñanzas aprendidas gracias a la transformación personal, para hacer
          de la Vida un recorrido amoroso, rico y nutritivo — si nuestro caminar
          es acompañado del Saber que acumula la humanidad sin prejuicios y
          respetando las múltiples maneras de Ser, Hacer y Sentir.
        </motion.p>

        {/* Values paragraph */}
        <motion.p
          variants={fadeInUp}
          className="font-sans text-lg text-spica-text-secondary leading-[1.6] mb-6"
        >
          Pretende formar seres empáticos y responsables del acompañamiento y
          cuidado de lxs otrxs, y apuesta a la formación permanente de sus
          integrantes, conscientes de que quien llega por necesidad trae
          desafíos y experiencias de crecimiento mutuo.
        </motion.p>

        {/* Holism paragraph */}
        <motion.p
          variants={fadeInUp}
          className="font-sans text-lg text-spica-text-secondary leading-[1.6] mb-12"
        >
          Abordamos las formaciones, talleres y sesiones desde una mirada
          Holística, entendiendo al Ser como una Totalidad:{" "}
          <strong className="text-spica-text-primary font-medium">
            Cuerpo · Mente · Emoción · Alma · Ambiente
          </strong>
          . Unidad indiscernible que surge de pensarnos parte de una familia
          personal y una familia mayor, unida al linaje, lo transgeneracional y
          lo filogenético.
        </motion.p>

        {/* Disciplines */}
        <motion.div variants={fadeInUp}>
          <p className="font-sans text-xs uppercase tracking-widest text-spica-text-muted mb-5">
            Disciplinas
          </p>
          <div className="flex flex-wrap gap-2">
            {DISCIPLINES.map((discipline) => (
              <span
                key={discipline}
                className="font-sans text-sm text-spica-text-secondary bg-spica-bg-card border border-spica-border px-4 py-2 rounded-full"
              >
                {discipline}
              </span>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
