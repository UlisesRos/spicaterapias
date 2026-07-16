"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  Plus,
  Trash2,
  Check,
  Loader2,
  Video,
  CircleAlert,
} from "lucide-react";
import CursosTabs from "@/components/admin/CursosTabs";
import { extractYouTubeId } from "@/lib/youtube";

type Bloque = { _key: string; titulo: string; cuerpo: string };

type Clase = {
  id: string;
  titulo: string;
  descripcion: string | null;
  orden: number;
  youtube_id: string;
  duracion: string | null;
  contenido: { id: string; titulo: string; cuerpo: string }[];
};

function uid() {
  return typeof crypto !== "undefined" && crypto.randomUUID
    ? crypto.randomUUID()
    : Math.random().toString(36).slice(2);
}

export default function AdminClasesPage() {
  const [clases, setClases] = useState<Clase[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);

  async function fetchClases() {
    const res = await fetch("/api/admin/cursos/videos");
    const data = await res.json().catch(() => []);
    setClases(Array.isArray(data) ? data : []);
    setLoading(false);
  }

  useEffect(() => {
    fetchClases();
  }, []);

  async function handleAdd() {
    setAdding(true);
    const res = await fetch("/api/admin/cursos/videos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ titulo: "Clase nueva" }),
    });
    setAdding(false);
    if (res.ok) {
      const nueva: Clase = await res.json();
      setClases((prev) => [...prev, { ...nueva, contenido: nueva.contenido ?? [] }]);
      setExpandedId(nueva.id);
    }
  }

  function handleUpdated(updated: Clase) {
    setClases((prev) =>
      prev
        .map((c) => (c.id === updated.id ? updated : c))
        .sort((a, b) => a.orden - b.orden)
    );
  }

  function handleDeleted(id: string) {
    setClases((prev) => prev.filter((c) => c.id !== id));
    if (expandedId === id) setExpandedId(null);
  }

  return (
    <div className="p-6">
      <h1 className="text-xl font-semibold text-gray-900 mb-1">Curso de Tarot Terapéutico</h1>
      <p className="text-sm text-gray-400 mb-5">Gestioná los alumnos y las clases del curso.</p>

      <CursosTabs />

      <div className="flex items-baseline justify-between gap-4 mb-6">
        <h2 className="text-base font-semibold text-gray-900">Clases</h2>
        {!loading && (
          <span className="text-sm text-gray-400">
            {clases.length} {clases.length === 1 ? "clase" : "clases"}
          </span>
        )}
      </div>

      {loading ? (
        <div className="space-y-2">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="bg-white border border-gray-200 rounded-xl h-16 animate-pulse" />
          ))}
        </div>
      ) : (
        <>
          <div className="space-y-2">
            {clases.map((clase) => (
              <ClaseEditor
                key={clase.id}
                clase={clase}
                expanded={expandedId === clase.id}
                onToggle={() => setExpandedId((prev) => (prev === clase.id ? null : clase.id))}
                onUpdated={handleUpdated}
                onDeleted={handleDeleted}
              />
            ))}
          </div>

          {clases.length === 0 && (
            <p className="text-center text-gray-400 py-12">
              Todavía no hay clases. Agregá la primera con el botón de abajo.
            </p>
          )}

          <button
            onClick={handleAdd}
            disabled={adding}
            className="mt-4 inline-flex items-center gap-2 py-2.5 px-4 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800 disabled:opacity-50 transition-colors active:scale-[0.98]"
          >
            {adding ? <Loader2 size={15} className="animate-spin" /> : <Plus size={15} />}
            Agregar clase
          </button>
        </>
      )}
    </div>
  );
}

/* ─── Editor de una clase (acordeón) ──────────────────────────── */

