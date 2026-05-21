import { Eyebrow } from "@/components/shared/Eyebrow";

const SHORT = [
  {
    q: "¿Y si después de la primera valoración no ves futuro a mi caso?",
    a: "Te lo digo claro. No avanzas a un informe que no tiene base, y aquí termina el gasto.",
  },
  {
    q: "¿Los 50 € son a cambio de qué exactamente?",
    a: "30 minutos de videollamada con análisis de tu documentación, conclusión clínica y siguiente paso recomendado. Si encargas informe, se te descuentan.",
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

export function FAQ() {
  return (
    <section id="faq" className="bg-paper-alt border-b border-line reveal">
      <div className="wrap py-16 md:py-24">
        <Eyebrow className="mb-3.5">04 — Antes de reservar</Eyebrow>
        <h2
          className="font-serif text-ink max-w-[760px] mb-12"
          style={{
            fontSize: "clamp(28px, 4.4vw, 40px)",
            letterSpacing: "-0.02em",
            lineHeight: 1.1,
          }}
        >
          Preguntas frecuentes.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-line">
          {SHORT.map((o, i) => (
            <div
              key={i}
              className="border-r border-b border-line p-7 md:p-[30px] bg-paper"
            >
              <div
                className="font-serif text-[18px] md:text-[19px] text-ink mb-2.5 leading-[1.25]"
                style={{ letterSpacing: "-0.01em" }}
              >
                {o.q}
              </div>
              <p className="text-sm text-mute leading-[1.55]">{o.a}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
          <div className="bg-paper border border-line p-7 md:p-9">
            <div
              className="font-serif text-[22px] text-ink mb-4 leading-[1.2]"
              style={{ letterSpacing: "-0.015em" }}
            >
              ¿Qué es un peritaje médico y para qué sirve?
            </div>
            <p className="text-sm text-mute leading-[1.65] mb-3">
              Un peritaje médico es una valoración clínica con finalidad
              médico-legal realizada por un médico especializado. No se limita a
              describir una lesión, sino que analiza su evolución, cuantifica
              las secuelas y determina su impacto real en la funcionalidad, la
              autonomía y la vida diaria.
            </p>
            <p className="text-sm text-mute leading-[1.65] mb-3">
              El objetivo es ofrecer una valoración clara, rigurosa e imparcial
              que permita entender qué ha ocurrido y cuáles son sus
              consecuencias, ya sea en un proceso judicial o en una reclamación
              extrajudicial.
            </p>
            <p className="text-sm text-mute leading-[1.65] mb-3">
              Como médico perito, traduzco los hallazgos clínicos en
              conclusiones objetivas y fundamentadas, útiles para la toma de
              decisiones. Esta valoración resulta clave para establecer tiempos
              de recuperación, identificar secuelas permanentes y sostener una
              reclamación con base médica sólida.
            </p>
            <p className="text-sm text-mute leading-[1.65] mb-3">
              Además, el informe puede ser defendido en juicio mediante
              ratificación, aportando claridad técnica en un entorno donde no
              siempre se interpreta adecuadamente la información médica.
            </p>
            <p className="text-sm text-mute leading-[1.65]">
              Cada caso requiere un análisis individualizado, porque solo una
              valoración precisa permite ofrecer conclusiones fiables y
              verdaderamente útiles.
            </p>
          </div>
          <div className="bg-paper border border-line p-7 md:p-9">
            <div
              className="font-serif text-[22px] text-ink mb-4 leading-[1.2]"
              style={{ letterSpacing: "-0.015em" }}
            >
              ¿Por qué un médico especialista en Medicina Física y
              Rehabilitación es el idóneo para realizar un informe de valoración
              del daño corporal?
            </div>
            <p className="text-sm text-mute leading-[1.65] mb-3">
              La formación durante 4 años de un médico especialista en
              Rehabilitación se centra en diagnosticar lesiones y enfermedades y
              analizar cómo afectan a la funcionalidad global de la persona,
              incluyendo su movilidad, autonomía, capacidad laboral y calidad de
              vida.
            </p>
            <p className="text-sm text-mute leading-[1.65] mb-3">
              Además, está entrenado en el uso de escalas y pruebas objetivas
              para medir limitaciones, valorar secuelas permanentes y establecer
              pronósticos de recuperación.
            </p>
            <p className="text-sm text-mute leading-[1.65]">
              Su enfoque multidisciplinar le permite integrar conocimientos de
              varias áreas médicas y traducir los hallazgos clínicos en el
              impacto real que tienen sobre la vida diaria y social del
              paciente, lo que resulta fundamental en el ámbito médico-legal.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
