// Internacionalización: castellano en la raíz, inglés bajo /en.
//
// El castellano NO se mueve a /es. Las URLs actuales ya están indexadas y
// moverlas costaría posicionamiento sin ganar nada.
//
// Este fichero es la ÚNICA fuente de verdad del emparejamiento entre idiomas.
// De él salen el selector de idioma del header, las etiquetas hreflang, el
// sitemap y los ficheros llms.txt. Si añades una página, añádela aquí primero.

export type Lang = "es" | "en";

export const LANGS: readonly Lang[] = ["es", "en"];
export const LANG_POR_DEFECTO: Lang = "es";

/** Código BCP-47 para los atributos lang y hreflang. */
export const HREFLANG: Record<Lang, string> = {
  es: "es-ES",
  en: "en",
};

export const NOMBRE_IDIOMA: Record<Lang, string> = {
  es: "Español",
  en: "English",
};

export type ClaveRuta =
  | "home"
  | "abogados"
  | "calculadora"
  | "valencia"
  | "alzira"
  | "alicante"
  | "madrid"
  | "murcia";

type Ruta = {
  clave: ClaveRuta;
  es: string;
  en: string;
  /** Prioridad en el sitemap. */
  prioridad: number;
};

export const RUTAS: readonly Ruta[] = [
  { clave: "home", es: "/", en: "/en", prioridad: 1 },
  { clave: "calculadora", es: "/calculadora-indemnizacion", en: "/en/compensation-calculator", prioridad: 0.9 },
  { clave: "abogados", es: "/abogados", en: "/en/for-lawyers", prioridad: 0.8 },
  { clave: "valencia", es: "/perito-medico-valencia", en: "/en/medical-expert-valencia", prioridad: 0.8 },
  { clave: "alzira", es: "/perito-medico-alzira", en: "/en/medical-expert-alzira", prioridad: 0.8 },
  { clave: "alicante", es: "/perito-medico-alicante", en: "/en/medical-expert-alicante", prioridad: 0.8 },
  { clave: "madrid", es: "/perito-medico-madrid", en: "/en/medical-expert-madrid", prioridad: 0.8 },
  { clave: "murcia", es: "/perito-medico-murcia", en: "/en/medical-expert-murcia", prioridad: 0.8 },
];

/**
 * Páginas legales. Solo existen en castellano a propósito: una traducción de
 * un texto jurídico español no vincula y abre la puerta a discrepancias entre
 * versiones. Desde el inglés se enlazan igualmente, con un aviso.
 */
export const RUTAS_LEGALES = [
  "/aviso-legal",
  "/politica-de-privacidad",
  "/politica-de-cookies",
  "/terminos-y-condiciones",
] as const;

export function rutaDe(clave: ClaveRuta, lang: Lang): string {
  const r = RUTAS.find((x) => x.clave === clave);
  if (!r) throw new Error(`Ruta desconocida: ${clave}`);
  return r[lang];
}

/** La misma página en el otro idioma, para el selector del header. */
export function rutaEquivalente(clave: ClaveRuta, actual: Lang): {
  lang: Lang;
  href: string;
} {
  const otro: Lang = actual === "es" ? "en" : "es";
  return { lang: otro, href: rutaDe(clave, otro) };
}

/** Pares hreflang de una página, incluido x-default (siempre el castellano). */
export function alternativasHreflang(clave: ClaveRuta, siteUrl: string) {
  const r = RUTAS.find((x) => x.clave === clave);
  if (!r) throw new Error(`Ruta desconocida: ${clave}`);
  return {
    languages: {
      "es-ES": `${siteUrl}${r.es}`,
      en: `${siteUrl}${r.en}`,
      "x-default": `${siteUrl}${r.es}`,
    },
  };
}

/** Las cinco zonas con consulta, en el orden en que se muestran. */
export const CIUDADES = ["valencia", "alzira", "alicante", "madrid", "murcia"] as const;
export type Ciudad = (typeof CIUDADES)[number];

export const NOMBRE_CIUDAD: Record<Ciudad, string> = {
  valencia: "Valencia",
  alzira: "Alzira",
  alicante: "Alicante",
  madrid: "Madrid",
  murcia: "Murcia",
};
