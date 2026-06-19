import { MetadataRoute } from "next";
import fs from "fs";
import path from "path";

const BASE_URL = "https://spicaterapias.com.ar";

const STATIC_ROUTES: MetadataRoute.Sitemap = [
  {
    url: BASE_URL,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 1.0,
  },
  {
    url: `${BASE_URL}/nosotros`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    url: `${BASE_URL}/formaciones`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.9,
  },
  {
    url: `${BASE_URL}/formaciones/astrologia`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    url: `${BASE_URL}/formaciones/barras-de-acces`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    url: `${BASE_URL}/formaciones/biodecodificacion`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    url: `${BASE_URL}/formaciones/reiki-usui`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    url: `${BASE_URL}/formaciones/tarot`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    url: `${BASE_URL}/blog`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.8,
  },
  {
    url: `${BASE_URL}/contacto`,
    lastModified: new Date(),
    changeFrequency: "yearly",
    priority: 0.6,
  },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const blogDir = path.join(process.cwd(), "content", "blog");
  let blogRoutes: MetadataRoute.Sitemap = [];

  if (fs.existsSync(blogDir)) {
    const files = fs
      .readdirSync(blogDir)
      .filter((f) => f.endsWith(".mdx") || f.endsWith(".md"));

    blogRoutes = files.map((f) => ({
      url: `${BASE_URL}/blog/${f.replace(/\.(mdx|md)$/, "")}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));
  }

  return [...STATIC_ROUTES, ...blogRoutes];
}
