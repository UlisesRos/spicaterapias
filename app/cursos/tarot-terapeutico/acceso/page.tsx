"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Loader2 } from "lucide-react";

const schema = z.object({
  email: z.string().email("Ingresá un email válido"),
  password: z.string().min(1, "Ingresá tu contraseña"),
});

type FormData = z.infer<typeof schema>;

export default function AccesoPage() {
  const router = useRouter();
  const [serverError, setServerError] = useState("");
  const [aviso, setAviso] = useState("");

  useEffect(() => {
    const motivo = new URLSearchParams(window.location.search).get("motivo");
    if (motivo === "sesion") {
      setAviso(
        "Tu sesión se cerró porque se inició en otro dispositivo. Volvé a ingresar para continuar."
      );
    }
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  async function onSubmit(values: FormData) {
    setServerError("");
    const res = await fetch("/api/curso/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });

    if (res.ok) {
      router.push("/cursos/tarot-terapeutico/aula");
      router.refresh();
    } else {
      const data = await res.json().catch(() => ({}));
      setServerError(data.error ?? "No pudimos iniciar sesión. Intentá de nuevo.");
    }
  }

  return (
    <main className="relative min-h-[100dvh] flex items-center justify-center bg-spica-bg-base px-5 pt-28 pb-16 overflow-hidden">
      {/* Glow violeta sutil de fondo */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(80% 55% at 50% 0%, rgba(227,57,42,0.08) 0%, rgba(250,247,242,0) 60%)",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="relative w-full max-w-md"
      >
        {/* Encabezado */}
        <div className="text-center mb-8">
          <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-spica-red/[0.08] mb-5">
            <Sparkles className="w-5 h-5 text-spica-red" aria-hidden="true" />
          </span>
          <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-spica-text-muted mb-2">
            Aula · Tarot Terapéutico
          </p>
          <h1 className="font-serif text-4xl text-spica-text-primary leading-tight">
            Bienvenida de nuevo.
          </h1>
        </div>

        {/* Aviso de sesión cerrada en otro dispositivo */}
        {aviso && (
          <motion.p
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-5 font-sans text-sm text-spica-text-secondary bg-spica-bg-section border border-spica-border px-4 py-3 rounded-xl text-center leading-relaxed"
          >
            {aviso}
          </motion.p>
        )}

        {/* Card double-bezel */}
        <div className="rounded-[1.75rem] bg-spica-bg-section/70 ring-1 ring-spica-border p-2">
          <div className="rounded-[1.4rem] bg-spica-bg-card p-8 shadow-[0_10px_40px_-20px_rgba(52,28,9,0.25)]">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
              <div>
                <label
                  htmlFor="email"
                  className="block font-sans text-sm font-medium text-spica-text-primary mb-1.5"
                >
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  autoFocus
                  {...register("email")}
                  className="w-full px-4 py-3 rounded-xl border border-spica-border bg-spica-bg-base font-sans text-[15px] text-spica-text-primary placeholder:text-spica-text-muted/70 focus:outline-none focus:ring-2 focus:ring-spica-red/40 focus:border-transparent transition-shadow"
                  placeholder="tu@email.com"
                />
                {errors.email && (
                  <p className="mt-1.5 font-sans text-xs text-spica-red">{errors.email.message}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="block font-sans text-sm font-medium text-spica-text-primary mb-1.5"
                >
                  Contraseña
                </label>
                <input
                  id="password"
                  type="password"
                  autoComplete="current-password"
                  {...register("password")}
                  className="w-full px-4 py-3 rounded-xl border border-spica-border bg-spica-bg-base font-sans text-[15px] text-spica-text-primary placeholder:text-spica-text-muted/70 focus:outline-none focus:ring-2 focus:ring-spica-red/40 focus:border-transparent transition-shadow"
                  placeholder="••••••••"
                />
                {errors.password && (
                  <p className="mt-1.5 font-sans text-xs text-spica-red">{errors.password.message}</p>
                )}
              </div>

              {serverError && (
                <motion.p
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="font-sans text-sm text-spica-red bg-spica-red/[0.07] px-4 py-2.5 rounded-xl"
                >
                  {serverError}
                </motion.p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="group w-full inline-flex items-center justify-center gap-2 bg-spica-red hover:bg-spica-red-hover text-white font-sans font-medium text-sm py-3.5 rounded-xl transition-colors duration-200 active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    Ingresando…
                  </>
                ) : (
                  <>
                    Ingresar al aula
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" aria-hidden="true" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Inscripción */}
        <p className="text-center font-sans text-sm text-spica-text-muted mt-7">
          ¿Todavía no tenés acceso?{" "}
          <Link
            href="/cursos/tarot-terapeutico"
            className="text-spica-text-primary font-medium underline decoration-spica-border underline-offset-4 hover:decoration-spica-red transition-colors"
          >
            Inscribite acá
          </Link>
        </p>
      </motion.div>
    </main>
  );
}
