import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/admin", "/aula"],
    },
    sitemap: "https://spicaterapias.com.ar/sitemap.xml",
  };
}
