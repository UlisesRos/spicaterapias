"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FileText, MessageSquare, Lightbulb, Plus } from "lucide-react";

type Stats = {
  publicados: number;
  borradores: number;
  comentariosPendientes: number;
  pedidosSinLeer: number;
};

function StatCard({
  label,
  value,
  sub,
}: {
  label: string;
  value: number;
  sub?: string;
}) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 px-5 py-4">
      <p className="text-sm text-gray-500">{label}</p>
      <p className="text-3xl font-semibold text-gray-900 mt-1">{value}</p>
      {sub && <p className="text-xs text-gray-400 mt-0.5">{sub}</p>}
    </div>
  );
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    fetch("/api/admin/stats")
      .then((r) => r.json())
      .then(setStats);
  }, []);

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-xl font-semibold text-gray-900 mb-6">Dashboard</h1>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard label="Posts publicados" value={stats?.publicados ?? 0} />
        <StatCard label="Borradores" value={stats?.borradores ?? 0} />
        <StatCard
          label="Comentarios pendientes"
          value={stats?.comentariosPendientes ?? 0}
          sub={stats?.comentariosPendientes ? "Requieren revisión" : undefined}
        />
        <StatCard
          label="Pedidos sin leer"
          value={stats?.pedidosSinLeer ?? 0}
          sub={stats?.pedidosSinLeer ? "Nuevos temas" : undefined}
        />
      </div>

      <h2 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-3">
        Accesos rápidos
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <Link
          href="/admin/posts/nuevo"
          className="flex items-center gap-3 bg-gray-900 text-white px-4 py-3 rounded-xl hover:bg-gray-800 transition-colors"
        >
          <Plus size={18} />
          <span className="font-medium text-sm">Nuevo post</span>
        </Link>
        <Link
          href="/admin/comentarios"
          className="flex items-center gap-3 bg-white border border-gray-200 px-4 py-3 rounded-xl hover:bg-gray-50 transition-colors"
        >
          <MessageSquare size={18} className="text-gray-500" />
          <span className="text-sm text-gray-700">
            Ver comentarios
            {!!stats?.comentariosPendientes && (
              <span className="ml-1.5 bg-orange-100 text-orange-700 text-xs px-1.5 py-0.5 rounded-full">
                {stats.comentariosPendientes}
              </span>
            )}
          </span>
        </Link>
        <Link
          href="/admin/pedidos"
          className="flex items-center gap-3 bg-white border border-gray-200 px-4 py-3 rounded-xl hover:bg-gray-50 transition-colors"
        >
          <Lightbulb size={18} className="text-gray-500" />
          <span className="text-sm text-gray-700">
            Ver pedidos de temas
            {!!stats?.pedidosSinLeer && (
              <span className="ml-1.5 bg-blue-100 text-blue-700 text-xs px-1.5 py-0.5 rounded-full">
                {stats.pedidosSinLeer}
              </span>
            )}
          </span>
        </Link>
      </div>

      <p className="mt-8 text-xs text-gray-400">
        <FileText size={12} className="inline mr-1" />
        Tip: podés acceder al panel desde cualquier navegador — la sesión dura 30 días.
      </p>
    </div>
  );
}
