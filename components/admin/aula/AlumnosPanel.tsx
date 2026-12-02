"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Copy,
  Link2,
  Loader2,
  LogOut,
  MoreHorizontal,
  Pause,
  Play,
  Search,
  Trash2,
  UserMinus,
  UserPlus,
  X,
  MessageCircle,
} from "lucide-react";
import { Field, btnPrimary, btnSecondary, inputCls } from "./ui";

type Alumno = {
  enrollmentId: string;
  accesoActivo: boolean;
  inscriptoEl: string;
  id: string;
  nombre: string;
  email: string;
  cuentaActiva: boolean;
  cuentaCreada: boolean;
  sesionAbierta: boolean;
  lastLogin: string | null;
  lastSeen: string | null;
  ingresos: number;
  dispositivo: string | null;
  completadas: number;
  totalClases: number;
};

type Enlace = {
  nombre: string;
  email: string;
  url: string | null;
  tipo: "invitacion" | "recuperacion";
  emailEnviado: boolean;
  cuentaExistente?: boolean;
};

const EASE = [0.23, 1, 0.32, 1] as const;

function relativo(iso: string | null) {
  if (!iso) return "Nunca";
  const diff = Date.now() - new Date(iso).getTime();
  const min = Math.round(diff / 60000);
  if (min < 2) return "Recién";
  if (min < 60) return `Hace ${min} min`;
  const h = Math.round(min / 60);
  if (h < 24) return `Hace ${h} h`;
  const d = Math.round(h / 24);
  if (d < 30) return `Hace ${d} ${d === 1 ? "día" : "días"}`;
  return new Date(iso).toLocaleDateString("es-AR", { day: "numeric", month: "short", year: "numeric" });
}

export default function AlumnosPanel({ cursoId, cursoTitulo }: { cursoId: string; cursoTitulo: string }) {
  const [alumnos, setAlumnos] = useState<Alumno[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [enlace, setEnlace] = useState<Enlace | null>(null);

  const [version, setVersion] = useState(0);
  const load = () => setVersion((v) => v + 1);

  useEffect(() => {
    let active = true;
    fetch(`/api/admin/cursos/${cursoId}/alumnos`)
      .then((r) => r.json())
      .catch(() => [])
      .then((d) => {
        if (!active) return;
        setAlumnos(Array.isArray(d) ? d : []);
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [cursoId, version]);

  const filtrados = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return alumnos;
    return alumnos.filter((a) => a.nombre.toLowerCase().includes(q) || a.email.toLowerCase().includes(q));
  }, [alumnos, query]);

  const pendientes = alumnos.filter((a) => !a.cuentaCreada).length;

  return (
    <div>
      <DarAcceso
        cursoId={cursoId}
        onDone={(e) => {
          setEnlace(e);
          load();
        }}
      />

      <AnimatePresence>
        {enlace && <EnlaceResultado enlace={enlace} cursoTitulo={cursoTitulo} onClose={() => setEnlace(null)} />}
      </AnimatePresence>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mt-8 mb-3">
        <p className="text-sm text-gray-500">
          {alumnos.length} {alumnos.length === 1 ? "alumno" : "alumnos"}
          {pendientes > 0 && <span className="text-amber-700"> · {pendientes} sin crear su cuenta</span>}
        </p>
        {alumnos.length > 4 && (
          <div className="relative sm:w-64">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar por nombre o email"
              className={`${inputCls} pl-8`}
            />
          </div>
        )}
      </div>

      {loading ? (
        <div className="space-y-2">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-[72px] bg-white border border-gray-200 rounded-xl animate-pulse" />
          ))}
        </div>
      ) : alumnos.length === 0 ? (
        <p className="text-center text-gray-400 py-14 bg-white border border-dashed border-gray-200 rounded-xl">
          Todavía nadie tiene acceso a este curso. Dale acceso al primer alumno desde el formulario de arriba.
        </p>
      ) : (
        <ul className="bg-white border border-gray-200 rounded-xl divide-y divide-gray-100">
          {filtrados.map((a) => (
            <AlumnoRow
              key={a.enrollmentId}
              alumno={a}
              cursoId={cursoId}
              onChange={(patch) => setAlumnos((p) => p.map((x) => (x.enrollmentId === a.enrollmentId ? { ...x, ...patch } : x)))}
              onRemoved={() => setAlumnos((p) => p.filter((x) => x.enrollmentId !== a.enrollmentId))}
              onEnlace={setEnlace}
            />
          ))}
          {filtrados.length === 0 && <li className="px-4 py-8 text-center text-sm text-gray-400">Sin resultados.</li>}
        </ul>
      )}

      <p className="mt-4 text-[11px] text-gray-400 leading-relaxed">
        Cada cuenta permite una sola sesión abierta: si alguien entra desde otro dispositivo, la sesión anterior se cierra. Un número
        alto de ingresos en poco tiempo puede indicar que la cuenta se está compartiendo.
      </p>
    </div>
  );
}

