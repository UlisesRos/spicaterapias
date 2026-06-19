import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCursoBySlug, CURSO_SLUGS } from "@/lib/data/cursos";
import FormacionLayout from "@/components/formaciones/FormacionLayout";

const SLUGS_PLACEHOLDER = ["barras-de-acces", "reiki-usui", "tarot"];
const PLACEHOLDER_NOMBRES: Record<string, string> = {
  "barras-de-acces": "Barras de Access",
  "reiki-usui": "Reiki Usui",
  tarot: "Tarot",
};

export function generateStaticParams() {
  return [...CURSO_SLUGS, ...SLUGS_PLACEHOLDER].map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  const curso = getCursoBySlug(slug);
  if (curso) {
    return {
      title: curso.seo.title,
      description: curso.seo.description,
      openGraph: {
        title: `${curso.seo.title} | Spica Terapias`,
        description: curso.seo.description,
        images: [{ url: curso.heroImage }],
      },
    };
  }

  const nombre = PLACEHOLDER_NOMBRES[slug];
  if (nombre) {
    return {
      title: `Formación de ${nombre}`,
      description: `Conocé la formación de ${nombre} en Spica Terapias. Herramientas terapéuticas para tu proceso personal o profesional.`,
    };
  }

  return { title: "Formación no encontrada" };
}

export default async function FormacionSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  // Página completa para cursos con contenido real
  const curso = getCursoBySlug(slug);
  if (curso) {
    return <FormacionLayout curso={curso} />;
  }

  // Placeholder para slugs que existen pero aún no tienen contenido
  const nombre = PLACEHOLDER_NOMBRES[slug];
  if (!nombre) notFound();

  return (
    <div className="min-h-screen bg-spica-bg-base flex items-center justify-center pt-20">
      <div className="text-center px-4">
        <p className="font-sans text-xs uppercase tracking-widest text-spica-text-muted mb-4">
          En construcción
        </p>
        <h1 className="font-serif text-5xl text-spica-text-primary mb-4">{nombre}</h1>
        <p className="font-sans text-lg text-spica-text-secondary max-w-md mx-auto">
          Próximamente encontrarás toda la información sobre esta formación.
        </p>
      </div>
    </div>
  );
}
