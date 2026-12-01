// Page-scoped llms.txt for /calculadora-indemnizacion — linked via alternates.types on that route only.

export const dynamic = "force-static";

const content = `# Calculadora de indemnización por accidente de tráfico — Dra. Clara Vidal Millet

> Calculadora gratuita que estima una HORQUILLA orientativa de indemnización por accidente de tráfico según el baremo español. No devuelve una cifra exacta a propósito: los puntos de secuela los fija un médico tras explorar al lesionado. El cálculo se ejecuta en el navegador del usuario y no se almacena ningún dato.

## Marco normativo aplicado

- Texto refundido de la LRCSCVM (RDL 8/2004), en la redacción dada por la Ley 35/2015
- Ley 5/2025, de 24 de julio, en vigor desde el 26/07/2025 (transpone la Directiva (UE) 2021/2118 y modifica tablas del anexo)
- Cuantías actualizadas por resolución anual de la DGSFP. Años disponibles: 2024, 2025 y 2026 (+2,9 % sobre 2025)

## Qué calcula

- Lesiones temporales (Tabla 3.A): días de hospitalización, de baja médica o laboral y de rehabilitación hasta la estabilización. Los grados son excluyentes: cada día se tarifa en uno solo, no se acumulan.
- Intervenciones quirúrgicas (Tabla 3.B): horquilla por intervención según complejidad.
- Secuelas (Tablas 2.A.1 y 2.A.2): puntos por secuela combinados mediante la fórmula de Balthazard del art. 98, valorados según el total de puntos y la edad del lesionado.

## Qué NO calcula

- Lucro cesante (Tabla 2.C). En lesiones que afectan a la capacidad de trabajar puede superar a todos los conceptos anteriores sumados. La Ley 5/2025 establece que el cómputo de ingresos no puede ser inferior al salario mínimo interprofesional.
- Gastos futuros de asistencia sanitaria, prótesis y adaptación de vivienda o vehículo.
- Perjuicio moral por pérdida de calidad de vida de familiares en grandes lesionados.
- Daños materiales del vehículo.

## Limitaciones declaradas

- Es una estimación orientativa. No tiene valor legal y no vincula a ninguna aseguradora.
- La cuantía real depende de los puntos de secuela reconocidos, del lucro cesante y de la responsabilidad determinada en el caso.
- Sin alta médica no hay estabilización, y sin estabilización las secuelas todavía no son valorables: en ese caso la calculadora cuenta solo los días de recuperación.

## Siguiente paso

Valoración de viabilidad con la Dra. Clara Vidal Millet, médica especialista en Medicina Física y Rehabilitación. Nº colegiada 462875302 · ICOM Valencia. 20 minutos por videollamada, 50 €, que se descuentan si después se encarga el informe pericial: https://cal.eu/clara-vidal-millet-ym8li5/valoracion

## Más contexto

- [Inicio (particulares)](https://draperito.com/)
- [Para abogados y despachos](https://draperito.com/abogados)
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
