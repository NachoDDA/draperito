// Site-wide configuration. Single source of truth for contact + booking links.

export const SITE_URL = "https://draperito.com";

// WhatsApp — number in international format, no '+' or spaces.
// Spain +34 696 782 485 → "34696782485"
export const WHATSAPP_NUMBER = "34696782485";
export const WHATSAPP_MESSAGE =
  "Hola Clara, tengo la siguiente duda sobre el proceso ";

export function whatsappUrl(): string {
  const text = encodeURIComponent(WHATSAPP_MESSAGE);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

// Cal.com — EU instance. We keep both the full URL (for noscript / fallback)
// and the short calLink (for the modal embed). The embed library appends
// the calLink to the embedJsUrl origin (cal.eu).
// Use the canonical www. host directly — `cal.eu` 301s to `www.cal.eu`,
// and CSP checks the redirect target, so we'd get blocked on every load
// if we shipped the bare-domain URL.
export const CAL_EMBED_JS_URL = "https://www.cal.eu/embed/embed.js";

export const CAL_VALORACION_LINK = "clara-vidal-millet-ym8li5/valoracion";
export const CAL_ABOGADOS_LINK = "clara-vidal-millet-ym8li5/despachos";

export const CAL_VALORACION_URL = `https://cal.eu/${CAL_VALORACION_LINK}`;
export const CAL_ABOGADOS_URL = `https://cal.eu/${CAL_ABOGADOS_LINK}`;

// Campo del formulario de reserva donde la calculadora deja su resumen.
//
// `notes` es el campo «Additional notes» que Cal.com trae de serie en todos los
// tipos de evento, así que esto funciona sin tocar nada en el panel. El
// identificador tiene que coincidir EXACTAMENTE: si no existe, Cal.com descarta
// el prefill en silencio y la reserva sigue funcionando igual.
//
// Si algún día se crea una pregunta dedicada (para que el resumen no comparta
// sitio con lo que quiera escribir el paciente), basta cambiar esta constante
// por el identificador de ese campo.
export const CAL_CAMPO_RESUMEN = "notes";

export function valoracionHref(): string {
  return CAL_VALORACION_URL || "#reservar";
}

export function abogadosHref(): string {
  return CAL_ABOGADOS_URL || "#reunion";
}

// Email — single corporate address.
export const EMAIL_CONTACT = "clara@draperito.com";

// Consulta details (footer).
export const CONSULTA_ADDRESS_LINE1 = "C/ Cirilo Amorós, 57";
export const CONSULTA_ADDRESS_LINE2 = "46004 Valencia";

// Practitioner identity.
export const COLEGIADO_NUM = "462875302";
export const COLEGIO = "ICOM Valencia";

// Social links.
export const LINKEDIN_URL = "https://www.linkedin.com/in/claravidalmillet/";

// Asset paths (served from /public).
// Slots are named by USE, not by filename. Swap values to swap which photo
// appears in the hero vs the Sobre Clara section.
export const PORTRAIT_IMAGE = "/clara-portrait-2.jpg"; // hero portrait (rendered B&W via CSS filter)
export const PORTRAIT_IMAGE_SOBRE = "/clara-portrait.jpg"; // Sobre Clara portrait (color)

// LLM-discoverability — markdown alternate exposed via <link rel="alternate">.
// Spread this into each page's `alternates.types` because Next.js metadata
// replaces the `alternates` object per page rather than merging.
export const LLM_ALTERNATE_TYPES = {
  "text/markdown": "/llms.txt",
} as const;

export const LLM_ALTERNATE_ABOGADOS_TYPES = {
  "text/markdown": "/abogados/llms.txt",
} as const;

export const LLM_ALTERNATE_CALCULADORA_TYPES = {
  "text/markdown": "/calculadora-indemnizacion/llms.txt",
} as const;
