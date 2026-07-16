"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowRight, LogOut, Clock, PlayCircle, Sparkles } from "lucide-react";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { useSessionGuard } from "@/lib/useSessionGuard";

type VideoListItem = {
  id: string;
  titulo: string;
  descripcion: string | null;
  orden: number;
  duracion: string | null;
};

/** Quita el prefijo "Clase N — " del título (el número ya se muestra aparte). */
function cleanTitle(t: string) {
  return t.replace(/^Clase\s*\d+\s*[—–-]\s*/i, "");
}

export default function AulaPage() {
  const router = useRouter();
  useSessionGuard();
  const [nombre, setNombre] = useState<string | null>(null);
  const [videos, setVideos] = useState<VideoListItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    (async () => {
      const meRes = await fetch("/api/curso/auth/me");
      const me = await meRes.json().catch(() => ({ authenticated: false }));

      if (!active) return;
      if (!me.authenticated) {
        router.replace("/cursos/tarot-terapeutico/acceso");
        return;
      }
      setNombre(me.nombre ?? null);

      const vidRes = await fetch("/api/curso/videos");
      const data = await vidRes.json().catch(() => []);
      if (!active) return;
      setVideos(Array.isArray(data) ? data : []);
      setLoading(false);
    })();

    return () => {
      active = false;
    };
  }, [router]);

  async function handleLogout() {
    await fetch("/api/curso/auth/logout", { method: "POST" });
    router.replace("/cursos/tarot-terapeutico/acceso");
    router.refresh();
  }

  return (
    <main className="min-h-[100dvh] bg-spica-bg-base pt-28 sm:pt-32 pb-24">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header del aula */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 pb-10 border-b border-spica-border">
          <div>
            <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-spica-text-muted mb-3 flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-spica-red" aria-hidden="true" />
              Aula · 13 clases
            </p>
            <h1 className="font-serif text-[clamp(2.2rem,5vw,3.5rem)] text-spica-text-primary leading-[1.05] tracking-tight">
              Tarot Terapéutico
            </h1>
            {nombre && (
              <p className="font-sans text-lg text-spica-text-secondary mt-3">
                Hola, {nombre.split(" ")[0]}. Qué bueno tenerte de vuelta.
              </p>
            )}
          </div>

          <button
            onClick={handleLogout}
            className="self-start sm:self-auto flex-shrink-0 inline-flex items-center gap-2 font-sans text-sm font-medium text-spica-text-secondary hover:text-spica-text-primary bg-spica-bg-card border border-spica-border hover:border-spica-text-muted/40 px-4 py-2.5 rounded-xl transition-colors duration-200 active:scale-[0.98]"
          >
            <LogOut className="w-4 h-4" aria-hidden="true" />
            Cerrar sesión
          </button>
        </div>

        {/* Grilla de clases */}
        {loading ? (
          <div className="grid md:grid-cols-2 gap-4 mt-10">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="h-36 rounded-2xl bg-spica-bg-section border border-spica-border animate-pulse"
              />
            ))}
          </div>
        ) : videos.length === 0 ? (
          <p className="text-center font-sans text-spica-text-muted py-24">
            Todavía no hay clases disponibles. Escribinos si creés que es un error.
          </p>
        ) : (
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid md:grid-cols-2 gap-4 mt-10"
          >
            {videos.map((v) => (
              <motion.div key={v.id} variants={fadeInUp}>
                <Link
                  href={`/cursos/tarot-terapeutico/aula/${v.id}`}
                  className="group flex gap-5 h-full p-6 rounded-2xl bg-spica-bg-card border border-spica-border hover:border-spica-red/40 hover:shadow-[0_12px_40px_-24px_rgba(52,28,9,0.15)] transition-all duration-300"
                >
                  <span className="font-serif text-2xl text-spica-red leading-none w-9 flex-shrink-0 pt-1">
                    {String(v.orden).padStart(2, "0")}
                  </span>
                  <div className="min-w-0 flex-1 flex flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <h2 className="font-serif text-lg text-spica-text-primary leading-snug">
                        {cleanTitle(v.titulo)}
                      </h2>
                      {v.duracion && (
                        <span className="font-sans text-[11px] text-spica-text-muted whitespace-nowrap flex items-center gap-1 flex-shrink-0 pt-1">
                          <Clock className="w-3 h-3" aria-hidden="true" />
                          {v.duracion}
                        </span>
                      )}
                    </div>
                    {v.descripcion && (
                      <p className="font-sans text-sm text-spica-text-secondary leading-relaxed mt-1.5 line-clamp-2">
                        {v.descripcion}
                      </p>
                    )}
                    <span className="mt-auto pt-4 inline-flex items-center gap-1.5 font-sans text-sm font-medium text-spica-red">
                      <PlayCircle className="w-4 h-4" aria-hidden="true" />
                      Ver clase
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </main>
  );
}
