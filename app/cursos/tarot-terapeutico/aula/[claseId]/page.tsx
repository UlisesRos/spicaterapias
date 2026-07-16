"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  Clock,
  Loader2,
  PlayCircle,
  BookOpen,
} from "lucide-react";
import { useSessionGuard } from "@/lib/useSessionGuard";

type ContentBlock = { id: string; titulo: string; cuerpo: string };

type VideoDetail = {
  id: string;
  titulo: string;
  descripcion: string | null;
  orden: number;
  youtube_id: string;
  duracion: string | null;
  contenido: ContentBlock[];
  studentEmail: string;
};

type NavItem = { id: string; orden: number; titulo: string };

function cleanTitle(t: string) {
  return t.replace(/^Clase\s*\d+\s*[—–-]\s*/i, "");
}

const AULA = "/cursos/tarot-terapeutico/aula";

export default function ClasePage() {
  const router = useRouter();
  useSessionGuard();
  const { claseId } = useParams<{ claseId: string }>();

  const [video, setVideo] = useState<VideoDetail | null>(null);
  const [nav, setNav] = useState<{ prev: NavItem | null; next: NavItem | null }>({
    prev: null,
    next: null,
  });
  const [status, setStatus] = useState<"loading" | "ok" | "notfound">("loading");
  const [tab, setTab] = useState<"video" | "material">("video");

  useEffect(() => {
    let active = true;

    (async () => {
      setStatus("loading");
      setTab("video");
      const [detailRes, listRes] = await Promise.all([
        fetch(`/api/curso/video/${claseId}`),
        fetch("/api/curso/videos"),
      ]);

      if (!active) return;

      // Sesión inválida (otro dispositivo / desactivada) → volver a acceso
      if (detailRes.status === 401 || listRes.status === 401) {
        router.replace("/cursos/tarot-terapeutico/acceso");
        return;
      }

      if (!detailRes.ok) {
        setStatus("notfound");
        return;
      }

      const detail: VideoDetail = await detailRes.json();
      const list: NavItem[] = await listRes.json().catch(() => []);

      const ordered = Array.isArray(list)
        ? [...list].sort((a, b) => a.orden - b.orden)
        : [];
      const idx = ordered.findIndex((v) => v.id === claseId);

      if (!active) return;
      setVideo(detail);
      setNav({
        prev: idx > 0 ? ordered[idx - 1] : null,
        next: idx >= 0 && idx < ordered.length - 1 ? ordered[idx + 1] : null,
      });
      setStatus("ok");
    })();

    return () => {
      active = false;
    };
  }, [claseId, router]);

  if (status === "loading") {
    return (
      <main className="min-h-[100dvh] bg-spica-bg-base flex items-center justify-center pt-20">
        <span className="inline-flex items-center gap-2 font-sans text-sm text-spica-text-muted">
          <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
          Cargando la clase…
        </span>
      </main>
    );
  }

  if (status === "notfound" || !video) {
    return (
      <main className="min-h-[100dvh] bg-spica-bg-base flex items-center justify-center pt-20 px-6">
        <div className="text-center">
          <p className="font-sans text-xs uppercase tracking-widest text-spica-text-muted mb-3">
            Clase no encontrada
          </p>
          <h1 className="font-serif text-4xl text-spica-text-primary mb-6">
            No pudimos abrir esta clase.
          </h1>
          <Link
            href={AULA}
            className="inline-flex items-center gap-2 font-sans text-sm font-medium text-spica-red hover:text-spica-red-hover transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Volver al aula
          </Link>
        </div>
      </main>
    );
  }

  const embedSrc = `https://www.youtube.com/embed/${video.youtube_id}?rel=0&modestbranding=1`;
  const tieneMaterial = video.contenido.length > 0;

  return (
    <main className="min-h-[100dvh] bg-spica-bg-base pt-24 sm:pt-28 pb-24">
      <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Volver */}
        <Link
          href={AULA}
          className="inline-flex items-center gap-1.5 font-sans text-sm text-spica-text-muted hover:text-spica-text-primary transition-colors mb-8"
        >
          <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          Volver al aula
        </Link>

        {/* Encabezado */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mb-8"
        >
          <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-spica-red mb-3">
            Clase {video.orden}
            {video.duracion && (
              <span className="text-spica-text-muted ml-3 inline-flex items-center gap-1 tracking-normal normal-case">
                <Clock className="w-3 h-3" aria-hidden="true" />
                {video.duracion}
              </span>
            )}
          </p>
          <h1 className="font-serif text-[clamp(1.9rem,4.5vw,3rem)] text-spica-text-primary leading-[1.08] tracking-tight">
            {cleanTitle(video.titulo)}
          </h1>
        </motion.div>

        {/* Pestañas Video / Material (solo si hay material cargado) */}
        {tieneMaterial && (
          <div className="flex gap-7 border-b border-spica-border mb-9">
            <TabButton active={tab === "video"} onClick={() => setTab("video")} icon={PlayCircle}>
              Clase en video
            </TabButton>
            <TabButton active={tab === "material"} onClick={() => setTab("material")} icon={BookOpen}>
              Material de lectura
            </TabButton>
          </div>
        )}

        {/* ── Panel Video ── (siempre montado para no reiniciar el reproductor) */}
        <div className={tab === "video" || !tieneMaterial ? "block" : "hidden"}>
          <div
            onContextMenu={(e) => e.preventDefault()}
            className="relative w-full overflow-hidden rounded-2xl shadow-[0_24px_70px_-30px_rgba(42,33,26,0.5)] bg-black"
            style={{ aspectRatio: "16 / 9" }}
          >
            <iframe
              src={embedSrc}
              title={cleanTitle(video.titulo)}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 w-full h-full border-0"
            />
            {/* Marca de agua: email del alumno */}
            <span
              aria-hidden="true"
              className="absolute top-3 right-4 z-10 font-sans text-[11px] sm:text-xs text-white/45 tracking-wide pointer-events-none select-none"
              style={{ textShadow: "0 1px 3px rgba(0,0,0,0.6)" }}
            >
              {video.studentEmail}
            </span>
          </div>

          {video.descripcion && (
            <p className="font-sans text-lg text-spica-text-secondary leading-relaxed mt-8">
              {video.descripcion}
            </p>
          )}

          {tieneMaterial && (
            <button
              onClick={() => setTab("material")}
              className="group mt-8 inline-flex items-center gap-2 font-sans text-sm font-medium text-spica-red hover:text-spica-red-hover transition-colors"
            >
              <BookOpen className="w-4 h-4" aria-hidden="true" />
              Leer el material de esta clase
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* ── Panel Material de lectura ── */}
        {tieneMaterial && (
          <div className={tab === "material" ? "block" : "hidden"}>
            <motion.article
              key={tab === "material" ? "material-on" : "material-off"}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="max-w-prose"
            >
              <div className="space-y-12">
                {video.contenido.map((block) => (
                  <section key={block.id}>
                    {block.titulo && (
                      <h2 className="font-serif text-2xl sm:text-[1.65rem] text-spica-text-primary mb-4 leading-snug">
                        {block.titulo}
                      </h2>
                    )}
                    <div className="spica-prose">
                      {block.cuerpo.split(/\n{2,}/).map((para, i) => (
                        <p key={i} className="whitespace-pre-line">
                          {para}
                        </p>
                      ))}
                    </div>
                  </section>
                ))}
              </div>

              <button
                onClick={() => {
                  setTab("video");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="group mt-14 inline-flex items-center gap-2 font-sans text-sm font-medium text-spica-text-muted hover:text-spica-text-primary transition-colors"
              >
                <PlayCircle className="w-4 h-4" aria-hidden="true" />
                Volver al video
              </button>
            </motion.article>
          </div>
        )}

        {/* Navegación entre clases */}
        <nav className="mt-16 pt-8 border-t border-spica-border flex items-stretch justify-between gap-4">
          {nav.prev ? (
            <Link
              href={`${AULA}/${nav.prev.id}`}
              className="group flex-1 sm:flex-none inline-flex items-center gap-3 p-4 rounded-xl border border-spica-border hover:border-spica-red/40 bg-spica-bg-card transition-colors duration-200 min-w-0"
            >
              <ArrowLeft className="w-4 h-4 text-spica-text-muted flex-shrink-0 group-hover:-translate-x-1 transition-transform duration-200" aria-hidden="true" />
              <span className="min-w-0">
                <span className="block font-sans text-[10px] uppercase tracking-widest text-spica-text-muted">
                  Clase anterior
                </span>
                <span className="block font-serif text-sm text-spica-text-primary truncate">
                  {cleanTitle(nav.prev.titulo)}
                </span>
              </span>
            </Link>
          ) : (
            <span className="flex-1 sm:flex-none" />
          )}

          {nav.next ? (
            <Link
              href={`${AULA}/${nav.next.id}`}
              className="group flex-1 sm:flex-none inline-flex items-center justify-end gap-3 p-4 rounded-xl border border-spica-border hover:border-spica-red/40 bg-spica-bg-card transition-colors duration-200 min-w-0 text-right"
            >
              <span className="min-w-0">
                <span className="block font-sans text-[10px] uppercase tracking-widest text-spica-text-muted">
                  Clase siguiente
                </span>
                <span className="block font-serif text-sm text-spica-text-primary truncate">
                  {cleanTitle(nav.next.titulo)}
                </span>
              </span>
              <ArrowRight className="w-4 h-4 text-spica-text-muted flex-shrink-0 group-hover:translate-x-1 transition-transform duration-200" aria-hidden="true" />
            </Link>
          ) : (
            <span className="flex-1 sm:flex-none" />
          )}
        </nav>
      </div>
    </main>
  );
}

/* ─── Botón de pestaña con subrayado animado ──────────────────── */

function TabButton({
  active,
  onClick,
  icon: Icon,
  children,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ComponentType<{ className?: string }>;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className="relative flex items-center gap-2 pb-3.5 font-sans text-sm font-medium transition-colors duration-200"
      aria-pressed={active}
    >
      <Icon className="w-4 h-4" />
      <span className={active ? "text-spica-text-primary" : "text-spica-text-muted"}>
        {children}
      </span>
      {active && (
        <motion.span
          layoutId="clase-tab-underline"
          className="absolute left-0 right-0 -bottom-px h-0.5 bg-spica-red"
          transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
        />
      )}
    </button>
  );
}
