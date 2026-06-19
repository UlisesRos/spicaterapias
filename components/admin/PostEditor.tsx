"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { ImagePlus, X } from "lucide-react";
import type { Post } from "@/lib/supabase";
import slugify from "slugify";

const TiptapEditor = dynamic(() => import("./TiptapEditor"), { ssr: false });

const CATEGORIAS: Post["categoria"][] = ["Astrología", "Terapias", "Reflexiones", "Otro"];

type FormData = {
  titulo: string;
  slug: string;
  categoria: Post["categoria"];
  extracto: string;
  contenido: string;
  imagen_url: string;
  estado: Post["estado"];
};

function makeSlug(titulo: string): string {
  return slugify(titulo, { lower: true, strict: true, locale: "es" });
}

type Props = {
  post?: Post;
};

export default function PostEditor({ post }: Props) {
  const router = useRouter();
  const isEdit = !!post;

  const [form, setForm] = useState<FormData>({
    titulo: post?.titulo ?? "",
    slug: post?.slug ?? "",
    categoria: post?.categoria ?? "Astrología",
    extracto: post?.extracto ?? "",
    contenido: post?.contenido ?? "",
    imagen_url: post?.imagen_url ?? "",
    estado: post?.estado ?? "borrador",
  });

  const [slugManual, setSlugManual] = useState(isEdit);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  function setField<K extends keyof FormData>(key: K, value: FormData[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleTituloChange(value: string) {
    setField("titulo", value);
    if (!slugManual) setField("slug", makeSlug(value));
  }

  const handleContenido = useCallback((html: string) => {
    setField("contenido", html);
  }, []);

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
    const data = await res.json();
    setUploading(false);
    if (data.url) setField("imagen_url", data.url);
  }

  async function save(estado: Post["estado"]) {
    setSaving(true);
    setError("");

    const payload = {
      ...form,
      estado,
      ...(estado === "publicado" && !form.imagen_url === false
        ? {}
        : {}),
      fecha_publicacion:
        estado === "publicado"
          ? (post?.fecha_publicacion ?? new Date().toISOString())
          : null,
    };

    const url = isEdit ? `/api/admin/posts/${post!.id}` : "/api/admin/posts";
    const method = isEdit ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    setSaving(false);

    if (!res.ok) {
      const data = await res.json();
      setError(data.error ?? "Error al guardar");
      return;
    }

    router.push("/admin/posts");
    router.refresh();
  }

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-xl font-semibold text-gray-900 mb-6">
        {isEdit ? "Editar post" : "Nuevo post"}
      </h1>

      <div className="space-y-5">
        {/* Título */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Título</label>
          <input
            value={form.titulo}
            onChange={(e) => handleTituloChange(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
            placeholder="Título del post"
          />
        </div>

        {/* Slug */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Slug (URL)</label>
          <input
            value={form.slug}
            onChange={(e) => {
              setSlugManual(true);
              setField("slug", e.target.value);
            }}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 font-mono"
            placeholder="mi-post-de-ejemplo"
          />
          <p className="text-xs text-gray-400 mt-1">/blog/{form.slug || "..."}</p>
        </div>

        {/* Categoría */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Categoría</label>
          <select
            value={form.categoria}
            onChange={(e) => setField("categoria", e.target.value as Post["categoria"])}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 bg-white"
          >
            {CATEGORIAS.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        {/* Extracto */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Extracto <span className="text-gray-400 font-normal">(resumen para la card del blog)</span>
          </label>
          <textarea
            value={form.extracto}
            onChange={(e) => setField("extracto", e.target.value)}
            rows={2}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 resize-none"
            placeholder="Un párrafo corto que describe el post..."
          />
        </div>

        {/* Imagen destacada */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Imagen destacada</label>
          {form.imagen_url ? (
            <div className="relative inline-block">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={form.imagen_url} alt="" className="h-32 rounded-lg object-cover border border-gray-200" />
              <button
                type="button"
                onClick={() => setField("imagen_url", "")}
                className="absolute -top-2 -right-2 bg-white border border-gray-200 rounded-full p-0.5 hover:bg-red-50 hover:border-red-200"
              >
                <X size={12} className="text-gray-500" />
              </button>
            </div>
          ) : (
            <label className="flex items-center gap-2 px-4 py-3 border border-dashed border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors w-fit">
              <ImagePlus size={16} className="text-gray-400" />
              <span className="text-sm text-gray-500">
                {uploading ? "Subiendo..." : "Subir imagen"}
              </span>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleImageUpload}
                disabled={uploading}
              />
            </label>
          )}
        </div>

        {/* Contenido */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Contenido</label>
          <TiptapEditor content={form.contenido} onChange={handleContenido} />
        </div>

        {/* Error */}
        {error && (
          <p className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded-lg">{error}</p>
        )}

        {/* Botones */}
        <div className="flex items-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => save("borrador")}
            disabled={saving}
            className="px-4 py-2 text-sm border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 disabled:opacity-50 transition-colors"
          >
            Guardar borrador
          </button>
          <button
            type="button"
            onClick={() => save("publicado")}
            disabled={saving}
            className="px-4 py-2 text-sm bg-gray-900 text-white rounded-lg hover:bg-gray-800 disabled:opacity-50 transition-colors"
          >
            {saving ? "Guardando..." : "Publicar"}
          </button>
          <button
            type="button"
            onClick={() => router.push("/admin/posts")}
            className="ml-auto text-sm text-gray-400 hover:text-gray-600"
          >
            Cancelar
          </button>
        </div>
      </div>
    </div>
  );
}
