import type { Metadata } from "next";
import { Cormorant_Garamond, Questrial } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import JsonLd from "@/components/ui/JsonLd";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import SiteChrome from "@/components/layout/SiteChrome";
import {
  getLocalBusinessSchema,
  getPersonSchema,
  getWebSiteSchema,
} from "@/lib/schema";

const cormorantGaramond = Cormorant_Garamond({
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-dm-serif",
  display: "swap",
});

const questrial = Questrial({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-questrial",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://spicaterapias.com.ar"),
  title: {
    default: "Spica Terapias | Terapias Holísticas y Formaciones en Rosario",
    template: "%s | Spica Terapias",
  },
  description:
    "Espacio de desarrollo integral y terapias holísticas complementarias. Tarot terapéutico, carta astral, biodecodificación. Sesiones online y presenciales. Silvana Fernández, Rosario, Argentina.",
  keywords: [
    "terapias holísticas rosario",
    "tarot terapéutico",
    "carta astral",
    "biodecodificación",
    "reiki usui rosario",
    "terapias complementarias argentina",
    "silvana fernandez terapeuta",
  ],
  openGraph: {
    siteName: "Spica Terapias",
    locale: "es_AR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${cormorantGaramond.variable} ${questrial.variable}`}
    >
      <body className="antialiased flex flex-col min-h-screen">
        <SiteChrome
          chrome={
            <>
              <JsonLd data={getLocalBusinessSchema()} />
              <JsonLd data={getPersonSchema()} />
              <JsonLd data={getWebSiteSchema()} />
              <Navbar />
            </>
          }
          footer={
            <>
              <Footer />
              <WhatsAppButton />
            </>
          }
        >
          {children}
        </SiteChrome>
      </body>
    </html>
  );
}