/* ─── Dar acceso ──────────────────────────────────────────────── */

function DarAcceso({ cursoId, onDone }: { cursoId: string; onDone: (e: Enlace) => void }) {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [enviarEmail, setEnviarEmail] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setError("Ingresá un email válido.");
    setSaving(true);
    setError("");
    const res = await fetch(`/api/admin/cursos/${cursoId}/alumnos`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nombre, email, enviarEmail }),
    });
    const d = await res.json().catch(() => ({}));
    setSaving(false);
    if (!res.ok) return setError(d.error ?? "No se pudo dar acceso.");
    setNombre("");
    setEmail("");
    onDone({ ...d, tipo: "invitacion" });
  }

  return (
    <form onSubmit={submit} className="bg-white border border-gray-200 rounded-xl p-5">
      <div className="flex items-center gap-2 mb-1">
        <UserPlus size={16} className="text-gray-400" />
        <h2 className="text-sm font-medium text-gray-700">Dar acceso a este curso</h2>
      </div>
      <p className="text-[13px] text-gray-400 mb-4">
        Cuando alguien paga, cargalo acá. Recibe un enlace personal para crear su contraseña. Si ya tenía cuenta (de otro curso),
        el curso aparece directamente en su aula.
      </p>
      <div className="grid sm:grid-cols-[1fr_1.2fr] gap-3">
        <Field label="Nombre y apellido">
          <input value={nombre} onChange={(e) => setNombre(e.target.value)} className={inputCls} />
        </Field>
        <Field label="Email">
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={inputCls} />
        </Field>
      </div>
      <label className="mt-3 inline-flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
        <input
          type="checkbox"
          checked={enviarEmail}
          onChange={(e) => setEnviarEmail(e.target.checked)}
          className="h-4 w-4 rounded border-gray-300 accent-gray-900"
        />
        Enviarle también la invitación por email
      </label>
      {error && <p className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded-lg mt-3">{error}</p>}
      <div className="mt-4">
        <button type="submit" disabled={saving} className={btnPrimary}>
          {saving ? <Loader2 size={15} className="animate-spin" /> : <UserPlus size={15} />}
          Dar acceso
        </button>
      </div>
    </form>
  );
}

/* ─── Resultado con el enlace para compartir ──────────────────── */

