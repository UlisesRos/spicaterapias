import type { Metadata } from "next";
import LoginForm from "@/components/aula/LoginForm";

export const metadata: Metadata = { title: "Ingresar" };

type Props = { searchParams: Promise<{ next?: string; motivo?: string }> };

export default async function IngresarPage({ searchParams }: Props) {
  const { next, motivo } = await searchParams;
  // Solo se permite volver a rutas internas del aula.
  const destino = next && /^\/aula(\/[\w-]+){0,2}$/.test(next) ? next : "/aula";
  return <LoginForm next={destino} motivo={motivo ?? null} />;
}
