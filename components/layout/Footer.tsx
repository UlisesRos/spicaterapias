import Link from "next/link";
import Image from "next/image";
import { Phone, Mail } from "lucide-react";

function IconInstagram({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function IconFacebook({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function IconYoutube({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
      <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white" />
    </svg>
  );
}

const WHATSAPP_URL = "https://wa.me/5493416870630?text=Hola%20Silvana%2C%20te%20escribo%20desde%20la%20web%20de%20Spica%20Terapias%20y%20quisiera%20recibir%20m%C3%A1s%20informaci%C3%B3n.";

const PAGES = [
  { label: "Inicio", href: "/" },
  { label: "Nosotros", href: "/nosotros" },
  { label: "Blog", href: "/blog" },
  { label: "Contacto", href: "/contacto" },
  { label: "Aula virtual", href: "/aula" },
];

const TERAPIAS = [
  { label: "Constelaciones Individuales", href: "/#terapias" },
  { label: "Carta Natal y Revolución Solar", href: "/#terapias" },
  { label: "Sesión de Reiki", href: "/#terapias" },
  { label: "Lectura de Tarot", href: "/#terapias" },
  { label: "Biodecodificación", href: "/#terapias" },
  { label: "Constelaciones Grupales", href: "/#terapias" },
  { label: "Barras de Access", href: "/#terapias" },
];

export default function Footer() {
  return (
    <footer className="bg-spica-bg-dark text-spica-text-inverse">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Col 1: Logo + descripción + redes */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="mb-4">
              {/*
                El PNG tiene fondo transparente y el logo es rojo.
                `brightness(0) invert(1)` convierte el rojo → negro → blanco,
                haciendo que el logo aparezca en crema/blanco sobre el fondo oscuro.
              */}
              <Image
                src="/images/logo.png"
                alt="Spica Terapias"
                width={860}
                height={948}
                className="h-14 w-auto"
                style={{ filter: "brightness(0) invert(1)" }}
              />
            </div>
            <p className="font-sans text-sm text-spica-text-muted leading-relaxed mb-6">
              Espacio de desarrollo integral y terapias holísticas
              complementarias. Rosario, Argentina.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://www.instagram.com/spica_terapias"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram de Spica Terapias"
                className="text-spica-text-muted hover:text-spica-text-inverse transition-colors duration-200"
              >
                <IconInstagram className="w-5 h-5" />
              </a>
              <a
                href="https://www.facebook.com/spicaterapias"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook de Spica Terapias"
                className="text-spica-text-muted hover:text-spica-text-inverse transition-colors duration-200"
              >
                <IconFacebook className="w-5 h-5" />
              </a>
              <a
                href="https://www.youtube.com/@spicaterapias"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Canal de YouTube de Spica Terapias"
                className="text-spica-text-muted hover:text-spica-text-inverse transition-colors duration-200"
              >
                <IconYoutube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Col 2: Páginas */}
          <div>
            <h4 className="font-sans text-xs uppercase tracking-widest text-spica-text-muted mb-5">
              Páginas
            </h4>
            <ul className="flex flex-col gap-2.5">
              {PAGES.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-sans text-sm text-spica-text-muted hover:text-spica-text-inverse transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Terapias */}
          <div>
            <h4 className="font-sans text-xs uppercase tracking-widest text-spica-text-muted mb-5">
              Terapias
            </h4>
            <ul className="flex flex-col gap-2.5">
              {TERAPIAS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="font-sans text-sm text-spica-text-muted hover:text-spica-text-inverse transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contacto */}
          <div>
            <h4 className="font-sans text-xs uppercase tracking-widest text-spica-text-muted mb-5">
              Contacto
            </h4>
            <div className="flex flex-col gap-3 mb-6">
              <a
                href="tel:+5493416870630"
                className="flex items-center gap-2.5 font-sans text-sm text-spica-text-muted hover:text-spica-text-inverse transition-colors duration-200"
              >
                <Phone className="w-4 h-4 flex-shrink-0" />
                +54 9 341 687-0630
              </a>
              <a
                href="mailto:spica.terapiascomplementarias@gmail.com"
                className="flex items-start gap-2.5 font-sans text-sm text-spica-text-muted hover:text-spica-text-inverse transition-colors duration-200 break-all"
              >
                <Mail className="w-4 h-4 flex-shrink-0 mt-0.5" />
                spica.terapiascomplementarias@gmail.com
              </a>
            </div>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block font-sans text-sm font-medium px-5 py-2.5 border border-spica-text-muted text-spica-text-muted hover:border-spica-text-inverse hover:text-spica-text-inverse rounded-xl transition-colors duration-200"
            >
              Escribir por WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <p className="font-sans text-xs text-spica-text-muted text-center">
            © 2026 Spica Terapias · Todos los derechos reservados · Rosario,
            Argentina
          </p>
        </div>
      </div>
    </footer>
  );
}
