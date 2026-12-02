"use client";

import { motion, useReducedMotion } from "framer-motion";

/** Anillo de progreso que se completa al aparecer. */
export default function ProgressRing({
  value,
  size = 56,
  stroke = 3,
  tone = "light",
  children,
}: {
  value: number; // 0..1
  size?: number;
  stroke?: number;
  tone?: "light" | "dark";
  children?: React.ReactNode;
}) {
  const reduce = useReducedMotion();
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const v = Math.max(0, Math.min(1, value));

  return (
    <span className="relative inline-grid place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          strokeWidth={stroke}
          fill="none"
          className={tone === "dark" ? "stroke-white/15" : "stroke-spica-border"}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
          className="stroke-spica-red"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          animate={{ strokeDashoffset: c * (1 - v) }}
          transition={reduce ? { duration: 0 } : { duration: 1.2, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
          style={{ opacity: v === 0 ? 0 : 1 }}
        />
      </svg>
      {children && <span className="absolute inset-0 grid place-items-center">{children}</span>}
    </span>
  );
}
