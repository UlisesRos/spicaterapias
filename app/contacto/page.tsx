import type { Metadata } from "next"
import ContactoPage from "@/components/contacto/ContactoPage"

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Escribile a Silvana Fernández de Spica Terapias. Consultá sobre terapias individuales, formaciones o cualquier duda que tengas. Responde en el día.",
  alternates: {
    canonical: "https://spicaterapias.com.ar/contacto",
  },
  openGraph: {
    title: "Contacto — Spica Terapias",
    description:
      "Escribile a Silvana para consultar sobre terapias individuales, formaciones o coordinar una sesión.",
    url: "https://spicaterapias.com.ar/contacto",
  },
}

export default function Page() {
  return <ContactoPage />
}
