"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Status = "idle" | "loading" | "success" | "error";

export default function PedidoTemaSection() {
  const [form, setForm] = useState({ nombre: "", tema: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.nombre.trim() || !form.tema.trim()) return;

    setStatus("loading");
    setErrorMsg("");

    const res = await fetch("/api/blog/pedidos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (res.ok) {
      setStatus("success");
      setForm({ nombre: "", tema: "" });
    } else {
      setStatus("error");
      setErrorMsg("Hubo un error. Intentá de nuevo.");
    }
  }

  return (
    <section className="py-24" style={{ backgroundColor: "#f2ebe0" }}>
      <div className="max-w-2xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <p
            className="font-sans uppercase tracking-[0.28em] text-center text-[#9c8878] mb-3"
            style={{ fontSize: "10px" }}
          >
            Para Silvana
          </p>
          <h2
            className="font-serif text-center text-[#1c1410] mb-3"
            style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.4rem)" }}
          >
            ¿Qué querés que Silvana escriba?
          </h2>
          <p className="font-sans text-center text-[#5a4a3a] mb-10 text-sm leading-relaxed">
            Contale de qué tema querés leer. Los pedidos que más se repiten son
            los que Silvana prioriza.
          </p>

          {/* Cuadernillo grande */}
          <div
            className="relative overflow-hidden"
            style={{
              backgroundColor: "#fffef9",
              border: "1px solid #e8ddd0",
              boxShadow:
                "0 4px 32px -8px rgba(0,0,0,0.1), 0 1px 4px rgba(0,0,0,0.05)",
              backgroundImage: "linear-gradient(#ede9e1 1px, transparent 1px)",
              backgroundSize: "100% 32px",
              backgroundPosition: "0 68px",
            }}
          >
            {/* Red margin line */}
            <div
              aria-hidden
              className="absolute top-0 bottom-0 left-14 w-px pointer-events-none"
              style={{ backgroundColor: "#e3392a", opacity: 0.2 }}
            />

            <div className="relative z-10 p-8 pl-20">
              <AnimatePresence mode="wait">
                {status === "success" ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center py-10"
                  >
                    <p className="font-serif text-2xl text-[#1c1410] mb-2">
                      ¡Gracias!
                    </p>
                    <p className="font-sans text-sm text-[#5a4a3a] mb-6">
                      Silvana va a leer tu pedido.
                    </p>
                    <button
                      onClick={() => setStatus("idle")}
                      className="font-sans text-sm text-[#9c8878] hover:text-[#5a4a3a] underline underline-offset-2 transition-colors"
                    >
                      Enviar otro pedido
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    className="space-y-7"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div>
                      <label
                        htmlFor="nombre"
                        className="block font-sans uppercase tracking-[0.22em] text-[black] mb-2 font-bold"
                        style={{ fontSize: "10px" }}
                      >
                        Tu nombre *
                      </label>
                      <input
                        id="nombre"
                        type="text"
                        value={form.nombre}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, nombre: e.target.value }))
                        }
                        required
                        maxLength={100}
                        className="w-full bg-transparent border-0 border-b py-1.5 font-sans text-sm text-[#1c1410] placeholder-[#c4b8aa] focus:outline-none transition-colors"
                        style={{ borderBottomColor: "#e8ddd0" }}
                        placeholder="¿Quién sos?"
                        onFocus={(e) =>
                          (e.currentTarget.style.borderBottomColor = "#e3392a")
                        }
                        onBlur={(e) =>
                          (e.currentTarget.style.borderBottomColor = "#e8ddd0")
                        }
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="tema"
                        className="block font-sans uppercase tracking-[0.22em] text-[black mb-2 font-bold"
                        style={{ fontSize: "10px" }}
                      >
                        Tema o pregunta *
                      </label>
                      <textarea
                        id="tema"
                        value={form.tema}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, tema: e.target.value }))
                        }
                        required
                        maxLength={500}
                        rows={4}
                        className="w-full bg-transparent border-0 border-b py-1.5 font-sans text-sm text-[#1c1410] placeholder-[#c4b8aa] focus:outline-none transition-colors resize-none"
                        style={{ borderBottomColor: "#e8ddd0" }}
                        placeholder="¿Sobre qué le pedís que escriba?"
                        onFocus={(e) =>
                          (e.currentTarget.style.borderBottomColor = "#e3392a")
                        }
                        onBlur={(e) =>
                          (e.currentTarget.style.borderBottomColor = "#e8ddd0")
                        }
                      />
                    </div>

                    {status === "error" && (
                      <p
                        className="font-sans text-sm"
                        style={{ color: "#e3392a" }}
                      >
                        {errorMsg}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={status === "loading"}
                      className="font-sans text-sm px-8 py-3 text-white transition-colors disabled:opacity-50"
                      style={{ backgroundColor: "#e3392a" }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.backgroundColor = "#c62d20")
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.backgroundColor = "#e3392a")
                      }
                    >
                      {status === "loading" ? "Enviando..." : "Enviar pedido"}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
