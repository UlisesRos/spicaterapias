"use client";

import { motion } from "framer-motion";
import { Award, Heart, Globe } from "lucide-react";
import { staggerContainer, fadeInUp } from "@/lib/animations";

const ITEMS = [
  {
    icon: Award,
    text: "+7 años de experiencia",
    sub: "acompañando procesos individuales",
  },
  {
    icon: Heart,
    text: "Sesiones personalizadas",
    sub: "cada proceso es único",
  },
  {
    icon: Globe,
    text: "Online y presencial",
    sub: "Argentina y el mundo",
  },
];

export default function ProofStrip() {
  return (
    <section className="bg-spica-bg-section border-y border-spica-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-4"
        >
          {ITEMS.map(({ icon: Icon, text, sub }) => (
            <motion.div
              key={text}
              variants={fadeInUp}
              className="flex items-center gap-4 sm:justify-center"
            >
              <div className="w-10 h-10 rounded-full bg-spica-accent-warm/20 flex items-center justify-center flex-shrink-0">
                <Icon className="w-5 h-5 text-spica-accent-warm" />
              </div>
              <div>
                <p className="font-sans text-sm font-medium text-spica-text-primary">
                  {text}
                </p>
                <p className="font-sans text-xs text-spica-text-muted">{sub}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
