import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/config";
import { RUTAS, RUTAS_LEGALES } from "@/lib/i18n";

/**
 * Cada par de páginas (castellano + inglés) se declara DOS veces, una por
 * idioma, y ambas entradas llevan el mismo bloque de alternativas. Es lo que
 * pide Google: las referencias hreflang tienen que ser recíprocas o las
 * descarta.
 *
 * Las páginas legales solo existen en castellano, así que van sin alternativas.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const paginas: MetadataRoute.Sitemap = RUTAS.flatMap((r) => {
    const languages = {
      "es-ES": `${SITE_URL}${r.es}`,
      en: `${SITE_URL}${r.en}`,
      "x-default": `${SITE_URL}${r.es}`,
    };
    return (["es", "en"] as const).map((lang) => ({
      url: `${SITE_URL}${r[lang]}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      // El inglés es la versión secundaria: medio escalón por debajo.
      priority: lang === "es" ? r.prioridad : Math.max(r.prioridad - 0.1, 0.1),
      alternates: { languages },
    }));
  });

  const legales: MetadataRoute.Sitemap = RUTAS_LEGALES.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: "yearly" as const,
    priority: 0.3,
  }));

  return [...paginas, ...legales];
}
