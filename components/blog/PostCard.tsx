"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export type PostCardData = {
  id: string;
  titulo: string;
  slug: string;
  imagen_url: string | null;
  extracto: string;
  categoria: string;
  fecha_publicacion: string | null;
  creado_en: string;
};

const ROTATIONS = [-1.6, 0.9, -0.4, 1.8, -1.1, 1.4, 0.2, -1.9, 0.7];

const CATEGORIA_STYLES: Record<string, string> = {
  Astrología: "bg-purple-50 text-purple-700 border-purple-200",
  Terapias: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Reflexiones: "bg-sky-50 text-sky-700 border-sky-200",
  Otro: "bg-stone-100 text-stone-600 border-stone-200",
};

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("es-AR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function PostCard({
  post,
  index,
}: {
  post: PostCardData;
  index: number;
}) {
  const rotation = ROTATIONS[index % ROTATIONS.length];
  const displayDate = post.fecha_publicacion ?? post.creado_en;
  const categoriaStyle = CATEGORIA_STYLES[post.categoria] ?? CATEGORIA_STYLES["Otro"];

  return (
    <motion.article
      initial={{ rotate: rotation }}
      whileHover={{
        rotate: 0,
        y: -9,
        transition: { duration: 0.28, ease: [0.25, 0.46, 0.45, 0.94] },
      }}
      className="relative flex flex-col h-full overflow-hidden"
      style={{
        backgroundColor: "#fffef9",
        border: "1px solid #e8ddd0",
        boxShadow:
          "0 1px 1px rgba(0,0,0,0.055), 0 2px 2px rgba(0,0,0,0.04), 0 4px 4px rgba(0,0,0,0.03), 0 12px 20px -6px rgba(0,0,0,0.09)",
      }}
    >
      {/* Red margin line */}
      <div
        aria-hidden
        className="absolute top-0 bottom-0 left-11 w-px pointer-events-none"
        style={{ backgroundColor: "#e3392a", opacity: 0.22 }}
      />

      {/* Lined-paper background (activates below image) */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "linear-gradient(#ede9e1 1px, transparent 1px)",
          backgroundSize: "100% 28px",
          backgroundPosition: "0 48px",
          opacity: 0.55,
        }}
      />

      {/* Imagen destacada */}
      {post.imagen_url && (
        <div className="relative w-full overflow-hidden" style={{ height: "180px" }}>
          <Image
            src={post.imagen_url}
            alt={post.titulo}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 34vw"
          />
          {/* Tape decorativa */}
          <div
            aria-hidden
            className="absolute top-0 left-1/4 w-10 h-4 -mt-1 opacity-50"
            style={{ backgroundColor: "#faf7f2", transform: "rotate(-2deg)" }}
          />
        </div>
      )}

      {/* Content */}
      <div className="relative z-10 flex flex-col flex-1 p-5 pl-14">
        <div className="flex items-start justify-between gap-3 mb-3">
          <span
            className={`inline-block font-sans text-[10px] tracking-widest uppercase px-2 py-0.5 rounded-full border ${categoriaStyle}`}
          >
            {post.categoria}
          </span>
          <span className="font-sans text-[11px] text-[#9c8878] flex-shrink-0 mt-0.5">
            {formatDate(displayDate)}
          </span>
        </div>

        <h2 className="font-serif text-xl leading-snug text-[#1c1410] mb-2 line-clamp-2">
          {post.titulo}
        </h2>

        <p className="font-sans text-sm text-[#5a4a3a] leading-relaxed line-clamp-3 flex-1 mb-5">
          {post.extracto}
        </p>

        <Link
          href={`/blog/${post.slug}`}
          className="group inline-flex items-center gap-1.5 font-sans text-sm text-[#e3392a] w-fit"
          tabIndex={0}
          aria-label={`Leer: ${post.titulo}`}
        >
          Leer más
          <span
            className="transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden
          >
            →
          </span>
        </Link>
      </div>
    </motion.article>
  );
}
