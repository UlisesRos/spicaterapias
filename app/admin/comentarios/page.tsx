"use client";

import { useEffect, useState } from "react";
import { Check, X } from "lucide-react";
import type { Comentario } from "@/lib/supabase";

const ESTADO_STYLE = {
  pendiente: "bg-yellow-100 text-yellow-700",
  aprobado: "bg-green-100 text-green-700",
  rechazado: "bg-red-100 text-red-600",
};

export default function ComentariosPage() {
  const [comentarios, setComentarios] = useState<Comentario[]>([]);
  const [loading, setLoading] = useState(true);

  async function fetchComentarios() {
    const res = await fetch("/api/admin/comentarios");
    const data = await res.json();
    setComentarios(data);
    setLoading(false);
  }

  useEffect(() => { fetchComentarios(); }, []);

  async function updateEstado(id: string, estado: Comentario["estado"]) {
    setComentarios((prev) =>
      prev.map((c) => (c.id === id ? { ...c, estado } : c))
    );
    await fetch(`/api/admin/comentarios/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ estado }),
    });
  }

  const pendientes = comentarios.filter((c) => c.estado === "pendiente");
  const resto = comentarios.filter((c) => c.estado !== "pendiente");

  return (
    <div className="p-6">
      <h1 className="text-xl font-semibold text-gray-900 mb-6">Comentarios</h1>

      {loading ? (
        <div className="space-y-2">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="bg-white border border-gray-200 rounded-xl h-20 animate-pulse" />
          ))}
        </div>
      ) : comentarios.length === 0 ? (
        <p className="text-center text-gray-400 py-16">No hay comentarios todavía.</p>
      ) : (
        <div className="space-y-6">
          {pendientes.length > 0 && (
            <section>
              <h2 className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">
                Pendientes de aprobación ({pendientes.length})
              </h2>
              <div className="space-y-2">
                {pendientes.map((c) => (
                  <ComentarioCard key={c.id} comentario={c} onUpdate={updateEstado} />
                ))}
              </div>
            </section>
          )}

          {resto.length > 0 && (
            <section>
              <h2 className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">
                Revisados ({resto.length})
              </h2>
              <div className="space-y-2">
                {resto.map((c) => (
                  <ComentarioCard key={c.id} comentario={c} onUpdate={updateEstado} />
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}

function ComentarioCard({
  comentario: c,
  onUpdate,
}: {
  comentario: Comentario;
  onUpdate: (id: string, estado: Comentario["estado"]) => void;
}) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl px-4 py-3 flex items-start gap-4">
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span className="font-medium text-sm text-gray-900">{c.nombre_autor}</span>
          <span className="text-gray-300">·</span>
          <span className="text-xs text-gray-400">{c.email_autor}</span>
          <span className="text-gray-300">·</span>
          <span className={`text-xs px-1.5 py-0.5 rounded-full ${ESTADO_STYLE[c.estado]}`}>
            {c.estado}
          </span>
        </div>
        <p className="text-sm text-gray-600 line-clamp-2">{c.texto}</p>
        {c.posts && (
          <p className="text-xs text-gray-400 mt-1">
            En: <span className="text-gray-500">{c.posts.titulo}</span>
          </p>
        )}
        <p className="text-xs text-gray-300 mt-0.5">
          {new Date(c.creado_en).toLocaleDateString("es-AR", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          })}
        </p>
      </div>

      {c.estado === "pendiente" && (
        <div className="flex items-center gap-1 flex-shrink-0">
          <button
            onClick={() => onUpdate(c.id, "aprobado")}
            className="flex items-center gap-1 px-3 py-1.5 bg-green-100 text-green-700 rounded-lg text-xs font-medium hover:bg-green-200 transition-colors"
          >
            <Check size={13} />
            Aprobar
          </button>
          <button
            onClick={() => onUpdate(c.id, "rechazado")}
            className="flex items-center gap-1 px-3 py-1.5 bg-red-50 text-red-600 rounded-lg text-xs font-medium hover:bg-red-100 transition-colors"
          >
            <X size={13} />
            Rechazar
          </button>
        </div>
      )}

      {c.estado !== "pendiente" && (
        <button
          onClick={() => onUpdate(c.id, "pendiente")}
          className="text-xs text-gray-400 hover:text-gray-600 flex-shrink-0"
          title="Volver a pendiente"
        >
          Revertir
        </button>
      )}
    </div>
  );
}
