// FAQ copy — single source for the visible FAQ section and FAQPage JSON-LD.

export const FAQ_SHORT = [
  {
    q: "¿Y si después de la primera valoración no ves futuro a mi caso?",
    a: "Te lo digo claro. No avanzas a un informe que no tiene base, y aquí termina el gasto.",
  },
  {
    q: "¿Los 50 € son a cambio de qué exactamente?",
    a: "20 minutos de videollamada con análisis de tu documentación, conclusión clínica y siguiente paso recomendado. Si encargas informe, se te descuentan.",
  },
  {
    q: "¿Y si quiero cancelar?",
    a: "Reembolso íntegro o reprogramación gratuita si avisas con más de 12 horas.",
  },
  {
    q: "¿Necesito un abogado para encargar el informe?",
    a: "No es imprescindible para la valoración. Para el procedimiento posterior sí lo necesitarás; te indico el momento adecuado.",
  },
  {
    q: "¿Mis datos están protegidos?",
    a: "Tratamiento conforme al art. 9 RGPD para datos de salud. No comparto información sin tu consentimiento expreso.",
  },
] as const;

export const FAQ_LONG = [
  {
    q: "¿Qué es un peritaje médico y para qué sirve?",
    paras: [
      "Un peritaje médico es una valoración clínica con finalidad médico-legal realizada por un médico especializado. No se limita a describir una lesión, sino que analiza su evolución, cuantifica las secuelas y determina su impacto real en la funcionalidad, la autonomía y la vida diaria.",
      "El objetivo es ofrecer una valoración clara, rigurosa e imparcial que permita entender qué ha ocurrido y cuáles son sus consecuencias, ya sea en un proceso judicial o en una reclamación extrajudicial.",
      "Como médico perito, traduzco los hallazgos clínicos en conclusiones objetivas y fundamentadas, útiles para la toma de decisiones. Esta valoración resulta clave para establecer tiempos de recuperación, identificar secuelas permanentes y sostener una reclamación con base médica sólida.",
      "Además, el informe puede ser defendido en juicio mediante ratificación, aportando claridad técnica en un entorno donde no siempre se interpreta adecuadamente la información médica.",
      "Cada caso requiere un análisis individualizado, porque solo una valoración precisa permite ofrecer conclusiones fiables y verdaderamente útiles.",
    ],
  },
  {
    q: "¿Por qué un médico especialista en Medicina Física y Rehabilitación es el idóneo para realizar un informe de valoración del daño corporal?",
    paras: [
      "La formación durante 4 años de un médico especialista en Rehabilitación se centra en diagnosticar lesiones y enfermedades y analizar cómo afectan a la funcionalidad global de la persona, incluyendo su movilidad, autonomía, capacidad laboral y calidad de vida.",
      "Además, está entrenado en el uso de escalas y pruebas objetivas para medir limitaciones, valorar secuelas permanentes y establecer pronósticos de recuperación.",
      "Su enfoque multidisciplinar le permite integrar conocimientos de varias áreas médicas y traducir los hallazgos clínicos en el impacto real que tienen sobre la vida diaria y social del paciente, lo que resulta fundamental en el ámbito médico-legal.",
    ],
  },
] as const;

/** Flat Q/A pairs for schema.org FAQPage.mainEntity */
export function faqSchemaEntities() {
  return [
    ...FAQ_SHORT.map(({ q, a }) => ({ question: q, answer: a })),
    ...FAQ_LONG.map(({ q, paras }) => ({
      question: q,
      answer: paras.join(" "),
    })),
  ];
}
