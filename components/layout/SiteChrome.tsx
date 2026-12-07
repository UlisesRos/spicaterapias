"use client";

import { usePathname } from "next/navigation";

/** El admin y el aula tienen su propia interfaz (sin navbar ni footer del sitio). */
export function isAppShell(pathname: string) {
  return pathname.startsWith("/admin") || pathname === "/aula" || pathname.startsWith("/aula/");
}

/**
 * Decide en el cliente si se muestra el "marco" del sitio. Se evalúa en cada
 * navegación (el layout raíz no se vuelve a renderizar al navegar con <Link>),
 * así pasar de la web al aula y volver siempre muestra la interfaz correcta.
 */
export default function SiteChrome({
  chrome,
  footer,
  children,
}: {
  chrome: React.ReactNode;
  footer: React.ReactNode;
  children: React.ReactNode;
}) {
  const pathname = usePathname() ?? "";
  if (isAppShell(pathname)) return <>{children}</>;
  return (
    <>
      {chrome}
      <main className="flex-1">{children}</main>
      {footer}
    </>
  );
}
