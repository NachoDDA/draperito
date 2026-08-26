import { Eyebrow } from "@/components/shared/Eyebrow";
import { Icon } from "@/components/shared/Icon";

const CV_GROUPS = [
  {
    label: "Formación",
    items: [
      "Graduada en Medicina y Cirugía por la Universidad de Valencia",
      "Especialista en Medicina Física y Rehabilitación — residencia en el Hospital Gregorio Marañón (Madrid)",
    ],
  },
  {
    label: "Ejercicio actual",
    items: [
      "Médico adjunto en el Hospital de la Ribera — Unidad de Musculoesquelético de Rehabilitación y Unidad de Dolor",
    ],
  },
  {
    label: "Valoración del daño corporal",
    items: [
      "Capacitación en Valoración del Daño Corporal por el Colegio Oficial de Médicos de Valencia",
      "Máster en Valoración del Daño Corporal y Perito Judicial",
    ],
  },
  {
    label: "Formación complementaria",
    items: [
      "Máster en Dolor Musculoesquelético",
      "Máster en Ecografía Musculoesquelética e Intervencionismo",
      "Máster en Medicina Manual Musculoesquelética",
    ],
  },
  {
    label: "Sociedades científicas",
    items: [
      "Miembro de la Sociedad Española de Rehabilitación y Medicina Física (SERMEF), y de su grupo de dolor",
      "Sociedad Española del Dolor (SED)",
      "Sociedad de Rehabilitación Intervencionista (SERI)",
    ],
  },
  {
    label: "Docencia y divulgación",
    items: [
      "Asistencia a numerosos cursos de formación en valoración del daño corporal, peritajes, dolor, ecografía y rehabilitación",
      "Autora de numerosos artículos en revistas de impacto",
    ],
  },
];

export function Trayectoria() {
  return (
    <section id="trayectoria" className="bg-paper-alt border-b border-line reveal">
      <div className="wrap py-16 md:py-24">
        <div className="mb-10 md:mb-14 max-w-[760px]">
          <Eyebrow className="mb-3.5">05 — Trayectoria</Eyebrow>
          <h2
            className="font-serif text-ink"
            style={{
              fontSize: "clamp(26px, 4.2vw, 40px)",
              letterSpacing: "-0.02em",
              lineHeight: 1.1,
            }}
          >
            Formación y trayectoria profesional
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-line">
          {CV_GROUPS.map((g) => (
            <div
              key={g.label}
              className="border-r border-b border-line p-7 md:p-9 bg-paper flex flex-col gap-4"
            >
              <div className="font-mono text-[11px] tracking-[0.12em] uppercase text-accent">
                {g.label}
              </div>
              <ul className="m-0 p-0 list-none flex flex-col gap-2.5">
                {g.items.map((it, j) => (
                  <li
                    key={j}
                    className="flex gap-2.5 text-[14.5px] text-body leading-[1.55] items-start"
                  >
                    <span className="text-accent pt-1 shrink-0">
                      <Icon name="check" size={14} />
                    </span>
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
