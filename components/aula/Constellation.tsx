"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * Virgo estilizada con Spica (α Virginis) como estrella principal.
 * Decorativa: las líneas se trazan una sola vez al montar y las estrellas
 * titilan en CSS (fuera del hilo principal). Con movimiento reducido se
 * muestra estática.
 */

const STARS = [
  { id: "spica", x: 302, y: 232, r: 4.2 },
  { x: 252, y: 176, r: 2.4 },
  { x: 203, y: 150, r: 2.8 },
  { x: 150, y: 112, r: 2.2 },
  { x: 96, y: 82, r: 2.6 },
  { x: 214, y: 86, r: 2 },
  { x: 268, y: 58, r: 2.3 },
  { x: 132, y: 176, r: 1.9 },
  { x: 72, y: 204, r: 2.1 },
  { x: 346, y: 140, r: 2 },
] as const;

const LINES: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 4], [2, 5], [5, 6], [3, 7], [7, 8], [1, 9],
];

// Polvo de estrellas determinístico (mismo dibujo en servidor y cliente).
function dust(count: number) {
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  return Array.from({ length: count }, () => ({
    x: rnd() * 400,
    y: rnd() * 300,
    r: 0.4 + rnd() * 0.9,
    dur: 3 + rnd() * 5,
    delay: rnd() * 6,
    min: 0.1 + rnd() * 0.3,
  }));
}
const DUST = dust(46);

export default function Constellation({
  className = "",
  label = false,
  drawOnView = false,
}: {
  className?: string;
  label?: boolean;
  /** Trazar las líneas al entrar en pantalla (para secciones bajo el pliegue). */
  drawOnView?: boolean;
}) {
  const reduce = useReducedMotion();
  const play = (target: Record<string, number>) =>
    drawOnView
      ? { whileInView: target, viewport: { once: true, margin: "-80px" } }
      : { animate: target };

  return (
    <svg
      viewBox="0 0 400 300"
      className={className}
      aria-hidden="true"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <radialGradient id="spica-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#ffd9c2" stopOpacity="0.9" />
          <stop offset="35%" stopColor="#e3392a" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#e3392a" stopOpacity="0" />
        </radialGradient>
      </defs>

      {DUST.map((d, i) => (
        <circle
          key={i}
          cx={d.x}
          cy={d.y}
          r={d.r}
          fill="var(--color-spica-star)"
          className="aula-star"
          style={
            {
              "--star-dur": `${d.dur}s`,
              "--star-delay": `${d.delay}s`,
              "--star-min": d.min,
            } as React.CSSProperties
          }
        />
      ))}

      {LINES.map(([a, b], i) => (
        <motion.line
          key={`${a}-${b}`}
          x1={STARS[a].x}
          y1={STARS[a].y}
          x2={STARS[b].x}
          y2={STARS[b].y}
          stroke="var(--color-spica-star)"
          strokeOpacity={0.28}
          strokeWidth={0.8}
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          {...play({ pathLength: 1, opacity: 1 })}
          transition={reduce ? { duration: 0 } : { duration: 1.1, delay: 0.35 + i * 0.14, ease: [0.23, 1, 0.32, 1] }}
        />
      ))}

      <circle cx={STARS[0].x} cy={STARS[0].y} r={38} fill="url(#spica-glow)" />

      {STARS.map((s, i) => (
        <motion.circle
          key={i}
          cx={s.x}
          cy={s.y}
          r={s.r}
          fill={i === 0 ? "#fff3e6" : "var(--color-spica-star)"}
          initial={{ opacity: 0, scale: 0.6 }}
          {...play({ opacity: i === 0 ? 1 : 0.85, scale: 1 })}
          transition={reduce ? { duration: 0 } : { duration: 0.8, delay: 0.15 + i * 0.08, ease: [0.23, 1, 0.32, 1] }}
          style={{ transformOrigin: `${s.x}px ${s.y}px` }}
        />
      ))}

      {label && (
        <motion.text
          x={STARS[0].x + 12}
          y={STARS[0].y + 22}
          fill="var(--color-spica-star)"
          fillOpacity={0.55}
          fontSize="9"
          letterSpacing="2.4"
          style={{ fontFamily: "var(--font-questrial), system-ui, sans-serif" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={reduce ? { duration: 0 } : { duration: 1, delay: 1.8 }}
        >
          SPICA
        </motion.text>
      )}
    </svg>
  );
}
