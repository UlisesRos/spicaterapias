import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTerapiaBySlug, TERAPIA_SLUGS } from "@/lib/data/terapias";
import TerapiaLayout from "@/components/terapias/TerapiaLayout";

export function generateStaticParams() {
  return TERAPIA_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const terapia = getTerapiaBySlug(slug);
  if (!terapia) return { title: "Terapia no encontrada" };

  return {
    title: terapia.seo.title,
    description: terapia.seo.description,
    openGraph: {
      title: `${terapia.seo.title} | Spica Terapias`,
      description: terapia.seo.description,
      images: [{ url: terapia.heroImage }],
    },
  };
}

export default async function TerapiaPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const terapia = getTerapiaBySlug(slug);

  if (!terapia) notFound();

  return <TerapiaLayout terapia={terapia} />;
}
