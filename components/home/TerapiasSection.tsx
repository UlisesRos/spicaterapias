"use client";

import { motion } from "framer-motion";
import { Sparkles, Moon, Dna, ArrowRight } from "lucide-react";
import { staggerContainer, fadeInUp, fadeInLeft, fadeInRight } from "@/lib/animations";
import SectionLabel from "@/components/ui/SectionLabel";

const WHATSAPP_URL = "https://wa.me/5493416870630?text=Hola%20Silvana%2C%20te%20escribo%20desde%20la%20web%20de%20Spica%20Terapias%20y%20quisiera%20recibir%20m%C3%A1s%20informaci%C3%B3n.";

const TERAPIAS = [
  {
    icon: Sparkles,
    title: "Tarot Terapéutico",
    description:
      "Obtené claridad sobre lo que estás viviendo y herramientas para tomar decisiones con más conciencia.",
    variants: fadeInLeft,
  },
  {
    icon: Moon,
    title: "Carta Astral",
    description:
      "Conocé tu carta astral y entendé profundamente tu energía para tomar decisiones más claras y conscientes.",
    variants: fadeInUp,
  },
  {
    icon: Dna,
    title: "Biodecodificación",
    description:
      "Explorá el origen emocional de lo que te pasa y comprendé tus patrones para transformarlos con más conciencia.",
    variants: fadeInRight,
  },
];

export default function TerapiasSection() {
  return (
    <section className="bg-spica-bg-base py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="mb-16 max-w-2xl"
        >
          <motion.div variants={fadeInUp} className="mb-3">
            <SectionLabel>Lo que ofrezco</SectionLabel>
          </motion.div>
          <motion.h2
            variants={fadeInUp}
            className="font-serif text-4xl lg:text-5xl text-spica-text-primary leading-[1.2] tracking-tight mb-5"
          >
            Terapias para acompañar tu proceso.
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="font-sans text-lg text-spica-text-secondary leading-[1.55]"
          >
            Cada persona llega con una historia única. Las herramientas se
            adaptan a vos.
          </motion.p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {TERAPIAS.map(({ icon: Icon, title, description, variants }) => (
            <motion.div
              key={title}
              variants={variants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="group bg-spica-bg-card border border-spica-border rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <div className="w-12 h-12 rounded-full bg-spica-accent-warm/15 flex items-center justify-center mb-6">
                <Icon className="w-6 h-6 text-spica-accent-warm" />
              </div>
              <h3 className="font-serif text-2xl text-spica-text-primary mb-3 leading-snug">
                {title}
              </h3>
              <p className="font-sans text-base text-spica-text-secondary leading-[1.55] mb-6">
                {description}
              </p>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-sans text-sm font-medium text-spica-text-secondary group-hover:text-spica-red transition-colors duration-200"
              >
                Saber más
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
