import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/config";

const LEGAL_PATHS = [
  "/aviso-legal",
  "/politica-de-privacidad",
  "/politica-de-cookies",
  "/terminos-y-condiciones",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/calculadora-indemnizacion`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/abogados`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...LEGAL_PATHS.map((path) => ({
      url: `${SITE_URL}${path}`,
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
  ];
}
