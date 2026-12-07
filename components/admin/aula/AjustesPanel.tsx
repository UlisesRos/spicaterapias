"use client";

import { useState } from "react";
import { Check, Loader2, Trash2 } from "lucide-react";
import { ESTADO_LABEL, Field, btnPrimary, inputCls, type Estado } from "./ui";
import HorariosEditor, { fromDrafts, toDrafts } from "./HorariosEditor";
import type { Horario } from "@/lib/aula/horarios";

export type CursoData = {
  id: string;
  slug: string;
  titulo: string;
  subtitulo: string | null;
  descripcion: string | null;
  modalidad: string | null;
  fecha_inicio: string | null;
  estado: Estado;
  horarios: Horario[];
};

export default function AjustesPanel({
  curso,
  onSaved,
  onDeleted,
}: {
  curso: CursoData;
  onSaved: (c: CursoData) => void;
  onDeleted: () => void;
}) {
  const [form, setForm] = useState({
    titulo: curso.titulo,
    slug: curso.slug,
    subtitulo: curso.subtitulo ?? "",
    descripcion: curso.descripcion ?? "",
    modalidad: curso.modalidad ?? "",
    fecha_inicio: curso.fecha_inicio ?? "",
    estado: curso.estado,
  });
  const [horarios, setHorarios] = useState(() => toDrafts(curso.horarios));
  const [state, setState] = useState<"idle" | "saving" | "saved">("idle");
  const [error, setError] = useState("");

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setState("saving");
    setError("");
    // El estado se cambia con el selector del encabezado: no se reenvía acá
    // (evita volver a un valor viejo si se cambió arriba después de abrir Ajustes).
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { estado: _estado, ...campos } = form;
    const res = await fetch(`/api/admin/cursos/${curso.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(campos),
    }).catch(() => null);
    if (!res) {
      setError("No se pudo conectar. Revisá tu conexión y probá de nuevo.");
      setState("idle");
      return;
    }
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setError(data.error ?? "No se pudo guardar.");
      setState("idle");
      return;
    }
    const resH = await fetch(`/api/admin/cursos/${curso.id}/horarios`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ horarios: fromDrafts(horarios) }),
    }).catch(() => null);
    const dataH = resH ? await resH.json().catch(() => ({})) : {};
    if (!resH || !resH.ok) {
      onSaved(data);
      setError(dataH.error ?? "Se guardó el curso, pero no los horarios.");
      setState("idle");
      return;
    }
    setHorarios(toDrafts(dataH));
    onSaved({ ...data, horarios: dataH });
    setForm((f) => ({ ...f, slug: data.slug }));
    setState("saved");
    setTimeout(() => setState("idle"), 1800);
  }

  async function borrar() {
    const escrito = window.prompt(
      `Esto borra el curso "${curso.titulo}" con todas sus clases, PDFs y el avance de los alumnos. Las cuentas de los alumnos se conservan.\n\nPara confirmar, escribí BORRAR:`
    );
    if (escrito?.trim().toUpperCase() !== "BORRAR") return;
    const res = await fetch(`/api/admin/cursos/${curso.id}`, { method: "DELETE" }).catch(() => null);
    if (!res?.ok) {
      window.alert("No se pudo borrar el curso. Probá de nuevo.");
      return;
    }
    onDeleted();
  }

  return (
    <div className="space-y-8">
      <form onSubmit={save} className="bg-white border border-gray-200 rounded-xl p-5 space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Nombre del curso">
            <input value={form.titulo} onChange={set("titulo")} className={inputCls} />
          </Field>
          <Field
            label="Dirección en el aula"
            hint={
              <>
                Los alumnos lo ven en <span className="font-mono">/aula/{form.slug || "…"}</span>. Si la cambiás, los enlaces viejos dejan de funcionar.
              </>
            }
          >
            <div className="flex items-center rounded-lg border border-gray-300 focus-within:ring-2 focus-within:ring-gray-900 focus-within:border-transparent">
              <span className="pl-3 text-sm text-gray-400 font-mono">/aula/</span>
              <input value={form.slug} onChange={set("slug")} className="flex-1 min-w-0 px-1 py-2 text-sm font-mono text-gray-900 rounded-lg focus:outline-none" />
            </div>
          </Field>
        </div>

        <Field label="Bajada" hint="Una frase que se ve debajo del nombre.">
          <input value={form.subtitulo} onChange={set("subtitulo")} className={inputCls} />
        </Field>

        <Field label="Descripción" hint="Se muestra en la página del curso, en la columna lateral.">
          <textarea value={form.descripcion} onChange={set("descripcion")} rows={4} className={`${inputCls} resize-y`} />
        </Field>

        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Modalidad">
            <input value={form.modalidad} onChange={set("modalidad")} placeholder="Presencial y online" className={inputCls} />
          </Field>
          <Field label="Fecha de inicio">
            <input type="date" value={form.fecha_inicio} onChange={set("fecha_inicio")} className={inputCls} />
          </Field>
        </div>

        <div className="border-t border-gray-100 pt-4">
          <Field
            label="Días y horarios"
            hint="Si quitás un horario, los alumnos asignados a él quedan sin horario hasta que les elijas otro."
          >
            <HorariosEditor value={horarios} onChange={setHorarios} />
          </Field>
        </div>

        {error && <p className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded-lg">{error}</p>}

        <button type="submit" disabled={state === "saving"} className={btnPrimary}>
          {state === "saving" ? <Loader2 size={15} className="animate-spin" /> : state === "saved" ? <Check size={15} /> : null}
          {state === "saving" ? "Guardando…" : state === "saved" ? "Guardado" : "Guardar cambios"}
        </button>
      </form>

      <div className="border border-red-100 rounded-xl p-5">
        <h3 className="text-sm font-medium text-gray-900">Borrar curso</h3>
        <p className="text-sm text-gray-500 mt-1 mb-4">
          Elimina el curso, sus clases y materiales. Si solo querés que deje de verse, pasalo a Borrador.
        </p>
        <button
          onClick={borrar}
          className="inline-flex items-center gap-1.5 py-2 px-3 text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
        >
          <Trash2 size={15} />
          Borrar curso
        </button>
      </div>
    </div>
  );
}
