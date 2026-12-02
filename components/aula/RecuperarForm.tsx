"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AuthHeading, Field, FormMessage, SubmitButton } from "./AuthForm";

export default function RecuperarForm() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [enviado, setEnviado] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Ingresá un email válido.");
      return;
    }
    setError("");
    setLoading(true);
    await fetch("/api/aula/auth/recuperar", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    }).catch(() => null);
    setLoading(false);
    setEnviado(true);
  }

  return (
    <>
      <AuthHeading title="Recuperá tu contraseña.">
        Te enviamos un enlace a tu email para elegir una nueva.
      </AuthHeading>

      {enviado ? (
        <div className="aula-rise space-y-4">
          <FormMessage tone="info">
            Si <strong className="text-spica-text-primary">{email}</strong> tiene una cuenta en el aula, en unos minutos te llega
            el enlace. Revisá también la carpeta de spam. El enlace vence en 2 horas.
          </FormMessage>
          <p className="font-sans text-sm leading-relaxed text-spica-text-muted">
            ¿No llega? Pedile a Silvana por WhatsApp que te genere uno.
          </p>
        </div>
      ) : (
        <form onSubmit={onSubmit} noValidate className="aula-rise space-y-5" style={{ "--rise-delay": "80ms" } as React.CSSProperties}>
          <Field
            label="Email"
            name="email"
            type="email"
            autoComplete="email"
            autoFocus
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={error}
          />
          <SubmitButton loading={loading}>Enviar enlace</SubmitButton>
        </form>
      )}

      <Link
        href="/aula/ingresar"
        className="mt-10 inline-flex items-center gap-1.5 font-sans text-sm text-spica-text-muted hover:text-spica-text-primary"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Volver al ingreso
      </Link>
    </>
  );
}
