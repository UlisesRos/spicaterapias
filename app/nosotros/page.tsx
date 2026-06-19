import type { Metadata } from "next";
import NosotrosHeroImage from "@/components/nosotros/NosotrosHeroImage";
import SobreSpicaSection from "@/components/nosotros/SobreSpicaSection";
import SilvanaBioSection from "@/components/nosotros/SilvanaBioSection";
import CertificacionesCarrusel from "@/components/nosotros/CertificacionesCarrusel";

export const metadata: Metadata = {
  title: "Nosotros",
  description:
    "Conocé a Silvana Fernández, terapeuta holística y creadora de Spica Terapias. Su historia, su camino y su misión.",
};

export default function NosotrosPage() {
  return (
    <>
      <NosotrosHeroImage />
      <SobreSpicaSection />
      <SilvanaBioSection />
      <CertificacionesCarrusel />
    </>
  );
}
