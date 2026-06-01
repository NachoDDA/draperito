// LLM-discoverable index file, following the llms.txt convention (https://llmstxt.org).
//
// This file is the "table of contents" for AI agents / LLM crawlers visiting the site.
// Format: H1 (practice name), blockquote summary, then sections of linked resources.
//
// IMPORTANT: when page content changes, also update the matching strings here AND in
// llms-full.txt/route.ts. There is intentionally no shared source — duplication is
// accepted because the content rarely changes.

export const dynamic = "force-static";

const content = `# Dra. Clara Vidal Millet

> Última actualización: 2026-06-01

> Perito médico en Valencia. Valoración pericial del daño corporal con visión clínica completa, desde la lesión inicial hasta la secuela definitiva. Médica especialista en Medicina Física y Rehabilitación, capacitada en Valoración del Daño Corporal por el Ilustre Colegio Oficial de Médicos de Valencia. Nº colegiada 462875302.

Servicios principales:
- Dudas iniciales por WhatsApp (gratuito)
- Valoración pericial por videoconsulta (50 €, 20 min)
- Informe pericial médico escrito (desde 500 €)
- Ratificación judicial del informe (300 €)
- Revisión de informes periciales de terceros (desde 100 €)
- Reunión profesional gratuita para abogados y despachos

## Páginas principales

- [Inicio](https://draperito.com/): presentación, cuatro situaciones frecuentes, proceso de cuatro niveles, FAQ.
- [Para abogados](https://draperito.com/abogados): información técnica, compromiso de servicio y honorarios para despachos y aseguradoras.
- [Para abogados (llms.txt)](https://draperito.com/abogados/llms.txt): resumen markdown específico de la página de despachos.

## Documentos legales

- [Aviso legal](https://draperito.com/aviso-legal)
- [Política de privacidad](https://draperito.com/politica-de-privacidad): tratamiento de datos de salud (art. 9 RGPD)
- [Política de cookies](https://draperito.com/politica-de-cookies)
- [Términos y condiciones](https://draperito.com/terminos-y-condiciones)

## Especialidad y enfoque

Medicina Física y Rehabilitación con capacitación pericial. Trayectoria: guardias en traumatología (fase aguda), consulta de rehabilitación (evolución clínica), unidad del dolor (dolor y secuelas), estabilización. Esa visión integral —de la lesión inicial a la secuela definitiva— es lo que diferencia un informe pericial que se sostiene en sala. Miembro de SERMEF, SED, SERI.

## Formación y trayectoria

- Graduada en Medicina y Cirugía por la Universidad de Valencia.
- Especialista en Medicina Física y Rehabilitación (residencia en el Hospital Gregorio Marañón, Madrid).
- Médico adjunto en el Hospital de la Ribera (Unidad de Musculoesquelético de Rehabilitación y Unidad de Dolor).
- Capacitación en Valoración del Daño Corporal por el Colegio Oficial de Médicos de Valencia.
- Máster en Valoración del Daño Corporal y Perito Judicial.
- Máster en Dolor Musculoesquelético; Máster en Ecografía Musculoesquelética e Intervencionismo; Máster en Medicina Manual Musculoesquelética.
- Miembro de SERMEF (y su grupo de dolor), Sociedad Española del Dolor (SED) y Sociedad de Rehabilitación Intervencionista (SERI).
- Autora de numerosos artículos en revistas de impacto.

## Marco normativo aplicable

- Ley 35/2015 — sistema de valoración del daño corporal en accidentes de circulación.
- Ley 5/2025 — actualización del baremo (cuantías 2026, +2,9 %).
- RDL 8/2015 — Ley General de la Seguridad Social, baremo orientativo para accidentes laborales.
- Art. 9 RGPD — tratamiento de datos de salud (categoría especial).
- Ley 41/2002 — Autonomía del paciente (historia clínica).

## Contacto

- Email: clara@draperito.com
- WhatsApp: +34 696 782 485
- Dirección profesional: C/ Cirilo Amorós, 57, 46004 Valencia, España
- LinkedIn: https://www.linkedin.com/in/claravidalmillet/
- Reserva online (valoración 50 €): https://cal.eu/clara-vidal-millet-ym8li5/valoracion
- Reserva online (reunión profesional gratuita, abogados): https://cal.eu/clara-vidal-millet-ym8li5/despachos

## Optional

- [llms-full.txt](https://draperito.com/llms-full.txt): contenido completo de todas las páginas en markdown.
- [Sitemap XML](https://draperito.com/sitemap.xml)
`;

export async function GET() {
  return new Response(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, must-revalidate",
    },
  });
}
