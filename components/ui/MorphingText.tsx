"use client";

import { useState, useEffect } from "react";

interface MorphingTextProps {
  texts: string[];
  className?: string;
  /** Duración del crossfade en segundos. Default: 1.2 */
  morphDuration?: number;
  /** Tiempo que cada texto permanece visible en segundos. Default: 2.8 */
  holdDuration?: number;
}

/**
 * MorphingText — crossfade CSS entre strings.
 * Dos spans alternados con CSS opacity transition.
 * Sin rAF, sin filter:blur — ligero para el compositor.
 */
export default function MorphingText({
  texts,
  className = "",
  morphDuration = 1.2,
  holdDuration = 2.8,
}: MorphingTextProps) {
  const [slotA, setSlotA] = useState(texts[0] ?? "");
  const [slotB, setSlotB] = useState(texts[1 % Math.max(texts.length, 1)] ?? "");
  const [showA, setShowA] = useState(true);

  useEffect(() => {
    if (texts.length < 2) return;

    let idx = 0;
    let isShowingA = true;
    let timer: ReturnType<typeof setTimeout>;

    function advance() {
      const nextIdx = (idx + 1) % texts.length;

      if (isShowingA) {
        // B está oculto — actualizar su contenido y luego mostrarlo
        setSlotB(texts[nextIdx]);
        requestAnimationFrame(() => setShowA(false));
      } else {
        // A está oculto — actualizar su contenido y luego mostrarlo
        setSlotA(texts[nextIdx]);
        requestAnimationFrame(() => setShowA(true));
      }

      // Después del crossfade, esperar el holdDuration y repetir
      timer = setTimeout(() => {
        idx = nextIdx;
        isShowingA = !isShowingA;
        timer = setTimeout(advance, holdDuration * 1000);
      }, morphDuration * 1000);
    }

    timer = setTimeout(advance, holdDuration * 1000);
    return () => clearTimeout(timer);
  }, [texts, morphDuration, holdDuration]);

  const longestText = texts.reduce((acc, t) => (t.length > acc.length ? t : acc), "");
  const trans = `opacity ${morphDuration}s ease-in-out`;

  return (
    <span className={`relative inline-block w-full ${className}`}>
      {/* Spacer invisible — fija las dimensiones del contenedor */}
      <span className="invisible select-none pointer-events-none" aria-hidden>
        {longestText}
      </span>

      <span
        className="absolute top-0 left-0 right-0"
        style={{ opacity: showA ? 1 : 0, transition: trans }}
        aria-live="polite"
      >
        {slotA}
      </span>

      <span
        className="absolute top-0 left-0 right-0"
        style={{ opacity: showA ? 0 : 1, transition: trans }}
        aria-hidden
      >
        {slotB}
      </span>
    </span>
  );
}
