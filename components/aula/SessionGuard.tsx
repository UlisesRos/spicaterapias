"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

/**
 * Vigila la sesión mientras el alumno está en el aula. Cada 20 s, y cada vez
 * que vuelve a la pestaña, consulta al servidor. Si la cuenta se abrió en
 * otro dispositivo (o Silvana la pausó), lo lleva al ingreso con un aviso.
 */
export default function SessionGuard({ intervalMs = 20_000 }: { intervalMs?: number }) {
  const router = useRouter();

  useEffect(() => {
    let active = true;

    async function check() {
      try {
        const res = await fetch("/api/aula/auth/sesion", { cache: "no-store" });
        const data = await res.json().catch(() => ({ authenticated: true }));
        if (active && data.authenticated === false) {
          router.replace("/aula/ingresar?motivo=sesion");
        }
      } catch {
        // Corte de red puntual: no expulsamos, se reintenta en el próximo ciclo.
      }
    }

    const id = setInterval(() => {
      if (document.visibilityState === "visible") check();
    }, intervalMs);
    const onVisible = () => document.visibilityState === "visible" && check();
    document.addEventListener("visibilitychange", onVisible);

    return () => {
      active = false;
      clearInterval(id);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [router, intervalMs]);

  return null;
}
