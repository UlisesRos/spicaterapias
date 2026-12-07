"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUp,
  Check,
  ChevronDown,
  CircleAlert,
  Eye,
  EyeOff,
  FileText,
  Loader2,
  Plus,
  Trash2,
  Upload,
  Video,
  CalendarDays,
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import { parseVideoInput, videoDisplayUrl } from "@/lib/aula/video";
import { Field, Toggle, btnPrimary, btnSecondary, inputCls } from "./ui";

type Clase = {
  id: string;
  titulo: string;
  descripcion: string | null;
  orden: number;
  duracion: string | null;
  video_ref: string | null;
  video_provider: "youtube" | "vimeo";
  pdf_path: string | null;
  pdf_nombre: string | null;
  fecha_clase: string | null;
  publicado: boolean;
  contenido: { id: string; titulo: string; cuerpo: string }[];
};

type Bloque = { _key: string; titulo: string; cuerpo: string };

const uid = () => (typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2));
const EASE = [0.23, 1, 0.32, 1] as const;

export default function ClasesPanel({ cursoId }: { cursoId: string }) {
  const [clases, setClases] = useState<Clase[]>([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    fetch(`/api/admin/cursos/${cursoId}/clases`)
      .then((r) => r.json())
      .then((d) => setClases(Array.isArray(d) ? d : []))
      .catch(() => window.alert("No se pudieron cargar las clases. Recargá la página."))
      .finally(() => setLoading(false));
  }, [cursoId]);

  async function add() {
    setAdding(true);
    const res = await fetch(`/api/admin/cursos/${cursoId}/clases`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ titulo: `Clase ${clases.length + 1}` }),
    }).catch(() => null);
    setAdding(false);
    if (!res?.ok) {
      window.alert("No se pudo agregar la clase. Probá de nuevo.");
      return;
    }
    {
      const nueva: Clase = await res.json();
      setClases((p) => [...p, nueva]);
      setExpanded(nueva.id);
    }
  }

  async function move(index: number, dir: -1 | 1) {
    const j = index + dir;
    if (j < 0 || j >= clases.length) return;
    const next = [...clases];
    [next[index], next[j]] = [next[j], next[index]];
    const renum = next.map((c, i) => ({ ...c, orden: i + 1 }));
    const antes = clases;
    setClases(renum);
    const res = await fetch(`/api/admin/cursos/${cursoId}/clases/orden`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ids: renum.map((c) => c.id) }),
    }).catch(() => null);
    if (!res?.ok) {
      setClases(antes);
      window.alert("No se pudo cambiar el orden. Probá de nuevo.");
    }
  }

  if (loading) {
    return (
      <div className="space-y-2">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="h-16 bg-white border border-gray-200 rounded-xl animate-pulse" />
        ))}
      </div>
    );
  }

  const publicadas = clases.filter((c) => c.publicado).length;

  return (
    <div>
      <div className="flex items-baseline justify-between gap-4 mb-4">
        <p className="text-sm text-gray-500">
          {clases.length} {clases.length === 1 ? "clase" : "clases"} · {publicadas} visibles para los alumnos
        </p>
      </div>

      <div className="mb-4 text-[13px] text-gray-500 bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 leading-relaxed">
        Podés crear las clases de antemano con su fecha y marcarlas como visibles: los alumnos las ven en el recorrido como
        &quot;próximamente&quot;. Después de cada encuentro pegás el link del video y subís el PDF.
      </div>

      <div className="space-y-2">
        {clases.map((c, i) => (
          <ClaseEditor
            key={c.id}
            clase={c}
            expanded={expanded === c.id}
            onToggle={() => setExpanded((p) => (p === c.id ? null : c.id))}
            onUpdated={(u) => setClases((p) => p.map((x) => (x.id === u.id ? u : x)))}
            onDeleted={() => setClases((p) => p.filter((x) => x.id !== c.id).map((x, k) => ({ ...x, orden: k + 1 })))}
            onMoveUp={i > 0 ? () => move(i, -1) : undefined}
            onMoveDown={i < clases.length - 1 ? () => move(i, 1) : undefined}
          />
        ))}
      </div>

      {clases.length === 0 && <p className="text-center text-gray-400 py-12">Todavía no hay clases. Agregá la primera.</p>}

      <button onClick={add} disabled={adding} className={`${btnPrimary} mt-4`}>
        {adding ? <Loader2 size={15} className="animate-spin" /> : <Plus size={15} />}
        Agregar clase
      </button>
    </div>
  );
}

/* ─── Editor de una clase ─────────────────────────────────────── */

