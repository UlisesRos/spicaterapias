"use client";

import { motion } from "framer-motion";
import { staggerContainer, fadeInUp } from "@/lib/animations";

const WHATSAPP_URL = "https://wa.me/5493416870630?text=Hola%20Silvana%2C%20te%20escribo%20desde%20la%20web%20de%20Spica%20Terapias%20y%20quisiera%20recibir%20m%C3%A1s%20informaci%C3%B3n.";
const EMAIL = "spica.terapiascomplementarias@gmail.com";

export default function CtaFinal() {
  return (
    <section className="bg-spica-red py-24 lg:py-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="flex flex-col items-center gap-7"
        >
          <motion.h2
            variants={fadeInUp}
            className="font-serif text-4xl md:text-5xl lg:text-[3.25rem] text-spica-text-inverse leading-[1.2] tracking-tight"
          >
            ¿Empezamos a transitar el camino hacia tu bienestar?
          </motion.h2>

          <motion.p
            variants={fadeInUp}
            className="font-sans text-lg text-white/85 leading-[1.55] max-w-xl"
          >
            Reservá tu sesión individual y empecemos a trabajar juntos. Online o
            presencial — Argentina y el mundo.
          </motion.p>

          <motion.div variants={fadeInUp}>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-white text-spica-red font-sans font-medium px-8 py-4 rounded-xl hover:bg-spica-bg-section transition-colors duration-200 text-base shadow-lg"
            >
              Reservar por WhatsApp
            </a>
          </motion.div>

          <motion.p
            variants={fadeInUp}
            className="font-sans text-sm text-white/60"
          >
            También podés escribirnos a{" "}
            <a
              href={`mailto:${EMAIL}`}
              className="text-white/80 hover:text-white underline underline-offset-2 transition-colors duration-200 break-all"
            >
              {EMAIL}
            </a>
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
