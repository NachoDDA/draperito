import { Eyebrow } from "@/components/shared/Eyebrow";
import type { Lang } from "@/lib/i18n";

const COPY = {
  es: {
    eyebrow: "02 — Honorarios orientativos",
    h2: "Tarifas profesionales",
    nota: "* PRESUPUESTO INDIVIDUALIZADO POR ESCRITO ANTES DE FORMALIZAR EL ENCARGO · IVA NO INCLUIDO",
    fees: [
      {
        t: "Informe pericial estándar",
        p: "Desde 500 €",
        d: "Tras valoración previa de viabilidad. Caso sin complejidades técnicas adicionales.",
      },
      {
        t: "Ratificación judicial",
        p: "300 €",
        d: "Cubre ratificación, desplazamiento dentro de la Comunidad Valenciana (<45 min) y preparación.",
      },
      {
        t: "Revisión de informes",
        p: "Desde 100 €",
        d: "Revisión de informes o periciales sin encargo de uno nuevo. Honorarios a convenir según entidad y complejidad del informe a revisar.",
      },
      {
        t: "Acuerdo marco",
        p: "Negociable",
        d: "Para despachos con volumen recurrente. Tarifas reducidas y plazos prioritarios.",
      },
    ],
  },
  en: {
    eyebrow: "02 — Indicative fees",
    h2: "Professional rates",
    nota: "* AN INDIVIDUAL WRITTEN QUOTE IS ISSUED BEFORE ANY INSTRUCTION IS FORMALISED · VAT NOT INCLUDED",
    fees: [
      {
        t: "Standard expert report",
        p: "From €500",
        d: "Following a prior viability assessment. Cases without additional technical complexity.",
      },
      {
        t: "Testimony in court",
        p: "€300",
        d: "Covers the testimony itself, travel within the Valencian Community (under 45 min) and preparation.",
      },
      {
        t: "Review of reports",
        p: "From €100",
        d: "Review of existing reports without commissioning a new one. Fees agreed according to the length and complexity of the report under review.",
      },
      {
        t: "Framework agreement",
        p: "Negotiable",
        d: "For firms with recurring volume. Reduced rates and priority turnaround.",
      },
    ],
  },
} satisfies Record<Lang, unknown>;

export function Fees({ lang = "es" }: { lang?: Lang }) {
  const c = COPY[lang];

  return (
    <section className="bg-paper-alt border-b border-line reveal">
      <div className="wrap py-16 md:py-[88px]">
        <Eyebrow className="mb-3.5">{c.eyebrow}</Eyebrow>
        <h2
          className="font-serif text-ink mb-8 max-w-[720px]"
          style={{
            fontSize: "clamp(24px, 4vw, 38px)",
            letterSpacing: "-0.02em",
          }}
        >
          {c.h2}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {c.fees.map((f) => (
            <div
              key={f.t}
              className="bg-paper border border-line p-7 flex flex-col gap-3"
            >
              <div
                className="font-serif text-[22px] text-ink"
                style={{ letterSpacing: "-0.015em" }}
              >
                {f.t}
              </div>
              <div
                className="font-serif text-[32px]"
                style={{ color: "var(--accent-ink)", letterSpacing: "-0.02em" }}
              >
                {f.p}
              </div>
              <p className="text-[13.5px] text-mute leading-[1.55]">{f.d}</p>
            </div>
          ))}
        </div>
        <div className="font-mono text-[11px] text-mute mt-5 tracking-[0.06em]">
          {c.nota}
        </div>
      </div>
    </section>
  );
}
