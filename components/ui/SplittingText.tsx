"use client";

/**
 * SplittingText — animación caracter por caracter de DERECHA a IZQUIERDA.
 *
 * Técnica: staggerChildren con staggerDirection: -1 hace que el último hijo
 * (char más a la derecha) sea el primero en aparecer, creando el barrido RTL.
 *
 * Skills aplicados: ui-animation (decision-framework, contextual-animations)
 * + animation-designer (stagger pattern)
 */

import { motion } from "framer-motion";

interface SplittingTextProps {
  text: string;
  /** Retraso en segundos antes de iniciar la animación */
  delay?: number;
  className?: string;
}

const charVariants = {
  hidden: {
    opacity: 0,
    x: 10,
    filter: "blur(4px)",
  },
  visible: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.32,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export function SplittingText({ text, delay = 0, className }: SplittingTextProps) {
  const chars = text.split("");

  return (
    <motion.span
      className={`inline ${className ?? ""}`}
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.022,
            staggerDirection: -1, // ← RTL: el último char anima primero
            delayChildren: delay,
          },
        },
      }}
    >
      {chars.map((char, i) => (
        <motion.span
          key={i}
          variants={charVariants}
          style={{ display: "inline-block" }}
        >
          {/* Preservar espacios como non-breaking para que no colapsen */}
          {char === " " ? " " : char}
        </motion.span>
      ))}
    </motion.span>
  );
}
