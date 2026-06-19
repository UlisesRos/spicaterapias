"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import PostCard, { type PostCardData } from "./PostCard";

const CATEGORIES = ["Todos", "Astrología", "Terapias", "Reflexiones", "Otro"];

export default function PostGrid() {
  const [posts, setPosts] = useState<PostCardData[]>([]);
  const [loading, setLoading] = useState(true);
  const [categoria, setCategoria] = useState("Todos");
  const [pagina, setPagina] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams({ pagina: String(pagina) });
    if (categoria !== "Todos") params.set("categoria", categoria);

    fetch(`/api/blog/posts?${params}`)
      .then((r) => r.json())
      .then(({ posts: data, totalPages: tp }) => {
        setPosts(data ?? []);
        setTotalPages(tp ?? 1);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [categoria, pagina]);

  function handleCategoria(cat: string) {
    if (cat === categoria) return;
    setCategoria(cat);
    setPagina(1);
    gridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function handlePagina(p: number) {
    setPagina(p);
    gridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <section
      ref={gridRef}
      className="py-20"
      style={{ backgroundColor: "#faf7f2" }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Sección label */}
        <div className="text-center mb-12">
          <p
            className="font-sans uppercase tracking-[0.28em] text-[#9c8878] mb-2"
            style={{ fontSize: "10px" }}
          >
            Publicaciones
          </p>
          <div className="w-8 h-px bg-[#e8ddd0] mx-auto" />
        </div>

        {/* Filtro de categorías */}
        <div className="flex flex-wrap gap-2 justify-center mb-14">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoria(cat)}
              className="font-sans rounded-full border transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e3392a]"
              style={{
                fontSize: "12px",
                padding: "6px 18px",
                backgroundColor: categoria === cat ? "#1c1410" : "transparent",
                color: categoria === cat ? "#faf7f2" : "#5a4a3a",
                borderColor: categoria === cat ? "#1c1410" : "#e8ddd0",
              }}
              aria-pressed={categoria === cat}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="h-72 animate-pulse rounded"
                style={{ backgroundColor: "#ece8e0", opacity: 0.6 }}
              />
            ))}
          </div>
        )}

        {!loading && posts.length === 0 && (
          <div className="text-center py-24">
            <p className="font-serif text-2xl text-[#5a4a3a] mb-2">
              No hay publicaciones en esta categoría todavía.
            </p>
            <p className="font-sans text-sm text-[#9c8878]">
              Silvana está escribiendo para vos.
            </p>
          </div>
        )}

        {!loading && posts.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {posts.map((post, i) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.48,
                  delay: i * 0.07,
                  ease: [0.25, 0.46, 0.45, 0.94],
                }}
              >
                <PostCard post={post} index={i} />
              </motion.div>
            ))}
          </div>
        )}

        {/* Paginación */}
        {!loading && totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-14">
            <button
              onClick={() => handlePagina(Math.max(1, pagina - 1))}
              disabled={pagina === 1}
              className="font-sans text-sm px-5 py-2 border border-[#e8ddd0] text-[#5a4a3a] hover:bg-[#f2ebe0] disabled:opacity-35 transition-colors"
              style={{ fontSize: "13px" }}
            >
              ← Anterior
            </button>

            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                onClick={() => handlePagina(i + 1)}
                className="font-sans w-9 h-9 border text-sm transition-colors"
                style={{
                  fontSize: "13px",
                  backgroundColor: pagina === i + 1 ? "#1c1410" : "transparent",
                  color: pagina === i + 1 ? "#faf7f2" : "#5a4a3a",
                  borderColor: pagina === i + 1 ? "#1c1410" : "#e8ddd0",
                }}
                aria-current={pagina === i + 1 ? "page" : undefined}
              >
                {i + 1}
              </button>
            ))}

            <button
              onClick={() => handlePagina(Math.min(totalPages, pagina + 1))}
              disabled={pagina === totalPages}
              className="font-sans text-sm px-5 py-2 border border-[#e8ddd0] text-[#5a4a3a] hover:bg-[#f2ebe0] disabled:opacity-35 transition-colors"
              style={{ fontSize: "13px" }}
            >
              Siguiente →
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
