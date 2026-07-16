"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

const ACCESO_SESION = "/cursos/tarot-terapeutico/acceso?motivo=sesion";

/**
 * Vigila la sesión del alumno mientras está dentro del aula.
 *
 * Cada `intervalMs` — y cada vez que vuelve a la pestaña — consulta
 * /api/curso/auth/me. Si la sesión fue invalidada (se inició en otro
 * dispositivo o el admin desactivó la cuenta), expulsa al login al instante.
 *
 * Hace efectiva en tiempo casi real la regla de "una sola sesión activa a la vez":
 * el último que inicia sesión desplaza al anterior mientras está viendo.
 */
export function useSessionGuard(intervalMs = 20000) {
  const router = useRouter();

  useEffect(() => {
    let active = true;

    async function check() {
      try {
        const res = await fetch("/api/curso/auth/me", { cache: "no-store" });
        const data = await res.json().catch(() => ({ authenticated: false }));
        if (active && !data.authenticated) {
          router.replace(ACCESO_SESION);
        }
      } catch {
        // Fallo de red puntual: no expulsamos, reintenta en el próximo tick.
      }
    }

    const id = setInterval(check, intervalMs);
    const onVisible = () => {
      if (document.visibilityState === "visible") check();
    };
    document.addEventListener("visibilitychange", onVisible);

    return () => {
      active = false;
      clearInterval(id);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [router, intervalMs]);
}
