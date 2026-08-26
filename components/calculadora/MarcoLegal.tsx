import { Eyebrow } from "@/components/shared/Eyebrow";
import { Icon } from "@/components/shared/Icon";

const NORMAS = [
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
];

export function MarcoLegal() {
  return (
    <section className="bg-paper-alt border-b border-line reveal">
      <div className="wrap py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-[300px_minmax(0,1fr)] gap-8 lg:gap-12 items-start">
          <div>
            <Eyebrow className="mb-3.5">Marco legal</Eyebrow>
            <h2
              className="font-serif text-ink"
              style={{
                fontSize: "clamp(24px, 3.6vw, 32px)",
                letterSpacing: "-0.02em",
                lineHeight: 1.15,
              }}
            >
              Qué norma se aplica a tu caso
            </h2>
          </div>

          <div className="flex flex-col gap-4">
            {NORMAS.map((n) => (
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
                  {n.nota && (
                    <span className="font-mono text-[10.5px] tracking-[0.08em] uppercase text-accent">
                      {n.nota}
                    </span>
                  )}
                </div>
                <p className="text-[14.5px] text-mute leading-[1.65]">{n.d}</p>
                {n.puntos && (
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
