import type { Metadata } from "next";
import HeroSection from "@/components/home/HeroSection";
import ProofStrip from "@/components/home/ProofStrip";
import SobreSilvanaPreview from "@/components/home/SobreSilvanaPreview";
import TerapiasImageSection from "@/components/home/TerapiasImageSection";
import CursosSection from "@/components/home/CursosSection";
import AulaVirtualSection from "@/components/home/AulaVirtualSection";
import GaleriaCarrusel from "@/components/home/GaleriaCarrusel";
import TestimoniosSection from "@/components/home/TestimoniosSection";
import CtaFinal from "@/components/home/CtaFinal";

export const metadata: Metadata = {
  title: "Spica Terapias | Terapias Holísticas y Formaciones en Rosario",
  description:
    "Espacio de desarrollo integral y terapias holísticas complementarias. Tarot terapéutico, carta astral, biodecodificación. Sesiones online y presenciales en Rosario, Argentina.",
  alternates: {
    canonical: "https://spicaterapias.com.ar",
  },
  openGraph: {
    title: "Spica Terapias | Terapias Holísticas · Rosario",
    description:
      "Espacio de desarrollo integral y terapias holísticas complementarias. Tarot terapéutico, carta astral, biodecodificación. Sesiones online y presenciales.",
    url: "https://spicaterapias.com.ar",
    images: [
      {
        url: "https://spicaterapias.com.ar/wp-content/uploads/2026/04/spica-terapias-inicio-.webp",
        width: 1200,
        height: 630,
        alt: "Spica Terapias — Terapias Holísticas en Rosario",
      },
    ],
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProofStrip />
      <SobreSilvanaPreview />
      <TerapiasImageSection />
      <CursosSection />
      <AulaVirtualSection />
      <GaleriaCarrusel />
      <TestimoniosSection />
      <CtaFinal />
    </>
  );
}