function ClaseEditor({
  clase,
  expanded,
  onToggle,
  onUpdated,
  onDeleted,
}: {
  clase: Clase;
  expanded: boolean;
  onToggle: () => void;
  onUpdated: (c: Clase) => void;
  onDeleted: (id: string) => void;
}) {
  const [titulo, setTitulo] = useState(clase.titulo);
  const [descripcion, setDescripcion] = useState(clase.descripcion ?? "");
  const [orden, setOrden] = useState(String(clase.orden));
  const [youtubeId, setYoutubeId] = useState(clase.youtube_id);
  const [duracion, setDuracion] = useState(clase.duracion ?? "");
  const [bloques, setBloques] = useState<Bloque[]>(
    (clase.contenido ?? []).map((c) => ({ _key: c.id, titulo: c.titulo, cuerpo: c.cuerpo }))
  );
  const [saveState, setSaveState] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const hasVideo = extractYouTubeId(youtubeId).length === 11;

  async function handleSave() {
    if (!titulo.trim()) {
      setErrorMsg("El título es obligatorio.");
      setSaveState("error");
      return;
    }
    setSaveState("saving");
    setErrorMsg("");

    const res = await fetch(`/api/admin/cursos/videos/${clase.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        titulo,
        descripcion,
        orden,
        youtube_id: youtubeId,
        duracion,
        contenido: bloques.map((b) => ({ titulo: b.titulo, cuerpo: b.cuerpo })),
      }),
    });

    if (res.ok) {
      const updated: Clase = await res.json();
      // Reflejar el youtube_id normalizado que devolvió el server
      setYoutubeId(updated.youtube_id);
      onUpdated(updated);
      setSaveState("saved");
      setTimeout(() => setSaveState("idle"), 2000);
    } else {
      const data = await res.json().catch(() => ({}));
      setErrorMsg(data.error ?? "No se pudo guardar.");
      setSaveState("error");
    }
  }

  async function handleDelete() {
    if (!window.confirm(`¿Eliminar "${clase.titulo}"? Se borra la clase y su contenido teórico.`)) {
      return;
    }
    await fetch(`/api/admin/cursos/videos/${clase.id}`, { method: "DELETE" });
    onDeleted(clase.id);
  }

  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
      {/* Cabecera del acordeón */}
      <button
        onClick={onToggle}
        className="w-full flex items-center gap-4 px-4 py-3.5 text-left hover:bg-gray-50/70 transition-colors"
        aria-expanded={expanded}
      >
        <span className="font-mono text-xs text-gray-400 w-6 flex-shrink-0 text-center">
          {String(clase.orden).padStart(2, "0")}
        </span>
        <span className="flex-1 min-w-0">
          <span className="block font-medium text-sm text-gray-900 truncate">{titulo || "Sin título"}</span>
          <span className="flex items-center gap-2 mt-1">
            <span
              className={`inline-flex items-center gap-1 text-[11px] px-1.5 py-0.5 rounded-full ${
                hasVideo ? "bg-green-50 text-green-700" : "bg-gray-100 text-gray-400"
              }`}
            >
              <Video size={11} />
              {hasVideo ? "Video" : "Sin video"}
            </span>
            {bloques.length > 0 && (
              <span className="text-[11px] text-gray-400">
                {bloques.length} {bloques.length === 1 ? "sección" : "secciones"}
              </span>
            )}
          </span>
        </span>
        <motion.span
          animate={{ rotate: expanded ? 180 : 0 }}
          transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="flex-shrink-0 text-gray-400"
        >
          <ChevronDown size={18} />
        </motion.span>
      </button>

      {/* Cuerpo editable */}
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-5 pt-1 border-t border-gray-100 space-y-4">
              {/* Orden + Duración */}
              <div className="grid grid-cols-2 gap-3">
                <Field label="Orden">
                  <input
                    type="number"
                    value={orden}
                    onChange={(e) => setOrden(e.target.value)}
                    className={inputCls}
                  />
                </Field>
                <Field label="Duración">
                  <input
                    value={duracion}
                    onChange={(e) => setDuracion(e.target.value)}
                    placeholder="45:00"
                    className={inputCls}
                  />
                </Field>
              </div>

              {/* Título */}
              <Field label="Título de la clase">
                <input value={titulo} onChange={(e) => setTitulo(e.target.value)} className={inputCls} />
              </Field>

              {/* YouTube */}
              <Field label="Video de YouTube">
                <input
                  value={youtubeId}
                  onChange={(e) => setYoutubeId(e.target.value)}
                  placeholder="Pegá el link de YouTube o el ID"
                  className={inputCls}
                />
                <p className="mt-1 text-[11px] text-gray-400">
                  Pegá el link completo (ej: https://youtu.be/dQw4w9WgXcQ) o solo el ID. Usá videos{" "}
                  <span className="font-medium">ocultos / unlisted</span>.
                </p>
              </Field>

              {/* Descripción */}
              <Field label="Descripción breve">
                <textarea
                  value={descripcion}
                  onChange={(e) => setDescripcion(e.target.value)}
                  rows={2}
                  placeholder="Resumen corto que se ve en la grilla del aula."
                  className={`${inputCls} resize-y`}
                />
              </Field>

              {/* Contenido teórico */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-xs font-medium text-gray-500">Contenido teórico</label>
                  <span className="text-[11px] text-gray-300">Se muestra debajo del video</span>
                </div>

                <div className="space-y-2.5">
                  {bloques.map((b, i) => (
                    <div key={b._key} className="rounded-lg border border-gray-200 bg-gray-50 p-3">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[11px] font-medium text-gray-400">Sección {i + 1}</span>
                        <button
                          onClick={() =>
                            setBloques((prev) => prev.filter((x) => x._key !== b._key))
                          }
                          className="text-gray-300 hover:text-red-600 transition-colors"
                          title="Eliminar sección"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                      <input
                        value={b.titulo}
                        onChange={(e) =>
                          setBloques((prev) =>
                            prev.map((x) => (x._key === b._key ? { ...x, titulo: e.target.value } : x))
                          )
                        }
                        placeholder="Título de la sección (opcional)"
                        className={`${inputCls} mb-2 bg-white`}
                      />
                      <textarea
                        value={b.cuerpo}
                        onChange={(e) =>
                          setBloques((prev) =>
                            prev.map((x) => (x._key === b._key ? { ...x, cuerpo: e.target.value } : x))
                          )
                        }
                        rows={4}
                        placeholder="Escribí el contenido de esta sección. Dejá una línea en blanco para separar párrafos."
                        className={`${inputCls} resize-y bg-white`}
                      />
                    </div>
                  ))}
                </div>

                <button
                  onClick={() =>
                    setBloques((prev) => [...prev, { _key: uid(), titulo: "", cuerpo: "" }])
                  }
                  className="mt-2.5 inline-flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
                >
                  <Plus size={15} />
                  Agregar sección
                </button>
              </div>

              {/* Error */}
              {saveState === "error" && errorMsg && (
                <p className="flex items-center gap-1.5 text-sm text-red-600 bg-red-50 px-3 py-2 rounded-lg">
                  <CircleAlert size={14} />
                  {errorMsg}
                </p>
              )}

              {/* Acciones */}
              <div className="flex items-center justify-between gap-3 pt-1">
                <button
                  onClick={handleSave}
                  disabled={saveState === "saving"}
                  className="inline-flex items-center gap-2 py-2 px-4 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800 disabled:opacity-50 transition-colors active:scale-[0.98]"
                >
                  {saveState === "saving" && <Loader2 size={15} className="animate-spin" />}
                  {saveState === "saved" && <Check size={15} />}
                  {saveState === "saving"
                    ? "Guardando…"
                    : saveState === "saved"
                    ? "Guardado"
                    : "Guardar cambios"}
                </button>

                <button
                  onClick={handleDelete}
                  className="inline-flex items-center gap-1.5 py-2 px-3 text-sm font-medium text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 size={15} />
                  Eliminar clase
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const inputCls =
  "w-full px-3 py-2 border border-gray-300 rounded-lg text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-xs font-medium text-gray-500 mb-1">{label}</label>
      {children}
    </div>
  );
}
