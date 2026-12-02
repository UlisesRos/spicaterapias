"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, Play, FileText, KeyRound } from "lucide-react";
import Constellation from "@/components/aula/Constellation";
import { getWaAulaUrl } from "@/lib/whatsapp";

const EASE = [0.23, 1, 0.32, 1] as const;

const CLASES = [
  { n: "01", estado: "vista" },
  { n: "02", estado: "vista" },
  { n: "03", estado: "nueva" },
  { n: "04", estado: "proxima" },
] as const;

const PILARES = [
  {
    icon: Play,
    titulo: "Cada encuentro, grabado",
    texto: "Las clases se suben una por una a medida que se dan. Si te sumás más tarde, tenés todas las anteriores esperándote.",
  },
  {
    icon: FileText,
    titulo: "Video y teoría juntos",
    texto: "Cada clase trae su video y el material teórico en PDF o texto, para leer, descargar y repasar.",
  },
  {
    icon: KeyRound,
    titulo: "Tu cuenta personal",
    texto: "Creás tu propia contraseña con el enlace que te envía Silvana. El acceso es tuyo y se usa en un dispositivo a la vez.",
  },
];

export default function AulaVirtualSection() {
  const reduce = useReducedMotion();
  const rise = (delay: number) => ({
    initial: { opacity: 0, transform: "translateY(18px)" },
    whileInView: { opacity: 1, transform: "translateY(0px)" },
    viewport: { once: true, margin: "-80px" },
    transition: reduce ? { duration: 0 } : { duration: 0.8, delay, ease: EASE },
  });

  return (
    <section
      id="aula-virtual"
      aria-labelledby="aula-virtual-titulo"
      className="relative isolate overflow-hidden bg-spica-night text-spica-star"
    >
      <Constellation
        drawOnView
        className="absolute inset-y-0 right-[-30%] -z-10 h-full w-[140%] opacity-25 lg:right-[-4%] lg:w-[62%] lg:opacity-70"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,var(--color-spica-night)_0%,rgba(30,23,18,0.82)_45%,rgba(30,23,18,0.2)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(60%_80%_at_0%_100%,rgba(227,57,42,0.18),transparent_65%)]"
      />

      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
        <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          {/* ── Texto ─────────────────────────────────────────── */}
          <div>
            <motion.span
              {...rise(0)}
              className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-widest text-spica-star/55"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-spica-red" aria-hidden="true" />
              Aula virtual
            </motion.span>

            <motion.h2
              id="aula-virtual-titulo"
              {...rise(0.08)}
              className="aula-balance mt-5 max-w-xl font-serif text-[clamp(2.5rem,5.4vw,4rem)] leading-[1.05] tracking-[-0.015em]"
            >
              Tus clases, <span className="italic text-[#f3b9a6]">siempre a mano</span>.
            </motion.h2>

            <motion.p
              {...rise(0.16)}
              className="aula-pretty mt-6 max-w-lg font-sans text-lg leading-[1.6] text-spica-star/70"
            >
              Los cursos de Spica se viven presencial y online, y quedan guardados en el aula: un
              espacio propio para ver cada encuentro grabado, leer la teoría y avanzar a tu ritmo.
            </motion.p>

            <motion.div {...rise(0.24)} className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link
                href="/aula"
                className="aula-press group inline-flex items-center gap-2.5 rounded-full bg-spica-red px-7 py-3.5 font-sans text-sm font-medium text-white hover:bg-spica-red-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-spica-star"
              >
                Ingresar al aula
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
              <a
                href={getWaAulaUrl("quiero inscribirme a un curso")}
                target="_blank"
                rel="noopener noreferrer"
                className="font-sans text-sm text-spica-star/65 underline decoration-spica-star/25 underline-offset-4 transition-colors duration-200 hover:text-spica-star hover:decoration-spica-star/60"
              >
                ¿Todavía no tenés acceso? Escribile a Silvana
              </a>
            </motion.div>
          </div>

          {/* ── Vista previa del aula ─────────────────────────── */}
          <motion.div
            {...rise(0.2)}
            aria-hidden="true"
            className="relative mx-auto w-full max-w-md lg:mx-0 lg:justify-self-end"
          >
            <div className="rounded-[1.75rem] bg-white/[0.04] p-1.5 ring-1 ring-white/10 backdrop-blur-sm">
              <div className="rounded-[1.4rem] bg-spica-night-soft/90 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] sm:p-7">
                <div className="flex items-center justify-between">
                  <p className="font-sans text-[11px] uppercase tracking-widest text-spica-star/45">
                    Intensivo de verano
                  </p>
                  <p className="font-sans text-[11px] tabular-nums text-spica-star/45">2 de 4 vistas</p>
                </div>
                <p className="mt-2 font-serif text-2xl leading-tight">Clases del curso</p>

                <div className="mt-4 h-1 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    className="h-full origin-left rounded-full bg-spica-red"
                    initial={{ transform: "scaleX(0)" }}
                    whileInView={{ transform: "scaleX(0.5)" }}
                    viewport={{ once: true }}
                    transition={reduce ? { duration: 0 } : { duration: 1.2, delay: 0.6, ease: EASE }}
                  />
                </div>

                <ol className="relative mt-6 space-y-2.5">
                  <span className="absolute bottom-6 left-[19px] top-6 w-px bg-white/10" />
                  {CLASES.map((c, i) => (
                    <motion.li
                      key={c.n}
                      initial={{ opacity: 0, transform: "translateY(8px)" }}
                      whileInView={{ opacity: 1, transform: "translateY(0px)" }}
                      viewport={{ once: true }}
                      transition={reduce ? { duration: 0 } : { duration: 0.6, delay: 0.45 + i * 0.07, ease: EASE }}
                      className={`relative flex items-center gap-4 rounded-2xl px-2 py-2.5 ${
                        c.estado === "nueva" ? "bg-white/[0.06] ring-1 ring-white/10" : ""
                      }`}
                    >
                      <span
                        className={`relative grid h-[22px] w-[22px] shrink-0 place-items-center rounded-full ml-[8px] ${
                          c.estado === "vista"
                            ? "bg-spica-star/85 text-spica-night"
                            : c.estado === "nueva"
                            ? "bg-spica-red text-white"
                            : "border border-dashed border-white/25 bg-spica-night-soft"
                        }`}
                      >
                        {c.estado === "vista" && <Check className="h-3 w-3" strokeWidth={3} />}
                        {c.estado === "nueva" && (
                          <>
                            <span className="aula-node-halo absolute inset-0 rounded-full" />
                            <Play className="h-2.5 w-2.5 fill-current" />
                          </>
                        )}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p
                          className={`font-sans text-sm ${
                            c.estado === "proxima" ? "text-spica-star/40" : "text-spica-star/90"
                          }`}
                        >
                          Clase {c.n}
                        </p>
                        <p className="mt-0.5 font-sans text-xs text-spica-star/40">
                          {c.estado === "proxima" ? "Se sube después del encuentro" : "Video · Teoría en PDF"}
                        </p>
                      </div>
                      {c.estado === "nueva" && (
                        <span className="mr-2 rounded-full bg-spica-red/15 px-2.5 py-1 font-sans text-[11px] text-[#f3b9a6]">
                          Nueva
                        </span>
                      )}
                    </motion.li>
                  ))}
                </ol>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ── Pilares ─────────────────────────────────────────── */}
        <ul className="mt-20 grid gap-10 border-t border-white/10 pt-12 sm:grid-cols-3 sm:gap-8 lg:mt-24">
          {PILARES.map(({ icon: Icon, titulo, texto }, i) => (
            <motion.li key={titulo} {...rise(0.1 + i * 0.07)}>
              <Icon className="h-5 w-5 text-[#f3b9a6]" strokeWidth={1.6} aria-hidden="true" />
              <h3 className="mt-4 font-serif text-xl leading-snug">{titulo}</h3>
              <p className="aula-pretty mt-2 max-w-xs font-sans text-[15px] leading-relaxed text-spica-star/60">
                {texto}
              </p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
