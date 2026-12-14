"use client";

import { useEffect, useState } from "react";
import { AuthHeading, Field, FormMessage, SubmitButton } from "./AuthForm";

/** Crear contraseña (invitación) o elegir una nueva (recuperación). */
export default function PasswordForm({
  token,
  email,
  nombre: nombreInicial,
  modo,
}: {
  token: string;
  email: string;
  nombre: string;
  modo: "invitacion" | "recuperacion";
}) {
  // Despierta el servidor mientras la persona escribe: el ingreso no espera
  // el arranque en frío de la función.
  useEffect(() => {
    fetch("/api/aula/auth/activar", { cache: "no-store" }).catch(() => {});
  }, []);
  const [nombre, setNombre] = useState(nombreInicial);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ nombre?: string; password?: string; confirm?: string; form?: string }>({});

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs: typeof errors = {};
    if (modo === "invitacion" && !nombre.trim()) errs.nombre = "Contanos tu nombre.";
    if (password.length < 8) errs.password = "Usá al menos 8 caracteres.";
    if (confirm !== password) errs.confirm = "Las contraseñas no coinciden.";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setLoading(true);
    const res = await fetch("/api/aula/auth/activar", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token, nombre, password }),
    }).catch(() => null);

    if (res?.ok) {
      // Navegación completa: el aula se carga ya con la cookie nueva, sin
      // depender de la caché del router (antes a veces quedaba girando).
      window.location.assign("/aula");
      return;
    }
    const data = await res?.json().catch(() => ({}));
    setErrors({ form: data?.error ?? "No pudimos guardar tu contraseña. Intentá de nuevo." });
    setLoading(false);
  }

  const primerNombre = nombreInicial.split(" ")[0];

  return (
    <>
      <AuthHeading title={modo === "invitacion" ? `Hola${primerNombre ? `, ${primerNombre}` : ""}. Creá tu cuenta.` : "Elegí una contraseña nueva."}>
        {modo === "invitacion"
          ? "Con esta contraseña vas a entrar al aula. Es personal: guardala en un lugar seguro."
          : "Al guardarla se cierra cualquier otra sesión abierta con tu cuenta."}
      </AuthHeading>

      <form onSubmit={onSubmit} noValidate className="aula-rise space-y-5" style={{ "--rise-delay": "80ms" } as React.CSSProperties}>
        <Field label="Email" name="email" type="email" value={email} readOnly autoComplete="username" />
        {modo === "invitacion" && (
          <Field
            label="Nombre y apellido"
            name="nombre"
            autoComplete="name"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            error={errors.nombre}
          />
        )}
        <Field
          label="Contraseña"
          name="password"
          type="password"
          autoComplete="new-password"
          autoFocus
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
          hint="Mínimo 8 caracteres."
        />
        <Field
          label="Repetí la contraseña"
          name="confirm"
          type="password"
          autoComplete="new-password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          error={errors.confirm}
        />

        {errors.form && <FormMessage>{errors.form}</FormMessage>}

        <SubmitButton loading={loading}>{modo === "invitacion" ? "Crear cuenta y entrar" : "Guardar y entrar"}</SubmitButton>
      </form>
    </>
  );
}
