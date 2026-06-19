"use client";

import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import type { PedidoTema } from "@/lib/supabase";

export default function PedidosPage() {
  const [pedidos, setPedidos] = useState<PedidoTema[]>([]);
  const [loading, setLoading] = useState(true);

  async function fetchPedidos() {
    const res = await fetch("/api/admin/pedidos");
    const data = await res.json();
    setPedidos(data);
    setLoading(false);
  }

  useEffect(() => { fetchPedidos(); }, []);

  async function marcarLeido(id: string) {
    setPedidos((prev) =>
      prev.map((p) => (p.id === id ? { ...p, leido: true } : p))
    );
    await fetch(`/api/admin/pedidos/${id}`, { method: "PATCH" });
  }

  const sinLeer = pedidos.filter((p) => !p.leido);
  const leidos = pedidos.filter((p) => p.leido);

  return (
    <div className="p-6">
      <h1 className="text-xl font-semibold text-gray-900 mb-6">Pedidos de temas</h1>

      {loading ? (
        <div className="space-y-2">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="bg-white border border-gray-200 rounded-xl h-16 animate-pulse" />
          ))}
        </div>
      ) : pedidos.length === 0 ? (
        <p className="text-center text-gray-400 py-16">No hay pedidos de temas todavía.</p>
      ) : (
        <div className="space-y-6">
          {sinLeer.length > 0 && (
            <section>
              <h2 className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">
                Nuevos ({sinLeer.length})
              </h2>
              <div className="space-y-2">
                {sinLeer.map((p) => (
                  <PedidoCard key={p.id} pedido={p} onMarcar={marcarLeido} />
                ))}
              </div>
            </section>
          )}

          {leidos.length > 0 && (
            <section>
              <h2 className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">
                Procesados ({leidos.length})
              </h2>
              <div className="space-y-2 opacity-60">
                {leidos.map((p) => (
                  <PedidoCard key={p.id} pedido={p} onMarcar={marcarLeido} />
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}

function PedidoCard({
  pedido: p,
  onMarcar,
}: {
  pedido: PedidoTema;
  onMarcar: (id: string) => void;
}) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl px-4 py-3 flex items-center gap-4">
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="font-medium text-sm text-gray-900">{p.nombre}</span>
          {!p.leido && (
            <span className="bg-blue-100 text-blue-700 text-xs px-1.5 py-0.5 rounded-full">Nuevo</span>
          )}
        </div>
        <p className="text-sm text-gray-600 mt-0.5">{p.tema}</p>
        <p className="text-xs text-gray-300 mt-0.5">
          {new Date(p.creado_en).toLocaleDateString("es-AR", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          })}
        </p>
      </div>

      {!p.leido && (
        <button
          onClick={() => onMarcar(p.id)}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-100 text-gray-600 rounded-lg text-xs font-medium hover:bg-gray-200 transition-colors flex-shrink-0"
        >
          <Check size={13} />
          Marcar como leído
        </button>
      )}
    </div>
  );
}
