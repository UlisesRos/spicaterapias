"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Loader2, ArrowRight, Users, PlayCircle, X, CalendarClock } from "lucide-react";
import { EstadoBadge, Field, btnPrimary, btnSecondary, inputCls, type Estado } from "@/components/admin/aula/ui";
import HorariosEditor, { fromDrafts, type HorarioDraft } from "@/components/admin/aula/HorariosEditor";
import { formatHorario, type Horario } from "@/lib/aula/horarios";

type CursoAdmin = {
  id: string;
  slug: string;
  titulo: string;
  subtitulo: string | null;
  modalidad: string | null;
  fecha_inicio: string | null;
  estado: Estado;
  clases: number;
  clasesConVideo: number;
  alumnos: number;
  horarios: Horario[];
};

export default function AdminCursosPage() {
  const [cursos, setCursos] = useState<CursoAdmin[]>([]);
  const [loading, setLoading] = useState(true);
  const [creando, setCreando] = useState(false);

  useEffect(() => {
    fetch("/api/admin/cursos")
      .then((r) => r.json())
      .then((d) => setCursos(Array.isArray(d) ? d : []))
      .catch(() => setCursos([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="p-6 max-w-5xl">
      <div className="flex items-start justify-between gap-4 mb-6">
        <div>
          <h1 className="text-xl font-semibold text-gray-900 mb-1">Cursos</h1>
          <p className="text-sm text-gray-400">
            Cada curso tiene sus clases, su material y sus alumnos. Los alumnos entran desde{" "}
            <span className="font-mono text-gray-500">/aula</span>.
          </p>
        </div>
        {!creando && (
          <button onClick={() => setCreando(true)} className={btnPrimary}>
            <Plus size={15} />
            Nuevo curso
          </button>
        )}
      </div>

      <AnimatePresence initial={false}>
        {creando && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
            className="overflow-hidden"
          >
            <NuevoCurso
              onCancel={() => setCreando(false)}
              onCreated={(c) => {
                setCursos((prev) => [...prev, c]);
                setCreando(false);
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {loading ? (
        <div className="grid sm:grid-cols-2 gap-3">
          {[0, 1].map((i) => (
            <div key={i} className="h-40 bg-white border border-gray-200 rounded-xl animate-pulse" />
          ))}
        </div>
      ) : cursos.length === 0 ? (
        <p className="text-center text-gray-400 py-16">
          Todavía no hay cursos. Si es la primera vez, corré la migración{" "}
          <span className="font-mono">supabase/migrations/20261202_plataforma_cursos.sql</span>.
        </p>
      ) : (
        <div className="grid sm:grid-cols-2 gap-3">
          {cursos.map((c) => (
            <Link
              key={c.id}
              href={`/admin/cursos/${c.id}`}
              className="group bg-white border border-gray-200 rounded-xl p-5 hover:border-gray-400 transition-colors flex flex-col"
            >
              <div className="flex items-start justify-between gap-3">
                <h2 className="font-semibold text-gray-900 leading-snug">{c.titulo}</h2>
                <EstadoBadge estado={c.estado} />
              </div>
              {c.modalidad && <p className="text-sm text-gray-400 mt-1">{c.modalidad}</p>}
              {c.horarios?.length > 0 && (
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {c.horarios.map((h) => (
                    <li
                      key={h.id}
                      className="inline-flex items-center gap-1.5 rounded-md bg-gray-50 px-2 py-1 text-xs text-gray-600 tabular-nums"
                    >
                      <CalendarClock size={12} className="text-gray-400" />
                      {formatHorario(h)}
                    </li>
                  ))}
                </ul>
              )}
              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-1 text-sm text-gray-500">
                <span className="inline-flex items-center gap-1.5">
                  <PlayCircle size={14} className="text-gray-400" />
                  {c.clases} {c.clases === 1 ? "clase" : "clases"}
                  {c.clases > 0 && <span className="text-gray-400">({c.clasesConVideo} con video)</span>}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users size={14} className="text-gray-400" />
                  {c.alumnos} {c.alumnos === 1 ? "alumno" : "alumnos"}
                </span>
              </div>
              <span className="mt-auto pt-5 inline-flex items-center gap-1.5 text-sm font-medium text-gray-900">
                Gestionar
                <ArrowRight size={14} className="transition-transform duration-200 group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

function NuevoCurso({ onCancel, onCreated }: { onCancel: () => void; onCreated: (c: CursoAdmin) => void }) {
  const [titulo, setTitulo] = useState("");
  const [modalidad, setModalidad] = useState("Presencial y online");
  const [fecha, setFecha] = useState("");
  const [horarios, setHorarios] = useState<HorarioDraft[]>([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!titulo.trim()) return setError("Poné un nombre para el curso.");
    setSaving(true);
    setError("");
    const res = await fetch("/api/admin/cursos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ titulo, modalidad, fecha_inicio: fecha, horarios: fromDrafts(horarios) }),
    }).catch(() => null);
    setSaving(false);
    if (!res) return setError("No se pudo conectar. Revisá tu conexión y probá de nuevo.");
    const data = await res.json().catch(() => ({}));
    if (!res.ok) return setError(data.error ?? "No se pudo crear el curso.");
    if (data.avisoHorarios) window.alert(data.avisoHorarios);
    onCreated(data);
  }

  return (
    <form onSubmit={submit} className="bg-white border border-gray-200 rounded-xl p-5 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-medium text-gray-700">Nuevo curso</h2>
        <button type="button" onClick={onCancel} className="text-gray-400 hover:text-gray-700" aria-label="Cancelar">
          <X size={16} />
        </button>
      </div>
      <div className="grid sm:grid-cols-[2fr_1.4fr_1fr] gap-3">
        <Field label="Nombre">
          <input autoFocus value={titulo} onChange={(e) => setTitulo(e.target.value)} placeholder="Ej: Constelaciones Familiares" className={inputCls} />
        </Field>
        <Field label="Modalidad">
          <input value={modalidad} onChange={(e) => setModalidad(e.target.value)} className={inputCls} />
        </Field>
        <Field label="Fecha de inicio">
          <input type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} className={inputCls} />
        </Field>
      </div>
      <div className="mt-5">
        <Field
          label="Días y horarios"
          hint="Una opción por cada día y horario en que se da el curso. Al dar acceso, elegís a cuál va cada alumno."
        >
          <HorariosEditor value={horarios} onChange={setHorarios} />
        </Field>
      </div>
      <p className="mt-4 text-[11px] text-gray-400">
        El curso se crea como borrador: los alumnos no lo ven hasta que lo pases a Activo.
      </p>
      {error && <p className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded-lg mt-3">{error}</p>}
      <div className="mt-4 flex gap-2">
        <button type="submit" disabled={saving} className={btnPrimary}>
          {saving ? <Loader2 size={15} className="animate-spin" /> : <Plus size={15} />}
          Crear curso
        </button>
        <button type="button" onClick={onCancel} className={btnSecondary}>
          Cancelar
        </button>
      </div>
    </form>
  );
}
