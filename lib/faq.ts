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

/**
 * FAQ de la página de la calculadora. Preguntas que la gente escribe en Google
 * tal cual, respondidas sin prometer cuantías.
 */
export const FAQ_CALCULADORA = [
  {
    q: "¿Cómo se calcula la indemnización por un accidente de tráfico?",
    paras: [
      "El baremo suma tres conceptos. Primero, los días que tardas en curarte, cada uno tarifado según cuánto te limitó: hay un importe por día de hospitalización, otro por día de baja y otro por el resto de días hasta la estabilización. Segundo, las intervenciones quirúrgicas, con una horquilla por cada una según su complejidad. Y tercero, las secuelas que te quedan de forma permanente, valoradas en puntos.",
      "A eso se añaden conceptos que la calculadora no cubre, como el lucro cesante o los gastos futuros de tratamiento, y que en casos graves pesan más que todo lo anterior junto.",
    ],
  },
  {
    q: "¿Qué es un punto de secuela y cuánto vale?",
    paras: [
      "Un punto de secuela es la unidad con la que el baremo mide el daño permanente. No tiene un precio fijo: el importe depende del número total de puntos y de la edad del lesionado. Es progresivo, así que veinte puntos valen mucho más que veinte veces un punto, y a menor edad el mismo punto vale más, porque la secuela acompañará a la persona más años.",
      "Además, las secuelas concurrentes no se suman: se combinan mediante una fórmula que impide que el total supere los cien puntos.",
    ],
  },
  {
    q: "¿Por qué la calculadora da una horquilla y no una cifra exacta?",
    paras: [
      "Porque los puntos de secuela los fija un médico después de explorar al lesionado, no un formulario. Cada secuela tiene en el baremo un rango de puntos, y dónde caes dentro de ese rango depende de tu exploración, de tus pruebas y de cómo te limita en la práctica.",
      "Cualquier calculadora que te dé una cifra exacta te está asignando un punto fijo por nombre de lesión, lo que es médicamente falso. Estrechar la horquilla es precisamente el trabajo de una valoración pericial.",
    ],
  },
  {
    q: "¿Qué es el lucro cesante y por qué no lo incluye la calculadora?",
    paras: [
      "Es lo que dejas de ganar por causa de la lesión o de la secuela. Se calcula sobre tus ingresos reales y sobre tu situación laboral, así que no se puede estimar sin conocer tu caso concreto.",
      "La Ley 5/2025 introdujo aquí un cambio relevante: el cómputo de ingresos que sirve de base nunca puede quedar por debajo del salario mínimo interprofesional. En lesiones que afectan a la capacidad de trabajar, esta partida puede superar a las demás sumadas.",
    ],
  },
  {
    q: "¿Necesito tener el alta médica para saber lo que me corresponde?",
    paras: [
      "Para la parte de secuelas, sí. Sin alta no hay estabilización, y sin estabilización el daño permanente todavía no es valorable: lo que hoy parece una secuela puede seguir mejorando.",
      "Los días de recuperación transcurridos sí se pueden contar desde el principio. Si aún estás en tratamiento, la estimación que verás cubre solo esa parte, y conviene revisarla cuando te den el alta.",
    ],
  },
  {
    q: "¿La aseguradora está obligada a pagar lo que dice el baremo?",
    paras: [
      "El baremo es de aplicación obligatoria para cuantificar el daño en accidentes de circulación, pero la cifra concreta depende de dos cosas que se discuten caso por caso: cuántos puntos de secuela se reconocen y cómo se reparte la responsabilidad del accidente.",
      "Ahí es donde un informe pericial cambia el resultado, porque documenta técnicamente el daño en lugar de aceptar la valoración que hace el servicio médico de la aseguradora.",
    ],
  },
  {
    q: "¿Guardáis los datos que introduzco en la calculadora?",
    paras: [
      "No. El cálculo se ejecuta íntegramente en tu navegador y las respuestas se quedan en la memoria de sesión de tu dispositivo, no en ningún servidor.",
      "Solo si al reservar marcas la casilla correspondiente se envía un resumen de la estimación junto con la cita, para que la valoración empiece con contexto. Puedes reservar sin marcarla.",
    ],
  },
] as const;

export function faqCalculadoraSchemaEntities() {
  return FAQ_CALCULADORA.map(({ q, paras }) => ({
    question: q,
    answer: paras.join(" "),
  }));
}
