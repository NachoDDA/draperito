import { Eyebrow } from "@/components/shared/Eyebrow";

const SHORT = [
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
];

const LONG = [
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
];

type ShortQA = (typeof SHORT)[number];
type LongQA = (typeof LONG)[number];

function ShortCard({ o, className = "" }: { o: ShortQA; className?: string }) {
  return (
    <div className={`p-7 md:p-[30px] bg-paper ${className}`}>
      <div
        className="font-serif text-[18px] md:text-[19px] text-ink mb-2.5 leading-[1.25]"
        style={{ letterSpacing: "-0.01em" }}
      >
        {o.q}
      </div>
      <p className="text-sm text-mute leading-[1.55]">{o.a}</p>
    </div>
  );
}

function LongCard({ b, className = "" }: { b: LongQA; className?: string }) {
  return (
    <div className={`p-7 md:p-9 bg-paper ${className}`}>
      <div
        className="font-serif text-[22px] text-ink mb-4 leading-[1.2]"
        style={{ letterSpacing: "-0.015em" }}
      >
        {b.q}
      </div>
      {b.paras.map((p, i) => (
        <p
          key={i}
          className={`text-sm text-mute leading-[1.65] ${
            i < b.paras.length - 1 ? "mb-3" : ""
          }`}
        >
          {p}
        </p>
      ))}
    </div>
  );
}

export function FAQ() {
  return (
    <section id="faq" className="bg-paper-alt border-b border-line reveal">
      <div className="wrap py-16 md:py-24">
        <Eyebrow className="mb-3.5">05 — Antes de reservar</Eyebrow>
        <h2
          className="font-serif text-ink max-w-[760px] mb-12"
          style={{
            fontSize: "clamp(28px, 4.4vw, 40px)",
            letterSpacing: "-0.02em",
            lineHeight: 1.1,
          }}
        >
          Preguntas frecuentes
        </h2>

        {/* Mobile: single column, natural order (5 short, then 2 long). */}
        <div className="grid grid-cols-1 border-t border-l border-line md:hidden">
          {SHORT.map((o, i) => (
            <ShortCard key={i} o={o} className="border-r border-b border-line" />
          ))}
          {LONG.map((b, i) => (
            <LongCard key={i} b={b} className="border-r border-b border-line" />
          ))}
        </div>

        {/* Desktop: two independent column stacks so the long blocks pack
            tightly (masonry) — "¿Por qué…?" rises beside the short questions
            and the empty space falls to the bottom-right. */}
        <div className="hidden md:grid grid-cols-2 border-t border-l border-line">
          <div className="border-r border-line flex flex-col">
            <ShortCard o={SHORT[0]} className="border-b border-line" />
            <ShortCard o={SHORT[2]} className="border-b border-line" />
            <ShortCard o={SHORT[4]} className="border-b border-line" />
            <LongCard b={LONG[0]} className="border-b border-line" />
          </div>
          <div className="border-r border-line flex flex-col">
            <ShortCard o={SHORT[1]} className="border-b border-line" />
            <ShortCard o={SHORT[3]} className="border-b border-line" />
            <LongCard b={LONG[1]} className="border-b border-line" />
          </div>
        </div>
      </div>
    </section>
  );
}
