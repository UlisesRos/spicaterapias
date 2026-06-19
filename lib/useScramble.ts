"use client";

import { useState, useRef, useCallback, useEffect } from "react";

const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%&*?+";

/**
 * useScramble — efecto encode/decode sobre un string.
 * Cada carácter cicla por caracteres aleatorios antes de asentarse,
 * de izquierda a derecha.
 *
 * @param text — texto original a mostrar
 * @returns { display, start, stop }
 */
export function useScramble(text: string) {
  const [display, setDisplay] = useState(text);
  const frameRef = useRef<number | null>(null);
  const iterRef = useRef(0);

  const start = useCallback(() => {
    if (frameRef.current) cancelAnimationFrame(frameRef.current);
    iterRef.current = 0;

    const tick = () => {
      setDisplay(
        text
          .split("")
          .map((char, i) => {
            if (char === " ") return " ";
            // El carácter se asienta cuando la iteración supera su índice
            if (iterRef.current > i) return char;
            return SCRAMBLE_CHARS[
              Math.floor(Math.random() * SCRAMBLE_CHARS.length)
            ];
          })
          .join("")
      );

      iterRef.current += 0.4;

      if (iterRef.current < text.length) {
        frameRef.current = requestAnimationFrame(tick);
      } else {
        setDisplay(text);
        frameRef.current = null;
      }
    };

    frameRef.current = requestAnimationFrame(tick);
  }, [text]);

  const stop = useCallback(() => {
    if (frameRef.current) {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }
    setDisplay(text);
    iterRef.current = 0;
  }, [text]);

  useEffect(() => {
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, []);

  return { display, start, stop };
}
