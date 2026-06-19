"use client";

import { useState, useEffect } from "react";

interface TypewriterTextProps {
  texts: string[];
  /** ms per character when typing. Default: 52 */
  typingSpeed?: number;
  /** ms per character when deleting. Default: 28 */
  deletingSpeed?: number;
  /** ms to hold after fully typed. Default: 2800 */
  pauseDuration?: number;
  className?: string;
}

/**
 * TypewriterText — escribe, pausa, borra y vuelve a empezar en loop.
 * Rotación entre múltiples textos si se pasa más de uno.
 * Cursor parpadeante via keyframe "blink" definido en globals.css.
 */
export default function TypewriterText({
  texts,
  typingSpeed = 52,
  deletingSpeed = 28,
  pauseDuration = 2800,
  className = "",
}: TypewriterTextProps) {
  const [displayText, setDisplayText] = useState("");
  const [textIdx, setTextIdx] = useState(0);
  const [phase, setPhase] = useState<"typing" | "pausing" | "deleting">("typing");

  useEffect(() => {
    const current = texts[textIdx] ?? "";

    if (phase === "typing") {
      if (displayText.length < current.length) {
        const id = setTimeout(
          () => setDisplayText(current.slice(0, displayText.length + 1)),
          typingSpeed
        );
        return () => clearTimeout(id);
      }
      const id = setTimeout(() => setPhase("pausing"), pauseDuration);
      return () => clearTimeout(id);
    }

    if (phase === "pausing") {
      const id = setTimeout(() => setPhase("deleting"), 200);
      return () => clearTimeout(id);
    }

    if (phase === "deleting") {
      if (displayText.length > 0) {
        const id = setTimeout(
          () => setDisplayText((t) => t.slice(0, -1)),
          deletingSpeed
        );
        return () => clearTimeout(id);
      }
      setTextIdx((i) => (i + 1) % texts.length);
      setPhase("typing");
    }
  }, [displayText, textIdx, phase, texts, typingSpeed, deletingSpeed, pauseDuration]);

  return (
    <span className={className}>
      {displayText}
      <span
        aria-hidden="true"
        className="inline-block w-[2px] h-[0.8em] bg-current align-middle ml-0.5 animate-[blink_1s_step-end_infinite]"
      />
    </span>
  );
}
