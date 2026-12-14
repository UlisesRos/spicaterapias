"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AuthHeading, Field, FormMessage, SubmitButton } from "./AuthForm";

export default function LoginForm({ next, motivo }: { next: string; motivo: string | null }) {
  // Despierta el servidor mientras la persona escribe: el ingreso no espera
  // el arranque en frío de la función.
  useEffect(() => {
    fetch("/api/aula/auth/login", { cache: "no-store" }).catch(() => {});
  }, []);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!email.trim() || !password) {
      setError("Completá tu email y tu contraseña.");
      return;
    }
    setLoading(true);
    const res = await fetch("/api/aula/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    }).catch(() => null);

    if (res?.ok) {
      // Navegación completa: el aula se carga ya con la cookie nueva, sin
      // depender de la caché del router (antes a veces quedaba girando).
      window.location.assign(next);
      return;
    }
    const data = await res?.json().catch(() => ({}));
    setError(data?.error ?? "No pudimos conectarnos. Revisá tu conexión e intentá de nuevo.");
    setLoading(false);
  }

  return (
    <>
      <AuthHeading title="Bienvenida al aula.">
        Ingresá con el email y la contraseña que creaste.
      </AuthHeading>

      <form onSubmit={onSubmit} noValidate className="aula-rise space-y-5" style={{ "--rise-delay": "80ms" } as React.CSSProperties}>
        {motivo === "sesion" && (
          <FormMessage tone="info">
            Tu sesión se cerró porque la cuenta se abrió en otro dispositivo. El aula permite una sola sesión a la vez.
          </FormMessage>
        )}
        <Field
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          autoFocus
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="tu@email.com"
        />
        <div>
          <Field
            label="Contraseña"
            name="password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <Link
            href="/aula/recuperar"
            className="mt-2 inline-block font-sans text-sm text-spica-text-muted underline decoration-spica-border underline-offset-4 transition-colors hover:text-spica-text-primary hover:decoration-spica-red"
          >
            Olvidé mi contraseña
          </Link>
        </div>

        {error && <FormMessage>{error}</FormMessage>}

        <SubmitButton loading={loading}>Ingresar</SubmitButton>
      </form>

      <p className="mt-10 border-t border-spica-border pt-6 font-sans text-sm leading-relaxed text-spica-text-muted">
        ¿Todavía no tenés cuenta? Cuando Silvana confirma tu inscripción te envía un enlace para crearla.{" "}
        <Link href="/formaciones" className="text-spica-text-primary underline decoration-spica-border underline-offset-4 hover:decoration-spica-red">
          Ver cursos
        </Link>
      </p>
    </>
  );
}
