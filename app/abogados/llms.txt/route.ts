// Page-scoped llms.txt for /abogados — linked via alternates.types on that route only.

export const dynamic = "force-static";

const content = `# Peritaje médico para abogados — Dra. Clara Vidal Millet

> Perito médico en Valencia para abogados, despachos y aseguradoras. Informes de valoración del daño corporal con visión clínica completa (lesión inicial → secuela definitiva), entrega en menos de 3 semanas, ratificación judicial en Comunidad Valenciana. Médica especialista en Medicina Física y Rehabilitación. Nº colegiada 462875302 · ICOM Valencia.

## Compromisos de servicio

- Respuesta a encargo: menos de 48 h
- Entrega de informe: menos de 3 semanas
- Ratificación: Comunidad Valenciana
- Honorarios: siempre por escrito antes de empezar

## Servicios para despachos

- Informe pericial médico de valoración del daño corporal (desde 500 €)
- Revisión de informes periciales adversos (desde 100 €)
- Ratificación judicial del informe (300 €)
- Reunión profesional gratuita (videollamada): https://cal.eu/clara-vidal-millet-ym8li5/despachos

## Enfoque diferencial

Trayectoria clínica en traumatología aguda, rehabilitación, unidad del dolor y estabilización. Capacitación en Valoración del Daño Corporal (ICOM Valencia). Máster en Valoración del Daño Corporal y Perito Judicial. Miembro de SERMEF, SED y SERI.

## Marco normativo

- Ley 35/2015 y Ley 5/2025 (baremo de circulación)
- RDL 8/2015 (baremo orientativo laboral)
- Art. 9 RGPD (datos de salud)

## Contacto profesional

- Email: clara@draperito.com
- WhatsApp: +34 696 782 485
- Consulta: C/ Cirilo Amorós, 57, 46004 Valencia
- LinkedIn: https://www.linkedin.com/in/claravidalmillet/

## Más contexto

- [Inicio (particulares)](https://draperito.com/)
- [Contenido completo del sitio](https://draperito.com/llms-full.txt)
- [Índice general llms.txt](https://draperito.com/llms.txt)
`;

export async function GET() {
  return new Response(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, must-revalidate",
    },
  });
}
