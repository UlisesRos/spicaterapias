"use client";

import { useInView } from "@/lib/useInView";

const QUOTE = "Cuando empezás a comprenderte, todo empieza a ordenarse.";

export default function QuoteSection() {
  const [ref, inView] = useInView("-80px 0px");

  return (
    <section className="bg-spica-bg-base py-28 lg:py-40">
      <div ref={ref} className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

        <div aria-label={`Cita: ${QUOTE} — Silvana, Spica Terapias`} className="mb-8">
          <span
            className="block font-serif text-8xl text-spica-accent-warm/30 leading-none mb-2 select-none"
            aria-hidden="true"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? "none" : "translateY(16px)",
              transition: "opacity 0.7s ease 0ms, transform 0.7s ease 0ms",
            }}
          >
            &ldquo;
          </span>

          <h2
            className="font-serif italic text-4xl md:text-5xl lg:text-[3.25rem] text-spica-text-primary leading-[1.25] tracking-tight"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? "none" : "translateY(16px)",
              transition: "opacity 0.7s ease 80ms, transform 0.7s ease 80ms",
            }}
          >
            {QUOTE}
          </h2>
        </div>

        <p
          className="font-sans text-sm text-spica-text-muted tracking-wide"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "none" : "translateY(16px)",
            transition: "opacity 0.6s ease 220ms, transform 0.6s ease 220ms",
          }}
        >
          — Silvana, Spica Terapias
        </p>
      </div>
    </section>
  );
}
