"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Plus, X } from "lucide-react";
import { DIAS, type Horario } from "@/lib/aula/horarios";

export type HorarioDraft = {
  key: string;
  id?: string;
  dia: number;
  hora_inicio: string;
  hora_fin: string;
};

const EASE = [0.23, 1, 0.32, 1] as const;

let seq = 0;
const nuevaKey = () => `h${Date.now().toString(36)}${(seq++).toString(36)}`;

export const toDrafts = (hs: Horario[] = []): HorarioDraft[] => hs.map((h) => ({ ...h, key: h.id }));
export const fromDrafts = (ds: HorarioDraft[]) =>
  ds.map(({ id, dia, hora_inicio, hora_fin }) => ({ id, dia, hora_inicio, hora_fin }));

const cellCls =
  "px-2.5 py-2 border border-gray-300 rounded-lg text-sm text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent";

/**
 * Lista editable de opciones de día y horario semanal.
 * Un curso puede tener varias (ej.: martes 9 a 11 y martes 18 a 20).
 */
export default function HorariosEditor({
  value,
  onChange,
}: {
  value: HorarioDraft[];
  onChange: (v: HorarioDraft[]) => void;
}) {
  const update = (key: string, patch: Partial<HorarioDraft>) =>
    onChange(value.map((h) => (h.key === key ? { ...h, ...patch } : h)));

  function agregar() {
    const ultimo = value[value.length - 1];
    onChange([
      ...value,
      ultimo
        ? { key: nuevaKey(), dia: ultimo.dia, hora_inicio: "18:00", hora_fin: "20:00" }
        : { key: nuevaKey(), dia: 1, hora_inicio: "09:00", hora_fin: "11:00" },
    ]);
  }

  return (
    <div>
      <ul className="space-y-2">
        <AnimatePresence initial={false}>
          {value.map((h, i) => {
            const invalido = !!h.hora_inicio && !!h.hora_fin && h.hora_fin <= h.hora_inicio;
            return (
              <motion.li
                key={h.key}
                layout="position"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0, transition: { duration: 0.15 } }}
                transition={{ duration: 0.22, ease: EASE }}
                className="overflow-hidden"
              >
                <div className="flex flex-wrap items-center gap-2 pt-0.5">
                  <span className="w-5 text-[11px] tabular-nums text-gray-400">{i + 1}.</span>
                  <select
                    value={h.dia}
                    onChange={(e) => update(h.key, { dia: Number(e.target.value) })}
                    aria-label={`Día del horario ${i + 1}`}
                    className={`${cellCls} w-[8.5rem]`}
                  >
                    {DIAS.map((d, idx) => (
                      <option key={d} value={idx + 1}>
                        {d}
                      </option>
                    ))}
                  </select>
                  <span className="text-sm text-gray-400">de</span>
                  <input
                    type="time"
                    value={h.hora_inicio}
                    onChange={(e) => update(h.key, { hora_inicio: e.target.value })}
                    aria-label={`Hora de inicio del horario ${i + 1}`}
                    className={`${cellCls} w-[7.25rem] tabular-nums`}
                  />
                  <span className="text-sm text-gray-400">a</span>
                  <input
                    type="time"
                    value={h.hora_fin}
                    onChange={(e) => update(h.key, { hora_fin: e.target.value })}
                    aria-label={`Hora de fin del horario ${i + 1}`}
                    aria-invalid={invalido}
                    className={`${cellCls} w-[7.25rem] tabular-nums ${invalido ? "border-red-300 ring-1 ring-red-200" : ""}`}
                  />
                  <button
                    type="button"
                    onClick={() => onChange(value.filter((x) => x.key !== h.key))}
                    className="p-2 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors active:scale-[0.96]"
                    aria-label={`Quitar horario ${i + 1}`}
                  >
                    <X size={15} />
                  </button>
                </div>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ul>

      {value.length === 0 && (
        <p className="text-[13px] text-gray-400 mb-1">
          Sin horarios. Agregá uno por cada día y horario en que se da el curso.
        </p>
      )}

      {value.length < 10 && (
        <button
          type="button"
          onClick={agregar}
          className="mt-2 inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-100 transition-[background-color,transform] active:scale-[0.98]"
        >
          <Plus size={14} />
          Agregar horario
        </button>
      )}
    </div>
  );
}