function ClaseEditor({
  clase,
  expanded,
  onToggle,
  onUpdated,
  onDeleted,
  onMoveUp,
  onMoveDown,
}: {
  clase: Clase;
  expanded: boolean;
  onToggle: () => void;
  onUpdated: (c: Clase) => void;
  onDeleted: () => void;
  onMoveUp?: () => void;
  onMoveDown?: () => void;
}) {
  const [titulo, setTitulo] = useState(clase.titulo);
  const [descripcion, setDescripcion] = useState(clase.descripcion ?? "");
  const [duracion, setDuracion] = useState(clase.duracion ?? "");
  const [fecha, setFecha] = useState(clase.fecha_clase ?? "");
  const [video, setVideo] = useState(videoDisplayUrl(clase.video_provider, clase.video_ref));
  const [publicado, setPublicado] = useState(clase.publicado);
  const [bloques, setBloques] = useState<Bloque[]>(clase.contenido.map((b) => ({ _key: b.id, titulo: b.titulo, cuerpo: b.cuerpo })));
  const [state, setState] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [error, setError] = useState("");

  const parsed = parseVideoInput(video);
  const videoInvalido = video.trim().length > 0 && !parsed;

  async function save() {
    if (!titulo.trim()) {
      setError("El título es obligatorio.");
      setState("error");
      return;
    }
    if (videoInvalido) {
      setError("No reconocemos ese link de video. Pegá un link de YouTube o de Vimeo.");
      setState("error");
      return;
    }
    setState("saving");
    setError("");
    const res = await fetch(`/api/admin/clases/${clase.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        titulo,
        descripcion,
        duracion,
        fecha_clase: fecha,
        video,
        publicado,
        contenido: bloques.map((b) => ({ titulo: b.titulo, cuerpo: b.cuerpo })),
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setError(data.error ?? "No se pudo guardar.");
      setState("error");
      return;
    }
    onUpdated(data);
    setVideo(videoDisplayUrl(data.video_provider, data.video_ref));
    setState("saved");
    setTimeout(() => setState("idle"), 1800);
  }

  async function quickPublish(v: boolean) {
    setPublicado(v);
    const res = await fetch(`/api/admin/clases/${clase.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ publicado: v }),
    }).catch(() => null);
    if (res?.ok) onUpdated(await res.json());
    else setPublicado(!v);
  }

  async function remove() {
    if (!window.confirm(`¿Eliminar "${clase.titulo}"? Se borran el video asociado, el PDF y el avance de los alumnos en esta clase.`)) return;
    const res = await fetch(`/api/admin/clases/${clase.id}`, { method: "DELETE" }).catch(() => null);
    if (!res?.ok) {
      window.alert("No se pudo eliminar la clase. Probá de nuevo.");
      return;
    }
    onDeleted();
  }

  const fechaCorta = clase.fecha_clase
    ? new Date(`${clase.fecha_clase}T12:00:00`).toLocaleDateString("es-AR", { day: "numeric", month: "short" })
    : null;

  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
      <div className="flex items-center">
        <div className="flex flex-col pl-2">
          <button
            onClick={onMoveUp}
            disabled={!onMoveUp}
            className="p-1 text-gray-300 hover:text-gray-700 disabled:opacity-0"
            aria-label="Subir clase"
          >
            <ArrowUp size={13} />
          </button>
          <button
            onClick={onMoveDown}
            disabled={!onMoveDown}
            className="p-1 text-gray-300 hover:text-gray-700 disabled:opacity-0"
            aria-label="Bajar clase"
          >
            <ArrowDown size={13} />
          </button>
        </div>

        <button
          onClick={onToggle}
          aria-expanded={expanded}
          className="flex-1 min-w-0 flex items-center gap-3 px-3 py-3.5 text-left hover:bg-gray-50/70 transition-colors"
        >
          <span className="font-mono text-xs text-gray-400 w-6 text-center shrink-0">{String(clase.orden).padStart(2, "0")}</span>
          <span className="flex-1 min-w-0">
            <span className="block font-medium text-sm text-gray-900 truncate">{clase.titulo}</span>
            <span className="flex flex-wrap items-center gap-1.5 mt-1">
              <Chip on={!!clase.video_ref} icon={<Video size={11} />}>
                {clase.video_ref ? (clase.video_provider === "vimeo" ? "Vimeo" : "YouTube") : "Sin video"}
              </Chip>
              <Chip on={!!clase.pdf_path} icon={<FileText size={11} />}>
                {clase.pdf_path ? "PDF" : "Sin PDF"}
              </Chip>
              {clase.contenido.length > 0 && <Chip on icon={<FileText size={11} />}>Texto</Chip>}
              {fechaCorta && (
                <span className="inline-flex items-center gap-1 text-[11px] text-gray-400">
                  <CalendarDays size={11} />
                  {fechaCorta}
                </span>
              )}
            </span>
          </span>
          <span
            className={`hidden sm:inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full shrink-0 ${
              clase.publicado ? "bg-green-50 text-green-700" : "bg-gray-100 text-gray-500"
            }`}
          >
            {clase.publicado ? <Eye size={11} /> : <EyeOff size={11} />}
            {clase.publicado ? "Visible" : "Oculta"}
          </span>
          <ChevronDown
            size={18}
            className={`text-gray-400 shrink-0 transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
          />
        </button>
      </div>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: EASE }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-5 pt-4 border-t border-gray-100 space-y-5">
              <Toggle checked={publicado} onChange={quickPublish} label="Visible para los alumnos" />

              <Field label="Título de la clase">
                <input value={titulo} onChange={(e) => setTitulo(e.target.value)} className={inputCls} />
              </Field>

              <div className="grid grid-cols-2 gap-3">
                <Field label="Fecha del encuentro" hint="Opcional. Se muestra en el recorrido.">
                  <input type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} className={inputCls} />
                </Field>
                <Field label="Duración">
                  <input value={duracion} onChange={(e) => setDuracion(e.target.value)} placeholder="1 h 45 min" className={inputCls} />
                </Field>
              </div>

              <Field
                label="Video de la clase"
                hint={
                  videoInvalido ? (
                    <span className="text-red-600">No reconocemos ese link.</span>
                  ) : (
                    <>
                      Pegá el link de YouTube (subido como <strong>No listado</strong>) o de Vimeo. Dejalo vacío si todavía no está.
                    </>
                  )
                }
              >
                <div className="flex gap-3 items-start">
                  <input
                    value={video}
                    onChange={(e) => setVideo(e.target.value)}
                    placeholder="https://youtu.be/…"
                    className={inputCls}
                  />
                  {parsed?.provider === "youtube" && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={`https://i.ytimg.com/vi/${parsed.ref}/mqdefault.jpg`}
                      alt=""
                      onError={(e) => (e.currentTarget.style.display = "none")}
                      className="hidden sm:block h-[38px] w-[68px] rounded object-cover border border-gray-200 shrink-0"
                    />
                  )}
                </div>
              </Field>

              <Field label="Descripción" hint="Resumen de lo que se vio en la clase.">
                <textarea value={descripcion} onChange={(e) => setDescripcion(e.target.value)} rows={3} className={`${inputCls} resize-y`} />
              </Field>

              <PdfField clase={clase} onUpdated={onUpdated} />

              {/* Texto */}
              <div>
                <div className="flex items-baseline justify-between mb-2">
                  <span className="block text-xs font-medium text-gray-500">Material en texto (opcional)</span>
                  <span className="text-[11px] text-gray-400">Se lee directo en el aula</span>
                </div>
                <div className="space-y-2.5">
                  {bloques.map((b, i) => (
                    <div key={b._key} className="rounded-lg border border-gray-200 bg-gray-50 p-3">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[11px] font-medium text-gray-400">Sección {i + 1}</span>
                        <button
                          onClick={() => setBloques((p) => p.filter((x) => x._key !== b._key))}
                          className="text-gray-300 hover:text-red-600"
                          aria-label="Eliminar sección"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                      <input
                        value={b.titulo}
                        onChange={(e) => setBloques((p) => p.map((x) => (x._key === b._key ? { ...x, titulo: e.target.value } : x)))}
                        placeholder="Subtítulo (opcional)"
                        className={`${inputCls} mb-2`}
                      />
                      <textarea
                        value={b.cuerpo}
                        onChange={(e) => setBloques((p) => p.map((x) => (x._key === b._key ? { ...x, cuerpo: e.target.value } : x)))}
                        rows={5}
                        placeholder="Dejá una línea en blanco para separar párrafos."
                        className={`${inputCls} resize-y`}
                      />
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => setBloques((p) => [...p, { _key: uid(), titulo: "", cuerpo: "" }])}
                  className="mt-2.5 inline-flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-gray-900"
                >
                  <Plus size={15} />
                  Agregar sección de texto
                </button>
              </div>

              {state === "error" && error && (
                <p className="flex items-center gap-1.5 text-sm text-red-600 bg-red-50 px-3 py-2 rounded-lg">
                  <CircleAlert size={14} />
                  {error}
                </p>
              )}

              <div className="flex items-center justify-between gap-3 pt-1">
                <button onClick={save} disabled={state === "saving"} className={btnPrimary}>
                  {state === "saving" ? <Loader2 size={15} className="animate-spin" /> : state === "saved" ? <Check size={15} /> : null}
                  {state === "saving" ? "Guardando…" : state === "saved" ? "Guardado" : "Guardar clase"}
                </button>
                <button
                  onClick={remove}
                  className="inline-flex items-center gap-1.5 py-2 px-3 text-sm font-medium text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 size={15} />
                  Eliminar
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Chip({ on, icon, children }: { on: boolean; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <span
      className={`inline-flex items-center gap-1 text-[11px] px-1.5 py-0.5 rounded-full ${
        on ? "bg-green-50 text-green-700" : "bg-gray-100 text-gray-400"
      }`}
    >
      {icon}
      {children}
    </span>
  );
}

/* ─── Subida del PDF (directo a Supabase Storage con URL firmada) ── */

function PdfField({ clase, onUpdated }: { clase: Clase; onUpdated: (c: Clase) => void }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [state, setState] = useState<"idle" | "uploading" | "error">("idle");
  const [error, setError] = useState("");
  const [drag, setDrag] = useState(false);

  async function upload(file: File) {
    if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
      setError("Tiene que ser un archivo PDF.");
      setState("error");
      return;
    }
    if (file.size > 50 * 1024 * 1024) {
      setError("El PDF supera los 50 MB.");
      setState("error");
      return;
    }
    setState("uploading");
    setError("");
    try {
      const prep = await fetch(`/api/admin/clases/${clase.id}/pdf`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ size: file.size }),
      });
      const { path, token, error: prepError } = await prep.json();
      if (!prep.ok) throw new Error(prepError);

      const { error: upError } = await supabase.storage
        .from("course-materials")
        .uploadToSignedUrl(path, token, file, { contentType: "application/pdf" });
      if (upError) throw new Error(upError.message);

      const done = await fetch(`/api/admin/clases/${clase.id}/pdf`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ path, nombre: file.name }),
      });
      const d = await done.json();
      if (!done.ok) throw new Error(d.error);
      onUpdated({ ...clase, pdf_path: d.pdf_path, pdf_nombre: d.pdf_nombre });
      setState("idle");
    } catch (e) {
      setError((e as Error).message || "No se pudo subir el PDF.");
      setState("error");
    }
  }

  async function quitar() {
    if (!window.confirm("¿Quitar el PDF de esta clase?")) return;
    const res = await fetch(`/api/admin/clases/${clase.id}/pdf`, { method: "DELETE" }).catch(() => null);
    if (!res?.ok) {
      window.alert("No se pudo quitar el PDF. Probá de nuevo.");
      return;
    }
    onUpdated({ ...clase, pdf_path: null, pdf_nombre: null });
  }

  return (
    <div>
      <span className="block text-xs font-medium text-gray-500 mb-1">Material en PDF</span>
      <input
        ref={inputRef}
        type="file"
        accept="application/pdf,.pdf"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) upload(f);
          e.target.value = "";
        }}
      />
      {clase.pdf_path ? (
        <div className="flex items-center gap-3 rounded-lg border border-gray-200 px-3 py-2.5">
          <FileText size={18} className="text-red-500 shrink-0" />
          <a
            href={`/api/admin/clases/${clase.id}/pdf`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 min-w-0 truncate text-sm text-gray-900 hover:underline"
          >
            {clase.pdf_nombre}
          </a>
          <button onClick={() => inputRef.current?.click()} disabled={state === "uploading"} className={btnSecondary}>
            {state === "uploading" ? <Loader2 size={14} className="animate-spin" /> : <Upload size={14} />}
            Reemplazar
          </button>
          <button onClick={quitar} className="p-2 text-gray-400 hover:text-red-600" aria-label="Quitar PDF">
            <Trash2 size={15} />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => {
            e.preventDefault();
            setDrag(true);
          }}
          onDragLeave={() => setDrag(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDrag(false);
            const f = e.dataTransfer.files?.[0];
            if (f) upload(f);
          }}
          disabled={state === "uploading"}
          className={`w-full flex flex-col items-center gap-1.5 rounded-lg border border-dashed px-4 py-6 text-sm transition-colors ${
            drag ? "border-gray-900 bg-gray-50" : "border-gray-300 hover:border-gray-400 hover:bg-gray-50/60"
          }`}
        >
          {state === "uploading" ? (
            <>
              <Loader2 size={18} className="animate-spin text-gray-500" />
              <span className="text-gray-600">Subiendo PDF…</span>
            </>
          ) : (
            <>
              <Upload size={18} className="text-gray-400" />
              <span className="text-gray-700 font-medium">Subir PDF</span>
              <span className="text-[11px] text-gray-400">Arrastralo acá o hacé clic. Hasta 50 MB.</span>
            </>
          )}
        </button>
      )}
      {state === "error" && <p className="mt-1.5 text-xs text-red-600">{error}</p>}
      <p className="mt-1 text-[11px] text-gray-400">
        El PDF se guarda en un espacio privado. Los alumnos lo abren con un enlace que vence a los 5 minutos.
      </p>
    </div>
  );
}
