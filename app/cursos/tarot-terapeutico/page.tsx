import type { Metadata } from "next";
import TarotLandingPage from "@/components/cursos/TarotLandingPage";

export const metadata: Metadata = {
  title: "Tarot Terapéutico — Formación Online",
  description:
    "Formación online de Tarot Terapéutico con Silvana Fernández: 13 clases en video para aprender el Tarot como lenguaje simbólico y herramienta de autoconocimiento. Ética, profunda y alejada de la adivinación. Acceso de por vida.",
  openGraph: {
    title: "Tarot Terapéutico — Formación Online | Spica Terapias",
    description:
      "13 clases en video para aprender el Tarot como herramienta de autoconocimiento. Una práctica profunda, ética y alejada de la adivinación.",
    type: "website",
  },
};

export default function Page() {
  return <TarotLandingPage />;
}
