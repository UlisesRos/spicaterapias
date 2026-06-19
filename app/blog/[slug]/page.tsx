import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { supabaseAdmin as supabase } from "@/lib/supabase";
import ReadingProgress from "@/components/blog/ReadingProgress";
import PostHeroImage from "@/components/blog/PostHeroImage";
import PostNavigation from "@/components/blog/PostNavigation";
import ComentariosSection from "@/components/blog/ComentariosSection";

function estimateReadingTime(html: string): number {
  const text = html.replace(/<[^>]*>/g, "");
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("es-AR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { data: post } = await supabase
    .from("posts")
    .select("titulo, extracto, imagen_url")
    .eq("slug", slug)
    .eq("estado", "publicado")
    .maybeSingle();

  if (!post) return { title: "Artículo no encontrado" };

  return {
    title: post.titulo,
    description: post.extracto,
    openGraph: post.imagen_url
      ? { images: [{ url: post.imagen_url }] }
      : undefined,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const { data: post, error } = await supabase
    .from("posts")
    .select("*")
    .eq("slug", slug)
    .eq("estado", "publicado")
    .single();

  if (error || !post) notFound();

  const displayDate = post.fecha_publicacion ?? post.creado_en;
  const tiempoLectura = estimateReadingTime(post.contenido ?? "");

  const [{ data: prevPost }, { data: nextPost }, { data: comentariosData }] =
    await Promise.all([
      supabase
        .from("posts")
        .select("titulo, slug")
        .eq("estado", "publicado")
        .lt("creado_en", post.creado_en)
        .order("creado_en", { ascending: false })
        .limit(1)
        .maybeSingle(),
      supabase
        .from("posts")
        .select("titulo, slug")
        .eq("estado", "publicado")
        .gt("creado_en", post.creado_en)
        .order("creado_en", { ascending: true })
        .limit(1)
        .maybeSingle(),
      supabase
        .from("comentarios")
        .select("id, nombre_autor, texto, creado_en")
        .eq("post_id", post.id)
        .eq("estado", "aprobado")
        .order("creado_en", { ascending: true }),
    ]);

  const comentarios = comentariosData ?? [];

  return (
    <>
      <ReadingProgress />

      {/* Hero con parallax */}
      <PostHeroImage
        imagenUrl={post.imagen_url}
        titulo={post.titulo}
        fecha={formatDate(displayDate)}
        categoria={post.categoria}
        tiempoLectura={tiempoLectura}
      />

      {/* Contenido del artículo */}
      <article
        className="py-14 sm:py-20"
        style={{ backgroundColor: "#faf7f2" }}
      >
        <div className="max-w-3xl mx-auto px-6">
          {/* Papel de cuadernillo para el cuerpo */}
          <div
            className="relative px-8 sm:px-14 py-12 sm:py-16"
            style={{
              backgroundColor: "#fffef9",
              border: "1px solid #e8ddd0",
              boxShadow:
                "0 2px 16px -4px rgba(0,0,0,0.07), 0 1px 4px rgba(0,0,0,0.04)",
              backgroundImage: "linear-gradient(#ede9e1 1px, transparent 1px)",
              backgroundSize: "100% 30px",
              backgroundPosition: "0 64px",
            }}
          >
            {/* Línea de margen roja */}
            <div
              aria-hidden
              className="absolute top-0 bottom-0 left-10 sm:left-14 w-px pointer-events-none"
              style={{ backgroundColor: "#e3392a", opacity: 0.18 }}
            />

            <div
              className="relative z-10 prose prose-stone prose-lg max-w-none spica-prose"
              dangerouslySetInnerHTML={{ __html: post.contenido }}
            />
          </div>

          {/* Autor / firma */}
          <div
            className="flex items-center gap-4 mt-10 px-4 py-5 border-t"
            style={{ borderColor: "#e8ddd0" }}
          >
            <div
              className="flex-shrink-0 w-10 h-10 rounded-full overflow-hidden"
              style={{ backgroundColor: "#e8ddd0" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/silvanaperfil.png"
                alt="Silvana Fernández"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div>
              <p className="font-sans text-sm font-medium text-[#1c1410]">
                Silvana Fernández
              </p>
              <p className="font-sans text-xs text-[#9c8878]">Spica Terapias</p>
            </div>
            <div className="ml-auto">
              <time
                className="font-sans text-xs text-[#9c8878]"
                dateTime={displayDate}
              >
                {formatDate(displayDate)}
              </time>
            </div>
          </div>
        </div>
      </article>

      {/* Navegación prev / next */}
      <PostNavigation prev={prevPost ?? null} next={nextPost ?? null} />

      {/* Comentarios */}
      <ComentariosSection
        postId={post.id}
        initialComentarios={comentarios}
      />
    </>
  );
}
