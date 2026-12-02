"use client";

/* Piezas de interfaz compartidas por el admin de cursos (estilo del panel). */

export const inputCls =
  "w-full px-3 py-2 border border-gray-300 rounded-lg text-sm text-gray-900 bg-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent";

export function Field({ label, hint, children }: { label: string; hint?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-xs font-medium text-gray-500 mb-1">{label}</label>
      {children}
      {hint && <p className="mt-1 text-[11px] text-gray-400 leading-relaxed">{hint}</p>}
    </div>
  );
}

export type Estado = "borrador" | "activo" | "finalizado";

export const ESTADO_LABEL: Record<Estado, string> = {
  borrador: "Borrador",
  activo: "Activo",
  finalizado: "Finalizado",
};

export function EstadoBadge({ estado }: { estado: Estado }) {
  const cls =
    estado === "activo"
      ? "bg-green-50 text-green-700"
      : estado === "finalizado"
      ? "bg-stone-100 text-stone-600"
      : "bg-amber-50 text-amber-700";
  const dot = estado === "activo" ? "bg-green-500" : estado === "finalizado" ? "bg-stone-400" : "bg-amber-500";
  return (
    <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium ${cls}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${dot}`} />
      {ESTADO_LABEL[estado]}
    </span>
  );
}

export function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
}) {
  return (
    <label className="inline-flex items-center gap-2.5 cursor-pointer select-none">
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative h-5 w-9 rounded-full transition-colors duration-200 ${checked ? "bg-gray-900" : "bg-gray-300"}`}
      >
        <span
          className={`absolute top-0.5 left-0.5 h-4 w-4 rounded-full bg-white shadow-sm transition-transform duration-200 ${
            checked ? "translate-x-4" : ""
          }`}
          style={{ transitionTimingFunction: "cubic-bezier(0.23, 1, 0.32, 1)" }}
        />
      </button>
      <span className="text-sm text-gray-700">{label}</span>
    </label>
  );
}

export const btnPrimary =
  "inline-flex items-center gap-2 py-2 px-4 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-[background-color,transform] active:scale-[0.98]";
export const btnSecondary =
  "inline-flex items-center gap-2 py-2 px-3.5 bg-white border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 hover:border-gray-400 disabled:opacity-50 transition-[background-color,border-color,transform] active:scale-[0.98]";
