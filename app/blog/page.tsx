import type { Metadata } from "next";
import BlogHero from "@/components/blog/BlogHero";
import PostGrid from "@/components/blog/PostGrid";
import PedidoTemaSection from "@/components/blog/PedidoTemaSection";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Artículos sobre astrología, terapias holísticas y autoconocimiento. Reflexiones de Silvana Fernández — Spica Terapias, Rosario.",
};

export default function BlogPage() {
  return (
    <>
      <BlogHero />
      <PostGrid />
      <PedidoTemaSection />
    </>
  );
}
