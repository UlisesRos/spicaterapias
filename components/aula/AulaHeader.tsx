"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { LogOut, MessageCircle, ChevronDown, Loader2 } from "lucide-react";
import { getWaAulaUrl } from "@/lib/whatsapp";

export default function AulaHeader({ nombre, email }: { nombre: string; email: string }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [saliendo, setSaliendo] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  async function logout() {
    setSaliendo(true);
    await fetch("/api/aula/auth/logout", { method: "POST" }).catch(() => null);
    router.replace("/aula/ingresar");
    router.refresh();
  }

  const inicial = (nombre || email).trim().charAt(0).toUpperCase();
  const primerNombre = nombre.split(" ")[0];

  return (
    <header
      className={`sticky top-0 z-40 transition-[background-color,box-shadow] duration-300 ${
        scrolled
          ? "bg-spica-bg-base/90 backdrop-blur-md shadow-[0_1px_0_0_var(--color-spica-border)]"
          : "bg-spica-bg-base"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-8">
        <Link href="/aula" className="group flex items-center gap-3" aria-label="Aula Spica, mis cursos">
          <Image src="/images/logo.png" alt="" width={860} height={948} className="h-9 w-auto" priority />
          <span className="flex items-baseline gap-2">
            <span className="font-serif text-xl leading-none text-spica-text-primary">Aula</span>
            <span className="hidden font-sans text-xs text-spica-text-muted sm:inline">Spica Terapias</span>
          </span>
        </Link>

        <div className="flex items-center gap-1.5 sm:gap-3">
          <a
            href={getWaAulaUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="aula-press inline-flex items-center gap-2 rounded-full px-3 py-2 font-sans text-sm text-spica-text-secondary hover:bg-spica-bg-section hover:text-spica-text-primary"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Ayuda</span>
          </a>

          <div className="relative" ref={menuRef}>
            <button
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-haspopup="menu"
              className="aula-press flex items-center gap-2 rounded-full border border-spica-border bg-spica-bg-card py-1 pl-1 pr-2.5 hover:border-spica-text-muted/50"
            >
              <span className="grid h-8 w-8 place-items-center rounded-full bg-spica-night font-serif text-base text-spica-star">
                {inicial}
              </span>
              <span className="hidden max-w-[10rem] truncate font-sans text-sm text-spica-text-primary sm:inline">
                {primerNombre}
              </span>
              <ChevronDown
                className={`h-3.5 w-3.5 text-spica-text-muted transition-transform duration-200 ${open ? "rotate-180" : ""}`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence>
              {open && (
                <motion.div
                  role="menu"
                  initial={{ opacity: 0, scale: 0.96, y: -4 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98, transition: { duration: 0.12 } }}
                  transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
                  style={{ transformOrigin: "top right" }}
                  className="absolute right-0 top-[calc(100%+8px)] w-64 overflow-hidden rounded-xl border border-spica-border bg-spica-bg-card shadow-[0_8px_24px_-12px_rgba(42,33,26,0.25)]"
                >
                  <div className="border-b border-spica-border px-4 py-3.5">
                    <p className="truncate font-sans text-sm text-spica-text-primary">{nombre}</p>
                    <p className="truncate font-sans text-xs text-spica-text-muted">{email}</p>
                  </div>
                  <Link
                    href="/aula"
                    role="menuitem"
                    onClick={() => setOpen(false)}
                    className="block px-4 py-2.5 font-sans text-sm text-spica-text-secondary hover:bg-spica-bg-base hover:text-spica-text-primary"
                  >
                    Mis cursos
                  </Link>
                  <button
                    role="menuitem"
                    onClick={logout}
                    disabled={saliendo}
                    className="flex w-full items-center gap-2 px-4 py-2.5 text-left font-sans text-sm text-spica-text-secondary hover:bg-spica-bg-base hover:text-spica-red disabled:opacity-60"
                  >
                    {saliendo ? (
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    ) : (
                      <LogOut className="h-4 w-4" aria-hidden="true" />
                    )}
                    Cerrar sesión
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </header>
  );
}
