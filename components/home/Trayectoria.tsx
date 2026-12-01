import { Eyebrow } from "@/components/shared/Eyebrow";
import { Icon } from "@/components/shared/Icon";
import type { Lang } from "@/lib/i18n";

const COPY = {
  es: {
    eyebrow: "05 — Trayectoria",
    h2: "Formación y trayectoria profesional",
    grupos: [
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
    ],
  },
  en: {
    eyebrow: "05 — Background",
    h2: "Training and professional background",
    grupos: [
      {
        label: "Education",
        items: [
          "Degree in Medicine and Surgery, University of Valencia",
          "Consultant in Physical Medicine and Rehabilitation — residency at Hospital Gregorio Marañón, Madrid",
        ],
      },
      {
        label: "Current practice",
        items: [
          "Consultant at Hospital de la Ribera — Musculoskeletal Rehabilitation Unit and Pain Unit",
        ],
      },
      {
        label: "Bodily injury assessment",
        items: [
          "Certified in Bodily Injury Assessment by the Official College of Physicians of Valencia",
          "Master's in Bodily Injury Assessment and Judicial Expert Witness practice",
        ],
      },
      {
        label: "Further training",
        items: [
          "Master's in Musculoskeletal Pain",
          "Master's in Musculoskeletal Ultrasound and Interventional Procedures",
          "Master's in Manual Musculoskeletal Medicine",
        ],
      },
      {
        label: "Learned societies",
        items: [
          "Member of the Spanish Society of Rehabilitation and Physical Medicine (SERMEF) and of its pain group",
          "Spanish Pain Society (SED)",
          "Society of Interventional Rehabilitation (SERI)",
        ],
      },
      {
        label: "Teaching and publications",
        items: [
          "Extensive continuing education in bodily injury assessment, expert witness practice, pain, ultrasound and rehabilitation",
          "Author of numerous articles in peer-reviewed journals",
        ],
      },
    ],
  },
} satisfies Record<Lang, unknown>;

export function Trayectoria({ lang = "es" }: { lang?: Lang }) {
  const c = COPY[lang];

  return (
    <section
      id="trayectoria"
      className="bg-paper-alt border-b border-line reveal"
    >
      <div className="wrap py-16 md:py-24">
        <div className="mb-10 md:mb-14 max-w-[760px]">
          <Eyebrow className="mb-3.5">{c.eyebrow}</Eyebrow>
          <h2
            className="font-serif text-ink"
            style={{
              fontSize: "clamp(26px, 4.2vw, 40px)",
              letterSpacing: "-0.02em",
              lineHeight: 1.1,
            }}
          >
            {c.h2}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-line">
          {c.grupos.map((g) => (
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