function EnlaceResultado({ enlace, cursoTitulo, onClose }: { enlace: Enlace; cursoTitulo: string; onClose: () => void }) {
  const [copiado, setCopiado] = useState(false);
  const primer = enlace.nombre.split(" ")[0];

  const mensaje = enlace.url
    ? enlace.tipo === "invitacion"
      ? `Hola ${primer}! Ya tenés acceso al aula del curso de ${cursoTitulo}. Creá tu contraseña desde este enlace personal (vence en 14 días): ${enlace.url}`
      : `Hola ${primer}! Te paso el enlace para elegir una contraseña nueva del aula (vence en 2 horas): ${enlace.url}`
    : "";

  async function copiar() {
    if (!enlace.url) return;
    await navigator.clipboard.writeText(enlace.url).catch(() => null);
    setCopiado(true);
    setTimeout(() => setCopiado(false), 1600);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -6, scale: 0.99 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.99, transition: { duration: 0.15 } }}
      transition={{ duration: 0.25, ease: EASE }}
      className="mt-4 rounded-xl border border-green-200 bg-green-50/60 p-5"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-gray-900 flex items-center gap-1.5">
            <Check size={15} className="text-green-600" />
            {enlace.cuentaExistente
              ? `${enlace.nombre} ya tenía cuenta: el curso ya aparece en su aula.`
              : enlace.tipo === "invitacion"
              ? `Listo. ${enlace.nombre} tiene acceso.`
              : `Enlace nuevo para ${enlace.nombre}.`}
          </p>
          {enlace.url && (
            <p className="text-[13px] text-gray-500 mt-1">
              {enlace.emailEnviado
                ? `También se envió por email a ${enlace.email}.`
                : "Compartile este enlace (el email no se envió: revisá la configuración de Resend o mandalo por WhatsApp)."}
            </p>
          )}
        </div>
        <button onClick={onClose} className="text-gray-400 hover:text-gray-700" aria-label="Cerrar">
          <X size={16} />
        </button>
      </div>

      {enlace.url && (
        <>
          <div className="mt-3 flex items-center gap-2 rounded-lg bg-white border border-gray-200 px-3 py-2">
            <Link2 size={14} className="text-gray-400 shrink-0" />
            <span className="flex-1 min-w-0 truncate font-mono text-xs text-gray-600">{enlace.url}</span>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <button onClick={copiar} className={btnSecondary}>
              {copiado ? <Check size={14} className="text-green-600" /> : <Copy size={14} />}
              {copiado ? "Copiado" : "Copiar enlace"}
            </button>
            <a
              href={`https://wa.me/?text=${encodeURIComponent(mensaje)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 py-2 px-3.5 bg-[#25D366] text-white text-sm font-medium rounded-lg hover:brightness-95 transition-[filter,transform] active:scale-[0.98]"
            >
              <MessageCircle size={14} />
              Enviar por WhatsApp
            </a>
          </div>
        </>
      )}
    </motion.div>
  );
}

/* ─── Fila de alumno ──────────────────────────────────────────── */

function AlumnoRow({
  alumno: a,
  cursoId,
  onChange,
  onRemoved,
  onEnlace,
}: {
  alumno: Alumno;
  cursoId: string;
  onChange: (p: Partial<Alumno>) => void;
  onRemoved: () => void;
  onEnlace: (e: Enlace) => void;
}) {
  const [menu, setMenu] = useState(false);
  const [busy, setBusy] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menu) return;
    const close = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setMenu(false);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", esc);
    };
  }, [menu]);

  async function run(fn: () => Promise<void>) {
    setMenu(false);
    setBusy(true);
    await fn().catch(() => null);
    setBusy(false);
  }

  const generarEnlace = () =>
    run(async () => {
      const res = await fetch(`/api/admin/alumnos/${a.id}/enlace`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cursoId }),
      });
      if (res.ok) onEnlace(await res.json());
    });

  const cerrarSesion = () =>
    run(async () => {
      await fetch(`/api/admin/alumnos/${a.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cerrarSesion: true }),
      });
      onChange({ sesionAbierta: false });
    });

  const toggleAcceso = () =>
    run(async () => {
      await fetch(`/api/admin/inscripciones/${a.enrollmentId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ activo: !a.accesoActivo }),
      });
      onChange({ accesoActivo: !a.accesoActivo });
    });

  const quitar = () => {
    if (!window.confirm(`¿Quitar a ${a.nombre} de este curso? Su cuenta se conserva para otros cursos.`)) return;
    run(async () => {
      await fetch(`/api/admin/inscripciones/${a.enrollmentId}`, { method: "DELETE" });
      onRemoved();
    });
  };

  const eliminarCuenta = () => {
    if (!window.confirm(`¿Eliminar la cuenta de ${a.nombre} (${a.email})? Pierde el acceso a TODOS los cursos y su avance. No se puede deshacer.`)) return;
    run(async () => {
      await fetch(`/api/admin/alumnos/${a.id}`, { method: "DELETE" });
      onRemoved();
    });
  };

  const estado = !a.cuentaCreada
    ? { label: "Invitación pendiente", cls: "bg-amber-50 text-amber-700" }
    : !a.cuentaActiva
    ? { label: "Cuenta pausada", cls: "bg-gray-100 text-gray-500" }
    : !a.accesoActivo
    ? { label: "Acceso pausado", cls: "bg-gray-100 text-gray-500" }
    : { label: "Activo", cls: "bg-green-50 text-green-700" };

  const pct = a.totalClases ? a.completadas / a.totalClases : 0;

  return (
    <li className={`px-4 py-3.5 grid grid-cols-[1fr_auto] sm:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)_minmax(0,1.2fr)_auto] items-center gap-x-4 gap-y-2 ${busy ? "opacity-60" : ""}`}>
      <div className="min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-medium text-sm text-gray-900 truncate">{a.nombre}</span>
          <span className={`text-[11px] px-1.5 py-0.5 rounded-full ${estado.cls}`}>{estado.label}</span>
        </div>
        <span className="block text-[13px] text-gray-400 truncate">{a.email}</span>
      </div>

      <div className="hidden sm:block">
        <div className="flex items-center justify-between text-[11px] text-gray-400 mb-1">
          <span>Avance</span>
          <span className="tabular-nums">
            {a.completadas}/{a.totalClases}
          </span>
        </div>
        <div className="h-1 bg-gray-100 rounded-full overflow-hidden">
          <div className="h-full bg-gray-900 rounded-full origin-left" style={{ transform: `scaleX(${pct})` }} />
        </div>
      </div>

      <div className="hidden sm:block text-[13px] min-w-0">
        <span className="block text-gray-600 truncate">
          {relativo(a.lastSeen ?? a.lastLogin)}
          {a.sesionAbierta && <span className="ml-1.5 inline-block h-1.5 w-1.5 rounded-full bg-green-500 align-middle" title="Sesión abierta" />}
        </span>
        <span className="block text-[11px] text-gray-400 truncate">
          {a.dispositivo ?? "Sin ingresos"}
          {a.ingresos > 0 && ` · ${a.ingresos} ${a.ingresos === 1 ? "ingreso" : "ingresos"}`}
        </span>
      </div>

      <div className="relative" ref={ref}>
        <button
          onClick={() => setMenu((v) => !v)}
          className="p-2 rounded-lg text-gray-400 hover:text-gray-900 hover:bg-gray-100 transition-colors"
          aria-label={`Acciones para ${a.nombre}`}
          aria-expanded={menu}
        >
          {busy ? <Loader2 size={16} className="animate-spin" /> : <MoreHorizontal size={16} />}
        </button>
        <AnimatePresence>
          {menu && (
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: -4 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, transition: { duration: 0.1 } }}
              transition={{ duration: 0.16, ease: EASE }}
              style={{ transformOrigin: "top right" }}
              className="absolute right-0 top-full mt-1 z-20 w-60 bg-white border border-gray-200 rounded-xl shadow-lg py-1.5"
              role="menu"
            >
              <MenuItem icon={<Link2 size={14} />} onClick={generarEnlace}>
                {a.cuentaCreada ? "Enlace para nueva contraseña" : "Reenviar invitación"}
              </MenuItem>
              {a.sesionAbierta && (
                <MenuItem icon={<LogOut size={14} />} onClick={cerrarSesion}>
                  Cerrar su sesión abierta
                </MenuItem>
              )}
              <MenuItem icon={a.accesoActivo ? <Pause size={14} /> : <Play size={14} />} onClick={toggleAcceso}>
                {a.accesoActivo ? "Pausar acceso a este curso" : "Reactivar acceso"}
              </MenuItem>
              <div className="my-1.5 border-t border-gray-100" />
              <MenuItem icon={<UserMinus size={14} />} onClick={quitar} danger>
                Quitar del curso
              </MenuItem>
              <MenuItem icon={<Trash2 size={14} />} onClick={eliminarCuenta} danger>
                Eliminar cuenta
              </MenuItem>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </li>
  );
}

function MenuItem({
  icon,
  onClick,
  danger,
  children,
}: {
  icon: React.ReactNode;
  onClick: () => void;
  danger?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      role="menuitem"
      onClick={onClick}
      className={`w-full flex items-center gap-2.5 px-3.5 py-2 text-sm text-left transition-colors ${
        danger ? "text-red-600 hover:bg-red-50" : "text-gray-700 hover:bg-gray-50"
      }`}
    >
      <span className={danger ? "text-red-500" : "text-gray-400"}>{icon}</span>
      {children}
    </button>
  );
}
