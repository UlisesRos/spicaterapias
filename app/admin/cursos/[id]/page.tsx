"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { ChevronLeft, ExternalLink } from "lucide-react";
import { ESTADO_LABEL, EstadoBadge, type Estado } from "@/components/admin/aula/ui";
import ClasesPanel from "@/components/admin/aula/ClasesPanel";
import AlumnosPanel from "@/components/admin/aula/AlumnosPanel";
import AjustesPanel, { type CursoData } from "@/components/admin/aula/AjustesPanel";

const TABS = [
  { id: "clases", label: "Clases" },
  { id: "alumnos", label: "Alumnos" },
  { id: "ajustes", label: "Ajustes" },
] as const;
type TabId = (typeof TABS)[number]["id"];

export default function AdminCursoPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const searchParams = useSearchParams();
  const tabParam = searchParams.get("tab");
  const tab: TabId = TABS.some((t) => t.id === tabParam) ? (tabParam as TabId) : "clases";

  const [curso, setCurso] = useState<CursoData | null>(null);
  const [status, setStatus] = useState<"loading" | "ok" | "error">("loading");
  const [savingEstado, setSavingEstado] = useState(false);

  useEffect(() => {
    fetch(`/api/admin/cursos/${id}`)
      .then(async (r) => {
        if (!r.ok) throw new Error();
        setCurso(await r.json());
        setStatus("ok");
      })
      .catch(() => setStatus("error"));
  }, [id]);

  function setTab(t: TabId) {
    router.replace(`/admin/cursos/${id}${t === "clases" ? "" : `?tab=${t}`}`, { scroll: false });
  }

  async function cambiarEstado(estado: Estado) {
    if (!curso || estado === curso.estado) return;
    setSavingEstado(true);
    try {
      const res = await fetch(`/api/admin/cursos/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ estado }),
      });
      if (res.ok) setCurso(await res.json());
      else window.alert("No se pudo cambiar el estado. Probá de nuevo.");
    } catch {
      window.alert("No se pudo conectar. Revisá tu conexión y probá de nuevo.");
    } finally {
      setSavingEstado(false);
    }
  }

  if (status === "loading") {
    return (
      <div className="p-6">
        <div className="h-7 w-64 bg-gray-200 rounded animate-pulse mb-8" />
        <div className="h-64 bg-white border border-gray-200 rounded-xl animate-pulse" />
      </div>
    );
  }
  if (status === "error" || !curso) {
    return (
      <div className="p-6">
        <p className="text-gray-500">No encontramos este curso.</p>
        <Link href="/admin/cursos" className="text-sm font-medium text-gray-900 underline mt-3 inline-block">
          Volver a cursos
        </Link>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-5xl">
      <Link href="/admin/cursos" className="inline-flex items-center gap-1 text-sm text-gray-400 hover:text-gray-700 mb-4">
        <ChevronLeft size={15} />
        Cursos
      </Link>

      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
        <div className="min-w-0">
          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="text-xl font-semibold text-gray-900">{curso.titulo}</h1>
            <EstadoBadge estado={curso.estado} />
          </div>
          <a
            href={`/aula/${curso.slug}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 inline-flex items-center gap-1 text-sm text-gray-400 hover:text-gray-700 font-mono"
          >
            /aula/{curso.slug}
            <ExternalLink size={12} />
          </a>
        </div>

        {/* Estado rápido */}
        <div className="inline-flex p-1 bg-gray-100 rounded-lg self-start" role="radiogroup" aria-label="Estado del curso">
          {(Object.keys(ESTADO_LABEL) as Estado[]).map((e) => (
            <button
              key={e}
              role="radio"
              aria-checked={curso.estado === e}
              disabled={savingEstado}
              onClick={() => cambiarEstado(e)}
              className={`relative px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                curso.estado === e ? "text-gray-900" : "text-gray-500 hover:text-gray-800"
              }`}
            >
              {curso.estado === e && (
                <motion.span
                  layoutId="estado-pill"
                  className="absolute inset-0 bg-white rounded-md shadow-sm"
                  transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                />
              )}
              <span className="relative">{ESTADO_LABEL[e]}</span>
            </button>
          ))}
        </div>
      </div>

      {curso.estado === "borrador" && (
        <p className="mb-6 text-sm text-amber-800 bg-amber-50 border border-amber-100 px-4 py-3 rounded-lg">
          Este curso está en borrador: los alumnos inscriptos todavía no lo ven en su aula. Pasalo a <strong>Activo</strong> cuando esté listo.
        </p>
      )}

      <div className="flex gap-1 border-b border-gray-200 mb-6">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`relative px-4 py-2.5 text-sm font-medium -mb-px transition-colors ${
              tab === t.id ? "text-gray-900" : "text-gray-400 hover:text-gray-700"
            }`}
          >
            {t.label}
            {tab === t.id && (
              <motion.span
                layoutId="curso-tab"
                className="absolute left-0 right-0 bottom-0 h-0.5 bg-gray-900"
                transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
              />
            )}
          </button>
        ))}
      </div>

      {tab === "clases" && <ClasesPanel cursoId={curso.id} />}
      {tab === "alumnos" && <AlumnosPanel cursoId={curso.id} cursoTitulo={curso.titulo} horarios={curso.horarios ?? []} />}
      {tab === "ajustes" && (
        <AjustesPanel curso={curso} onSaved={setCurso} onDeleted={() => router.replace("/admin/cursos")} />
      )}
    </div>
  );
}
