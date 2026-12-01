import { Eyebrow } from "@/components/shared/Eyebrow";
import { Icon } from "@/components/shared/Icon";
import type { Lang } from "@/lib/i18n";

const COPY = {
  es: {
    eyebrow: "Marco legal",
    h2: "Qué norma se aplica a tu caso",
    normas: [
      {
        t: "Ley 35/2015, de 22 de septiembre",
        d: "Dio su redacción actual al sistema de valoración. Es la que fija los puntos de secuela, las tarifas por cada día de curación y las tablas de lucro cesante. Sigue siendo la base de todo el cálculo.",
      },
      {
        t: "Ley 5/2025, de 24 de julio",
        nota: "En vigor desde el 26·07·2025",
        d: "Transpone la Directiva (UE) 2021/2118 y modifica varias tablas del anexo. Lo que más cambia para un lesionado:",
        puntos: [
          "El cómputo de ingresos para calcular el lucro cesante no puede ser inferior al salario mínimo interprofesional (arts. 83 y 128).",
          "Mejora la posición de los herederos cuando el lesionado fallece antes de que se fije la indemnización (art. 45).",
          "Permite acudir a los Institutos de Medicina Legal cuando hay discrepancia sobre la existencia de las lesiones.",
          "Desde el 2 de enero de 2026, patinetes y otros vehículos ligeros pasan a tener seguro obligatorio.",
        ],
      },
      {
        t: "Actualización anual de cuantías",
        d: "La Dirección General de Seguros y Fondos de Pensiones publica cada año las tablas actualizadas por resolución. Para 2026 el incremento es del 2,9 % sobre las cuantías de 2025. La calculadora aplica la tabla del año que selecciones.",
      },
    ],
  },
  en: {
    eyebrow: "Legal framework",
    h2: "Which law applies to your case",
    normas: [
      {
        t: "Ley 35/2015, of 22 September",
        d: "This gave the valuation system its current wording. It sets the sequela points, the rate for each day of recovery and the loss-of-earnings tables. It remains the basis of the whole calculation.",
      },
      {
        t: "Ley 5/2025, of 24 July",
        nota: "In force since 26·07·2025",
        d: "Transposes Directive (EU) 2021/2118 and amends several tables in the annex. What changes most for an injured person:",
        puntos: [
          "The income used to calculate loss of earnings can never fall below the Spanish minimum wage (arts. 83 and 128).",
          "It improves the position of heirs when the injured person dies before compensation is settled (art. 45).",
          "It allows recourse to the Institutes of Legal Medicine where there is disagreement about whether the injuries exist.",
          "From 2 January 2026, e-scooters and other light vehicles require compulsory insurance.",
        ],
      },
      {
        t: "Annual update of amounts",
        d: "The Directorate-General for Insurance and Pension Funds publishes the updated tables by resolution each year. For 2026 the increase is 2.9% over the 2025 amounts. The calculator applies the table for whichever year you select.",
      },
    ],
  },
} satisfies Record<Lang, unknown>;

export function MarcoLegal({ lang = "es" }: { lang?: Lang }) {
  const c = COPY[lang];

  return (
    <section className="bg-paper-alt border-b border-line reveal">
      <div className="wrap py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-[300px_minmax(0,1fr)] gap-8 lg:gap-12 items-start">
          <div>
            <Eyebrow className="mb-3.5">{c.eyebrow}</Eyebrow>
            <h2
              className="font-serif text-ink"
              style={{
                fontSize: "clamp(24px, 3.6vw, 32px)",
                letterSpacing: "-0.02em",
                lineHeight: 1.15,
              }}
            >
              {c.h2}
            </h2>
          </div>

          <div className="flex flex-col gap-4">
            {c.normas.map((n) => (
              <article
                key={n.t}
                className="bg-paper border border-line p-6 md:p-7 flex flex-col gap-3"
              >
                <div className="flex items-baseline gap-3 flex-wrap">
                  <h3
                    className="font-serif text-[19px] md:text-[21px] text-ink leading-[1.2]"
                    style={{ letterSpacing: "-0.015em" }}
                  >
                    {n.t}
                  </h3>
                  {"nota" in n && n.nota && (
                    <span className="font-mono text-[10.5px] tracking-[0.08em] uppercase text-accent">
                      {n.nota}
                    </span>
                  )}
                </div>
                <p className="text-[14.5px] text-mute leading-[1.65]">{n.d}</p>
                {"puntos" in n && n.puntos && (
                  <ul className="m-0 p-0 list-none flex flex-col gap-2">
                    {n.puntos.map((p) => (
                      <li key={p} className="flex gap-3 items-start">
                        <span className="text-accent shrink-0 pt-0.5">
                          <Icon name="check" size={14} />
                        </span>
                        <span className="text-[14px] text-body leading-[1.55]">
                          {p}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
