"use client";

import { useEffect, useState } from "react";
import { UserPlus, KeyRound, Trash2, Check, Loader2 } from "lucide-react";
import CursosTabs from "@/components/admin/CursosTabs";

type Student = {
  id: string;
  nombre: string;
  email: string;
  activo: boolean;
  curso_id: string;
  last_login: string | null;
  created_at: string;
};

export default function AdminCursosPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);

  // Form nuevo alumno
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [creating, setCreating] = useState(false);
  const [formError, setFormError] = useState("");

  async function fetchStudents() {
    const res = await fetch("/api/admin/cursos/estudiantes");
    const data = await res.json().catch(() => []);
    setStudents(Array.isArray(data) ? data : []);
    setLoading(false);
  }

  useEffect(() => {
    fetchStudents();
  }, []);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setFormError("");
    if (!nombre.trim() || !email.trim() || !password.trim()) {
      setFormError("Completá nombre, email y contraseña.");
      return;
    }
    setCreating(true);
    const res = await fetch("/api/admin/cursos/estudiantes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nombre, email, password }),
    });
    setCreating(false);

    if (res.ok) {
      const nuevo: Student = await res.json();
      setStudents((prev) => [nuevo, ...prev]);
      setNombre("");
      setEmail("");
      setPassword("");
    } else {
      const data = await res.json().catch(() => ({}));
      const msg: string = data.error ?? "No se pudo crear el alumno.";
      setFormError(
        /duplicate|unique/i.test(msg) ? "Ya existe un alumno con ese email." : msg
      );
    }
  }

  async function toggleActivo(student: Student) {
    const nuevoEstado = !student.activo;
    setStudents((prev) =>
      prev.map((s) => (s.id === student.id ? { ...s, activo: nuevoEstado } : s))
    );
    await fetch(`/api/admin/cursos/estudiantes/${student.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ activo: nuevoEstado }),
    });
  }

  async function resetPassword(student: Student) {
    const nueva = window.prompt(
      `Nueva contraseña temporal para ${student.nombre}:`
    );
    if (!nueva || !nueva.trim()) return;
    const res = await fetch(`/api/admin/cursos/estudiantes/${student.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password: nueva.trim() }),
    });
    if (res.ok) {
      window.alert("Contraseña actualizada. La sesión anterior sigue activa hasta el próximo login.");
    } else {
      window.alert("No se pudo actualizar la contraseña.");
    }
  }

  async function deleteStudent(student: Student) {
    if (!window.confirm(`¿Eliminar a ${student.nombre}? Esta acción no se puede deshacer.`)) {
      return;
    }
    setStudents((prev) => prev.filter((s) => s.id !== student.id));
    await fetch(`/api/admin/cursos/estudiantes/${student.id}`, { method: "DELETE" });
  }

  function fmtDate(iso: string | null) {
    if (!iso) return "Nunca";
    return new Date(iso).toLocaleDateString("es-AR", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  }

  const activos = students.filter((s) => s.activo).length;

  return (
    <div className="p-6">
      <h1 className="text-xl font-semibold text-gray-900 mb-1">Curso de Tarot Terapéutico</h1>
      <p className="text-sm text-gray-400 mb-5">Gestioná los alumnos y las clases del curso.</p>

      <CursosTabs />

      <div className="flex items-baseline justify-between gap-4 mb-6">
        <h2 className="text-base font-semibold text-gray-900">Alumnos</h2>
        {!loading && (
          <span className="text-sm text-gray-400">
            {students.length} {students.length === 1 ? "alumno" : "alumnos"} · {activos} activos
          </span>
        )}
      </div>

      {/* Alta de alumno */}
      <form
        onSubmit={handleCreate}
        className="bg-white border border-gray-200 rounded-xl p-5 mb-8"
      >
        <div className="flex items-center gap-2 mb-4">
          <UserPlus size={16} className="text-gray-400" />
          <h2 className="text-sm font-medium text-gray-700">Agregar alumno</h2>
        </div>
        <div className="grid sm:grid-cols-3 gap-3">
          <input
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Nombre y apellido"
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
          />
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            placeholder="Email"
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
          />
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Contraseña temporal"
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
          />
        </div>
        {formError && (
          <p className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded-lg mt-3">{formError}</p>
        )}
        <button
          type="submit"
          disabled={creating}
          className="mt-4 inline-flex items-center gap-2 py-2 px-4 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {creating ? <Loader2 size={15} className="animate-spin" /> : <UserPlus size={15} />}
          {creating ? "Creando…" : "Crear alumno"}
        </button>
      </form>

      {/* Tabla de alumnos */}
      {loading ? (
        <div className="space-y-2">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="bg-white border border-gray-200 rounded-xl h-16 animate-pulse"
            />
          ))}
        </div>
      ) : students.length === 0 ? (
        <p className="text-center text-gray-400 py-16">
          Todavía no hay alumnos. Agregá el primero desde el formulario de arriba.
        </p>
      ) : (
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 text-left">
                  <th className="px-4 py-3 font-medium text-gray-400 text-xs uppercase tracking-wider">Nombre</th>
                  <th className="px-4 py-3 font-medium text-gray-400 text-xs uppercase tracking-wider">Email</th>
                  <th className="px-4 py-3 font-medium text-gray-400 text-xs uppercase tracking-wider">Estado</th>
                  <th className="px-4 py-3 font-medium text-gray-400 text-xs uppercase tracking-wider">Último acceso</th>
                  <th className="px-4 py-3 font-medium text-gray-400 text-xs uppercase tracking-wider text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {students.map((s) => (
                  <tr key={s.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-4 py-3 font-medium text-gray-900 whitespace-nowrap">{s.nombre}</td>
                    <td className="px-4 py-3 text-gray-500 whitespace-nowrap">{s.email}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium ${
                          s.activo
                            ? "bg-green-100 text-green-700"
                            : "bg-gray-100 text-gray-500"
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            s.activo ? "bg-green-500" : "bg-gray-400"
                          }`}
                        />
                        {s.activo ? "Activo" : "Inactivo"}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-gray-400 whitespace-nowrap">{fmtDate(s.last_login)}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => toggleActivo(s)}
                          className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                            s.activo
                              ? "text-gray-600 bg-gray-100 hover:bg-gray-200"
                              : "text-green-700 bg-green-50 hover:bg-green-100"
                          }`}
                        >
                          {s.activo ? "Desactivar" : (<><Check size={13} /> Activar</>)}
                        </button>
                        <button
                          onClick={() => resetPassword(s)}
                          title="Restablecer contraseña"
                          className="inline-flex items-center p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
                        >
                          <KeyRound size={15} />
                        </button>
                        <button
                          onClick={() => deleteStudent(s)}
                          title="Eliminar alumno"
                          className="inline-flex items-center p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
