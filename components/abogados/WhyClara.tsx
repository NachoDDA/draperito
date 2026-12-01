import { Eyebrow } from "@/components/shared/Eyebrow";
import type { Lang } from "@/lib/i18n";

const COPY = {
  es: {
    eyebrow: "01 — Por qué Dra. Vidal",
    h2a: "Especialista en Rehabilitación y Medicina Física:",
    h2b: "visión completa del proceso lesional",
    parrafos: [
      ["En mi práctica clínica he realizado ", "guardias de traumatología", ", donde he valorado al paciente en la fase aguda tras la lesión. Actualmente, realizo su seguimiento en consulta de rehabilitación, supervisando la evolución clínica, indicando tratamientos individualizados y controlando el proceso de fisioterapia."],
      ["Además, lo compagino trabajando en la ", "unidad del dolor", ", lo que me permite valorar y tratar tanto el dolor agudo como el dolor crónico, incluyendo aquellos casos en los que persisten secuelas tras el tratamiento inicial."],
      ["Esta visión integral del proceso, desde el momento de la lesión hasta la estabilización de las secuelas, me permite realizar valoraciones del daño corporal rigurosas, objetivas y fundamentadas en la práctica clínica real.", "", ""],
    ],
    tarjeta: "Visión integral del proceso",
    fases: [
      { t: "Fase aguda", d: "Guardias en traumatología. Valoración del paciente inmediatamente tras la lesión." },
      { t: "Evolución clínica", d: "Seguimiento en consulta de rehabilitación. Tratamiento individualizado y supervisión de fisioterapia." },
      { t: "Dolor y secuelas", d: "Trabajo en unidad del dolor. Valoración del dolor agudo y crónico, incluyendo secuelas persistentes." },
      { t: "Estabilización", d: "Valoración objetiva del daño corporal una vez estabilizadas las secuelas." },
    ],
  },
  en: {
    eyebrow: "01 — Why Dr Vidal",
    h2a: "Consultant in Rehabilitation and Physical Medicine:",
    h2b: "a complete view of the injury process",
    parrafos: [
      ["My clinical work has included ", "trauma on-call shifts", ", assessing patients in the acute phase right after the injury. I now follow those patients in rehabilitation clinic, tracking their progress, prescribing individualised treatment and overseeing their physiotherapy."],
      ["Alongside that I work in the ", "pain unit", ", which lets me assess and treat both acute and chronic pain, including cases where symptoms persist long after the initial treatment has ended."],
      ["That complete view of the process, from the moment of injury through to the point where the sequelae stabilise, is what lets me produce injury assessments that are rigorous, objective and grounded in real clinical practice.", "", ""],
    ],
    tarjeta: "A complete view of the process",
    fases: [
      { t: "Acute phase", d: "Trauma on-call shifts. Assessing the patient immediately after the injury." },
      { t: "Clinical course", d: "Follow-up in rehabilitation clinic. Individualised treatment and physiotherapy oversight." },
      { t: "Pain and sequelae", d: "Work in the pain unit. Assessment of acute and chronic pain, including persistent sequelae." },
      { t: "Stabilisation", d: "Objective assessment of bodily injury once the sequelae have stabilised." },
    ],
  },
} satisfies Record<Lang, unknown>;

export function WhyClara({ lang = "es" }: { lang?: Lang }) {
  const c = COPY[lang];

  return (
    <section className="border-b border-line reveal">
      <div className="wrap py-16 md:py-[88px]">
        <Eyebrow className="mb-3.5">{c.eyebrow}</Eyebrow>
        <h2
          className="font-serif text-ink max-w-[880px] mb-9 leading-[1.08]"
          style={{
            fontSize: "clamp(26px, 4.2vw, 40px)",
            letterSpacing: "-0.02em",
          }}
        >
          {c.h2a}
          <br />
          <em className="italic" style={{ color: "var(--accent-ink)" }}>
            {c.h2b}
          </em>
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-16 items-start">
          <div className="flex flex-col gap-[18px]">
            {c.parrafos.map((p, i) => (
              <p key={i} className="text-base text-body leading-[1.65]">
                {p[0]}
                {p[1] && (
                  <strong className="text-ink font-semibold">{p[1]}</strong>
                )}
                {p[2]}
              </p>
            ))}
          </div>
          <div className="bg-paper-alt border border-line p-7 md:p-8 flex flex-col gap-5">
            <Eyebrow className="mb-0">{c.tarjeta}</Eyebrow>
            {c.fases.map((x, i) => (
              <div
                key={x.t}
                className={
                  i === c.fases.length - 1 ? "" : "pb-[18px] border-b border-line"
                }
              >
                <div
                  className="font-serif text-[18px] text-ink mb-1.5"
                  style={{ letterSpacing: "-0.015em" }}
                >
                  {x.t}
                </div>
                <div className="text-[13.5px] text-mute leading-[1.55]">
                  {x.d}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
