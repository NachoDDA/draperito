// Copy de las FAQ — fuente única para la sección visible y para el JSON-LD
// de FAQPage. Todo va indexado por idioma.

import type { Lang } from "@/lib/i18n";

type QA = { q: string; a: string };
type QALarga = { q: string; paras: string[] };

export const FAQ_SHORT: Record<Lang, QA[]> = {
  es: [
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
  ],
  en: [
    {
      q: "What if, after the first assessment, you don't think my case holds up?",
      a: "I'll tell you straight. You don't move on to a report with no foundation, and the spending stops there.",
    },
    {
      q: "What exactly do the €50 buy?",
      a: "A 20-minute video call reviewing your medical records, a clinical conclusion and a recommended next step. If you commission a report, it's deducted.",
    },
    {
      q: "What if I need to cancel?",
      a: "Full refund or free rescheduling as long as you give more than 12 hours' notice.",
    },
    {
      q: "Do I need a solicitor to commission the report?",
      a: "Not for the assessment itself. You will need one for any proceedings afterwards, and I'll tell you when that moment comes.",
    },
    {
      q: "Is my data protected?",
      a: "Health data is processed under article 9 GDPR. I never share information without your express consent.",
    },
  ],
};

export const FAQ_LONG: Record<Lang, QALarga[]> = {
  es: [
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
  ],
  en: [
    {
      q: "What is a medico-legal report and what is it for?",
      paras: [
        "A medico-legal report is a clinical assessment carried out by a specialist doctor for legal purposes. It does not simply describe an injury: it analyses how that injury evolved, quantifies the lasting effects and establishes their real impact on function, independence and daily life.",
        "The aim is a clear, rigorous and impartial assessment that makes it possible to understand what happened and what the consequences are, whether for court proceedings or for an out-of-court claim.",
        "As a medical expert, I translate clinical findings into objective, well-founded conclusions that can actually be acted on. That assessment is what establishes recovery times, identifies permanent sequelae and gives a claim solid medical footing.",
        "The report can also be defended in court through expert testimony, bringing technical clarity to a setting where medical information is not always read correctly.",
        "Every case needs its own analysis, because only a precise assessment produces conclusions that are reliable and genuinely useful.",
      ],
    },
    {
      q: "Why is a consultant in Physical Medicine and Rehabilitation the right doctor to assess bodily injury?",
      paras: [
        "The four years of specialist training in Rehabilitation are built around diagnosing injuries and illness and analysing how they affect the person as a whole: mobility, independence, capacity to work and quality of life.",
        "That training also covers the objective scales and tests used to measure limitation, grade permanent sequelae and establish a recovery prognosis.",
        "Its multidisciplinary nature makes it possible to draw on several medical fields at once and to translate clinical findings into the real impact they have on a patient's daily and social life, which is precisely what matters in a medico-legal setting.",
      ],
    },
  ],
};

/**
 * FAQ de la página de la calculadora. Preguntas que la gente escribe en Google
 * tal cual, respondidas sin prometer cuantías.
 */
export const FAQ_CALCULADORA: Record<Lang, QALarga[]> = {
  es: [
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
  ],
  en: [
    {
      q: "How is compensation for a road traffic accident calculated in Spain?",
      paras: [
        "The Spanish scale adds up three things. First, the days you take to recover, each priced according to how limited you were: one rate per day in hospital, another per day signed off work, and another for the remaining days until your condition stabilises. Second, surgical procedures, with a range for each depending on complexity. Third, the sequelae you are left with permanently, measured in points.",
        "On top of that sit items the calculator does not cover, such as loss of earnings or future treatment costs, which in serious cases weigh more than everything above combined.",
      ],
    },
    {
      q: "What is a sequela point and what is it worth?",
      paras: [
        "A sequela point is the unit the Spanish scale uses to measure permanent damage. It has no fixed price: the amount depends on the total number of points and on the injured person's age. It is progressive, so twenty points are worth far more than twenty times one point, and the younger the person the more each point is worth, because they will live with the consequences for longer.",
        "Concurrent sequelae are also not simply added together: they are combined through a formula that keeps the total from ever exceeding one hundred points.",
      ],
    },
    {
      q: "Why does the calculator give a range instead of an exact figure?",
      paras: [
        "Because sequela points are set by a doctor after examining the injured person, not by a form. Each sequela has a range of points in the scale, and where you fall within that range depends on your examination, your imaging and how the injury actually limits you.",
        "Any calculator that hands you an exact figure is assigning a fixed point value per injury name, which is medically false. Narrowing that range is precisely the job of a medico-legal assessment.",
      ],
    },
    {
      q: "What is loss of earnings and why is it not in the calculator?",
      paras: [
        "It is the income you lose because of the injury or the sequela. It is calculated on your actual earnings and your employment situation, so it cannot be estimated without knowing your specific case.",
        "Ley 5/2025 brought in a significant change here: the income figure used as the basis can never fall below the Spanish minimum wage. For injuries that affect your ability to work, this item can exceed all the others put together.",
      ],
    },
    {
      q: "Do I need to be medically discharged to know what I am owed?",
      paras: [
        "For the sequelae, yes. Without discharge there is no stabilisation, and without stabilisation permanent damage cannot yet be assessed: what looks like a lasting effect today may still improve.",
        "Recovery days already elapsed can be counted from the start. If you are still in treatment, the estimate you see covers only that part, and it is worth revisiting once you are discharged.",
      ],
    },
    {
      q: "Is the insurer obliged to pay what the scale says?",
      paras: [
        "The scale is binding for quantifying damage in road traffic accidents, but the actual figure depends on two things argued case by case: how many sequela points are recognised, and how liability for the accident is apportioned.",
        "That is where an expert report changes the outcome, because it documents the damage technically instead of accepting the assessment made by the insurer's own medical service.",
      ],
    },
    {
      q: "Do you store the data I enter into the calculator?",
      paras: [
        "No. The calculation runs entirely in your browser and your answers stay in your device's session memory, not on any server.",
        "Only if you tick the relevant box when booking is a summary of the estimate sent along with the appointment, so the assessment starts with context. You can book without ticking it.",
      ],
    },
  ],
};

/** Pares pregunta/respuesta planos para schema.org FAQPage.mainEntity */
export function faqSchemaEntities(lang: Lang = "es") {
  return [
    ...FAQ_SHORT[lang].map(({ q, a }) => ({ question: q, answer: a })),
    ...FAQ_LONG[lang].map(({ q, paras }) => ({
      question: q,
      answer: paras.join(" "),
    })),
  ];
}

export function faqCalculadoraSchemaEntities(lang: Lang = "es") {
  return FAQ_CALCULADORA[lang].map(({ q, paras }) => ({
    question: q,
    answer: paras.join(" "),
  }));
}
