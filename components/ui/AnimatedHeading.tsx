"use client";

/**
 * AnimatedHeading — MorphingText por caracteres.
 *
 * Entrada (izq → der): cada char sube desde abajo con blur, escalonado.
 * Salida  (der → izq): cada char sube y desvanece en orden inverso.
 * El cruce entrada/salida crea la ilusión de "morphing".
 *
 * Skills aplicados:
 *  - ui-animation: solo se animan transform + opacity + filter (≤ 20px blur).
 *    Easing [0.22, 1, 0.36, 1] = "enter curve". Exit usa easeIn (más rápido).
 *  - animation-designer: stagger 0.018s por char; exit más rápido que entrada
 *    (regla: salida < entrada para sensación de respuesta inmediata).
 *  - css-animations: animación solo sobre transform / opacity / filter,
 *    nunca sobre propiedades de layout.
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* ─── Frases que van a rotar ──────────────────────────────────────── */
const FRASES = [
  "Entendé lo que te pasa. Transformá lo que sentís.",
  "Conocete. Sanate. Transformate.",
];

/** Tiempo que cada frase permanece visible (ms) */
const DISPLAY_DURATION = 4200;

/* ─── Helpers ─────────────────────────────────────────────────────── */
interface CharData {
  char: string;
  globalIndex: number;
}

/**
 * Divide el texto en palabras → chars y asigna un índice global secuencial.
 * El índice global controla el delay de stagger per-char.
 */
function prepareChars(text: string): { words: CharData[][]; total: number } {
  let globalIndex = 0;
  const words = text.split(" ").map((word) =>
    word.split("").map((char) => ({ char, globalIndex: globalIndex++ }))
  );
  return { words, total: globalIndex };
}

/* ─── Componente ──────────────────────────────────────────────────── */
export default function AnimatedHeading() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(
      () => setIndex((i) => (i + 1) % FRASES.length),
      DISPLAY_DURATION + 1000
    );
    return () => clearInterval(timer);
  }, []);

  const { words, total } = prepareChars(FRASES[index]);

  return (
    <AnimatePresence mode="wait">
      <motion.h1
        key={index}
        className="font-serif text-5xl md:text-6xl xl:text-7xl leading-[1.1] tracking-tight text-spica-text-primary"
      >
        {words.map((chars, wi) => (
          /* Cada palabra ocupa su bloque inline para no romper en medio */
          <span key={wi} className="inline-block mr-[0.28em]">
            {chars.map(({ char, globalIndex }) => (
              <motion.span
                key={globalIndex}
                className="inline-block"
                initial={{
                  opacity: 0,
                  y: 28,
                  filter: "blur(10px)",
                  scale: 0.88,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  filter: "blur(0px)",
                  scale: 1,
                  transition: {
                    duration: 0.55,
                    /* Izq → Der: delay crece con el índice */
                    delay: 0.75 + globalIndex * 0.018,
                    ease: [0.22, 1, 0.36, 1],
                  },
                }}
                exit={{
                  opacity: 0,
                  y: -14,
                  filter: "blur(6px)",
                  scale: 0.93,
                  transition: {
                    duration: 0.26,
                    /* Der → Izq: delay crece para los primeros chars */
                    delay: (total - 1 - globalIndex) * 0.011,
                    ease: "easeIn",
                  },
                }}
              >
                {char}
              </motion.span>
            ))}
          </span>
        ))}
      </motion.h1>
    </AnimatePresence>
  );
}
