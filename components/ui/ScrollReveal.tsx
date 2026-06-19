"use client";

import { motion, type TargetAndTransition } from "framer-motion";
import { ReactNode } from "react";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "right" | "none";
  duration?: number;
}

type AnimState = {
  opacity: number;
  y?: number;
  x?: number;
};

const INITIAL: Record<NonNullable<ScrollRevealProps["direction"]>, AnimState> = {
  up: { opacity: 0, y: 36 },
  left: { opacity: 0, x: -36 },
  right: { opacity: 0, x: 36 },
  none: { opacity: 0 },
};

const VISIBLE: Record<NonNullable<ScrollRevealProps["direction"]>, TargetAndTransition> = {
  up: { opacity: 1, y: 0 },
  left: { opacity: 1, x: 0 },
  right: { opacity: 1, x: 0 },
  none: { opacity: 1 },
};

/**
 * ScrollReveal — wrapper de Framer Motion whileInView.
 * Aplica fadeIn + translateY/X al entrar en viewport (once: true).
 */
export default function ScrollReveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
  duration = 0.7,
}: ScrollRevealProps) {
  return (
    <motion.div
      className={className}
      initial={INITIAL[direction]}
      whileInView={VISIBLE[direction]}
      viewport={{ once: true, margin: "-60px 0px" }}
      transition={{
        duration,
        delay,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
    >
      {children}
    </motion.div>
  );
}
