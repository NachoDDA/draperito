import { Eyebrow } from "@/components/shared/Eyebrow";

const FEES = [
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
];

export function Fees() {
  return (
    <section className="bg-paper-alt border-b border-line reveal">
      <div className="wrap py-16 md:py-[88px]">
        <Eyebrow className="mb-3.5">02 — Honorarios orientativos</Eyebrow>
        <h2
          className="font-serif text-ink mb-8 max-w-[720px]"
          style={{
            fontSize: "clamp(24px, 4vw, 38px)",
            letterSpacing: "-0.02em",
          }}
        >
          Tarifas profesionales
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {FEES.map((c) => (
            <div
              key={c.t}
              className="bg-paper border border-line p-7 flex flex-col gap-3"
            >
              <div
                className="font-serif text-[22px] text-ink"
                style={{ letterSpacing: "-0.015em" }}
              >
                {c.t}
              </div>
              <div
                className="font-serif text-[32px]"
                style={{ color: "var(--accent-ink)", letterSpacing: "-0.02em" }}
              >
                {c.p}
              </div>
              <p className="text-[13.5px] text-mute leading-[1.55]">{c.d}</p>
            </div>
          ))}
        </div>
        <div className="font-mono text-[11px] text-mute mt-5 tracking-[0.06em]">
          * PRESUPUESTO INDIVIDUALIZADO POR ESCRITO ANTES DE FORMALIZAR EL
          ENCARGO · IVA NO INCLUIDO
        </div>
      </div>
    </section>
  );
}
