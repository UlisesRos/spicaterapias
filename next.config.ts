import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // URLs del aula vieja del curso de tarot → nueva plataforma de cursos
  async redirects() {
    return [
      { source: "/cursos/tarot-terapeutico/acceso", destination: "/aula/ingresar", permanent: true },
      { source: "/cursos/tarot-terapeutico/aula", destination: "/aula/tarot-terapeutico", permanent: true },
      { source: "/cursos/tarot-terapeutico/aula/:clase", destination: "/aula/tarot-terapeutico/:clase", permanent: true },
    ];
  },
  images: {
    qualities: [75, 95],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "spicaterapias.com.ar",
        port: "",
        pathname: "/wp-content/uploads/**",
      },
      {
        protocol: "https",
        hostname: "*.supabase.co",
        port: "",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
};

export default nextConfig;
