"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Comentario = {
  id: string;
  nombre_autor: string;
  texto: string;
  creado_en: string;
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("es-AR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function InitialAvatar({ name }: { name: string }) {
  return (
    <div
      className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center"
      style={{ backgroundColor: "#e8ddd0" }}
      aria-hidden
    >
      <span
        className="font-serif text-sm text-[#5a4a3a] leading-none select-none"
      >
        {name[0]?.toUpperCase() ?? "?"}
      </span>
    </div>
  );
}

export default function ComentariosSection({
  postId,
  initialComentarios = [],
}: {
  postId: string;
  initialComentarios?: Comentario[];
}) {
  const [comentarios] = useState<Comentario[]>(initialComentarios);
  const [form, setForm] = useState({
    nombre_autor: "",
    email_autor: "",
    texto: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "sent" | "error">(
    "idle"
  );

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.nombre_autor.trim() || !form.texto.trim()) return;

    setStatus("loading");

    const res = await fetch("/api/blog/comentarios", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, post_id: postId }),
    });

    if (res.ok) {
      setStatus("sent");
      setForm({ nombre_autor: "", email_autor: "", texto: "" });
    } else {
      setStatus("error");
    }
  }

  return (
    <section
      className="border-t py-16"
      style={{ borderColor: "#e8ddd0", backgroundColor: "#faf7f2" }}
    >
      <div className="max-w-3xl mx-auto px-6">
        <h2 className="font-serif text-3xl text-[#1c1410] mb-10">
          {comentarios.length > 0
            ? `${comentarios.length} comentario${comentarios.length !== 1 ? "s" : ""}`
            : "Comentarios"}
        </h2>

        {/* Comentarios aprobados */}
        {comentarios.length > 0 && (
          <div className="space-y-5 mb-12">
            {comentarios.map((c) => (
              <article key={c.id} className="flex gap-4">
                <InitialAvatar name={c.nombre_autor} />
                <div
                  className="flex-1 p-4 relative overflow-hidden"
                  style={{
                    backgroundColor: "#fffef9",
                    border: "1px solid #e8ddd0",
                    backgroundImage:
                      "linear-gradient(#ede9e1 1px, transparent 1px)",
                    backgroundSize: "100% 24px",
                    backgroundPosition: "0 48px",
                  }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-sans text-sm font-medium text-[#1c1410]">
                      {c.nombre_autor}
                    </span>
                    <time
                      className="font-sans text-xs text-[#9c8878]"
                      dateTime={c.creado_en}
                    >
                      {formatDate(c.creado_en)}
                    </time>
                  </div>
                  <p className="font-sans text-sm text-[#5a4a3a] leading-relaxed relative z-10">
                    {c.texto}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}

        {comentarios.length === 0 && (
          <p className="font-sans text-sm text-[#9c8878] mb-10">
            Todavía no hay comentarios. ¡Sé el primero!
          </p>
        )}

        {/* Formulario */}
        <div>
          <h3 className="font-serif text-xl text-[#1c1410] mb-6">
            Dejá tu comentario
          </h3>

          <AnimatePresence mode="wait">
            {status === "sent" ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-6 text-center"
                style={{
                  backgroundColor: "#f2ebe0",
                  border: "1px solid #e8ddd0",
                }}
              >
                <p className="font-serif text-xl text-[#1c1410] mb-2">
                  ¡Gracias por comentar!
                </p>
                <p className="font-sans text-sm text-[#5a4a3a]">
                  Tu comentario está esperando aprobación. Silvana lo revisará
                  pronto.
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                className="space-y-5"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.2 } }}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="comment-nombre"
                      className="block font-sans uppercase tracking-[0.22em] text-[#9c8878] mb-1.5"
                      style={{ fontSize: "10px" }}
                    >
                      Nombre *
                    </label>
                    <input
                      id="comment-nombre"
                      type="text"
                      value={form.nombre_autor}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, nombre_autor: e.target.value }))
                      }
                      required
                      maxLength={100}
                      className="w-full px-3 py-2 border font-sans text-sm text-[#1c1410] focus:outline-none transition-colors"
                      style={{
                        backgroundColor: "#fffef9",
                        borderColor: "#e8ddd0",
                      }}
                      onFocus={(e) =>
                        (e.currentTarget.style.borderColor = "#1c1410")
                      }
                      onBlur={(e) =>
                        (e.currentTarget.style.borderColor = "#e8ddd0")
                      }
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="comment-email"
                      className="block font-sans uppercase tracking-[0.22em] text-[#9c8878] mb-1.5"
                      style={{ fontSize: "10px" }}
                    >
                      Email{" "}
                      <span
                        className="normal-case tracking-normal"
                        style={{ fontSize: "10px" }}
                      >
                        (opcional, no se publica)
                      </span>
                    </label>
                    <input
                      id="comment-email"
                      type="email"
                      value={form.email_autor}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, email_autor: e.target.value }))
                      }
                      maxLength={200}
                      className="w-full px-3 py-2 border font-sans text-sm text-[#1c1410] focus:outline-none transition-colors"
                      style={{
                        backgroundColor: "#fffef9",
                        borderColor: "#e8ddd0",
                      }}
                      onFocus={(e) =>
                        (e.currentTarget.style.borderColor = "#1c1410")
                      }
                      onBlur={(e) =>
                        (e.currentTarget.style.borderColor = "#e8ddd0")
                      }
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="comment-texto"
                    className="block font-sans uppercase tracking-[0.22em] text-[#9c8878] mb-1.5"
                    style={{ fontSize: "10px" }}
                  >
                    Comentario *
                  </label>
                  <textarea
                    id="comment-texto"
                    value={form.texto}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, texto: e.target.value }))
                    }
                    required
                    maxLength={2000}
                    rows={4}
                    className="w-full px-3 py-2 border font-sans text-sm text-[#1c1410] focus:outline-none resize-none transition-colors"
                    style={{
                      backgroundColor: "#fffef9",
                      borderColor: "#e8ddd0",
                    }}
                    onFocus={(e) =>
                      (e.currentTarget.style.borderColor = "#1c1410")
                    }
                    onBlur={(e) =>
                      (e.currentTarget.style.borderColor = "#e8ddd0")
                    }
                  />
                </div>

                {status === "error" && (
                  <p className="font-sans text-sm" style={{ color: "#e3392a" }}>
                    Hubo un error. Intentá de nuevo.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="font-sans text-sm px-6 py-2.5 text-white transition-colors disabled:opacity-50"
                  style={{ backgroundColor: "#1c1410" }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.backgroundColor = "#2a211a")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.backgroundColor = "#1c1410")
                  }
                >
                  {status === "loading" ? "Enviando..." : "Comentar"}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
