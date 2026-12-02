"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, ChevronDown } from "lucide-react";
import { RollingText } from "@/components/ui/RollingText";
import FormacionesDropdown from "@/components/layout/FormacionesDropdown";
import CursosDropdown from "@/components/layout/CursosDropdown";
import MobileMenu from "@/components/layout/MobileMenu";

/* ─── Constantes ──────────────────────────────────────────────── */
const WHATSAPP_URL = "https://wa.me/5493416870630?text=Hola%20Silvana%2C%20te%20escribo%20desde%20la%20web%20de%20Spica%20Terapias%20y%20quisiera%20recibir%20m%C3%A1s%20informaci%C3%B3n.";

const NAV_LEFT = [
  { label: "Inicio", href: "/" },
  { label: "Nosotros", href: "/nosotros" },
];

const NAV_RIGHT = [
  { label: "Blog", href: "/blog" },
  { label: "Contacto", href: "/contacto" },
];

type ActiveMenu = "terapias" | "cursos" | null;

/* ─── Componente principal ────────────────────────────────────── */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState<ActiveMenu>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  /* Scroll listener */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Lock body scroll cuando el drawer mobile está abierto */
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  /* Cerrar mega menu al hacer click fuera */
  useEffect(() => {
    if (!activeMenu) return;
    const handler = (e: MouseEvent) => {
      const target = e.target as Element;
      if (!target.closest("[data-navbar]")) {
        setActiveMenu(null);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [activeMenu]);

  /* Cerrar mega menu con Escape */
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveMenu(null);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  /**
   * Clase base para nav links de desktop.
   */
  const navLinkClass =
    "group font-sans text-sm font-medium text-spica-text-secondary hover:text-spica-text-primary transition-colors duration-200 whitespace-nowrap px-5 py-3 overflow-hidden";

  const megaOpen = activeMenu !== null;

  return (
    <>
      {/* ── Barra de navegación ── */}
      <motion.header
        data-navbar
        initial={{ opacity: 0, y: -24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.6,
          delay: 0.3,
          ease: [0.25, 0.46, 0.45, 0.94],
        }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out border ${
          scrolled
            ? "mx-5 mt-3 rounded-2xl bg-spica-bg-base/96 backdrop-blur-md shadow-md border-spica-border"
            : megaOpen
            ? "bg-spica-bg-base/96 backdrop-blur-md shadow-sm border-transparent"
            : "border-transparent"
        }`}
      >
        <div className={`max-w-7xl mx-auto transition-all duration-500 ${scrolled ? "px-4 lg:px-6" : "px-6 lg:px-8"}`}>
          {/* ── Layout desktop ── */}
          <div className={`hidden lg:grid grid-cols-3 items-center transition-all duration-500 ${scrolled ? "h-16" : "h-20"}`}>

            {/* Columna 1: Logo */}
            <div className="flex items-center">
              <Link
                href="/"
                onClick={() => setActiveMenu(null)}
                aria-label="Spica Terapias — Inicio"
                className="inline-flex items-center"
              >
                <Image
                  src="/images/logo.png"
                  alt="Spica Terapias"
                  width={860}
                  height={948}
                  className={`w-auto transition-all duration-500 ${scrolled ? "h-10" : "h-12"}`}
                  priority
                />
              </Link>
            </div>

            {/* Columna 2: Pill de navegación */}
            <div className="flex items-center justify-center">
              <div className="relative">
                <nav
                  aria-label="Navegación principal"
                  className={`flex items-center bg-spica-bg-card border border-spica-border shadow-[0_2px_12px_rgba(0,0,0,0.08)] transition-[border-radius] duration-100 ${
                    megaOpen ? "rounded-t-lg" : "rounded-lg"
                  }`}
                >
                  {/* Links izquierda */}
                  {NAV_LEFT.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setActiveMenu(null)}
                      className={navLinkClass}
                    >
                      <RollingText text={link.label} />
                    </Link>
                  ))}

                  {/* Divisor */}
                  <span className="w-px h-4 bg-spica-border flex-shrink-0" aria-hidden="true" />

                  {/* Botón Terapias */}
                  <button
                    onClick={() =>
                      setActiveMenu((v) => (v === "terapias" ? null : "terapias"))
                    }
                    aria-expanded={activeMenu === "terapias"}
                    aria-haspopup="true"
                    aria-controls="mega-menu-terapias"
                    className={`${navLinkClass} flex items-center gap-1.5 cursor-pointer`}
                  >
                    <RollingText text="Terapias" />
                    <motion.span
                      animate={{ rotate: activeMenu === "terapias" ? 180 : 0 }}
                      transition={{ duration: 0.32, ease: [0.25, 0.46, 0.45, 0.94] }}
                      className="inline-flex items-center flex-shrink-0"
                    >
                      <ChevronDown className="w-3.5 h-3.5" />
                    </motion.span>
                  </button>

                  {/* Botón Cursos */}
                  <button
                    onClick={() =>
                      setActiveMenu((v) => (v === "cursos" ? null : "cursos"))
                    }
                    aria-expanded={activeMenu === "cursos"}
                    aria-haspopup="true"
                    aria-controls="mega-menu-cursos"
                    className={`${navLinkClass} flex items-center gap-1.5 cursor-pointer`}
                  >
                    <RollingText text="Cursos" />
                    <motion.span
                      animate={{ rotate: activeMenu === "cursos" ? 180 : 0 }}
                      transition={{ duration: 0.32, ease: [0.25, 0.46, 0.45, 0.94] }}
                      className="inline-flex items-center flex-shrink-0"
                    >
                      <ChevronDown className="w-3.5 h-3.5" />
                    </motion.span>
                  </button>

                  {/* Divisor */}
                  <span className="w-px h-4 bg-spica-border flex-shrink-0" aria-hidden="true" />

                  {/* Links derecha */}
                  {NAV_RIGHT.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setActiveMenu(null)}
                      className={navLinkClass}
                    >
                      <RollingText text={link.label} />
                    </Link>
                  ))}
                </nav>

                {/* Dropdowns — cada uno con su propio AnimatePresence */}
                <AnimatePresence>
                  {activeMenu === "terapias" && (
                    <FormacionesDropdown
                      key="terapias"
                      onClose={() => setActiveMenu(null)}
                    />
                  )}
                </AnimatePresence>
                <AnimatePresence>
                  {activeMenu === "cursos" && (
                    <CursosDropdown
                      key="cursos"
                      onClose={() => setActiveMenu(null)}
                    />
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Columna 3: CTA */}
            <div className="flex items-center justify-end gap-3">
              <Link
                href="/aula"
                onClick={() => setActiveMenu(null)}
                className="group hidden xl:inline-flex items-center gap-2 bg-spica-bg-card border border-spica-border shadow-[0_2px_12px_rgba(0,0,0,0.08)] rounded-lg px-4 py-2.5 font-sans text-sm font-medium text-spica-text-secondary hover:text-spica-text-primary transition-colors duration-200 whitespace-nowrap overflow-hidden"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-spica-red" aria-hidden="true" />
                <RollingText text="Aula virtual" />
              </Link>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Reservar sesión por WhatsApp"
                className="group bg-spica-red hover:bg-spica-red-hover text-white font-sans text-sm font-medium px-6 py-2.5 rounded-lg transition-colors duration-300 inline-flex items-center select-none tracking-wide overflow-hidden"
              >
                <RollingText text="Reservar sesión" />
              </a>
            </div>
          </div>

          {/* ── Layout mobile ── */}
          <div className={`lg:hidden relative flex items-center transition-all duration-500 ${scrolled ? "h-12" : "h-16"}`}>
            {/* Hamburger — izquierda */}
            <button
              onClick={() => setMobileOpen(true)}
              className="p-2 -ml-2 text-spica-text-primary"
              aria-label="Abrir menú de navegación"
            >
              <Menu className="w-6 h-6" />
            </button>

            {/* Logo — absolutamente centrado */}
            <div className="absolute left-0 right-0 flex justify-center pointer-events-none">
              <Link
                href="/"
                aria-label="Spica Terapias — Inicio"
                className="pointer-events-auto"
              >
                <Image
                  src="/images/logo.png"
                  alt="Spica Terapias"
                  width={860}
                  height={948}
                  className={`w-auto transition-all duration-500 ${scrolled ? "h-8" : "h-10"}`}
                  priority
                />
              </Link>
            </div>

            {/* Reservar — derecha */}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Reservar sesión por WhatsApp"
              className="ml-auto bg-spica-red hover:bg-spica-red-hover text-white font-sans text-xs font-medium px-3 py-2 rounded-lg transition-colors duration-200 whitespace-nowrap"
            >
              Reservar
            </a>
          </div>
        </div>
      </motion.header>

      {/* ── Overlay oscuro mega menu ── */}
      <AnimatePresence>
        {megaOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 bg-spica-text-primary/40 z-40"
            onClick={() => setActiveMenu(null)}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      {/* ── Menú mobile ── */}
      <AnimatePresence>
        {mobileOpen && (
          <MobileMenu onClose={() => setMobileOpen(false)} />
        )}
      </AnimatePresence>
    </>
  );
}
