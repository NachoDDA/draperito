import { Eyebrow } from "@/components/shared/Eyebrow";
import { Portrait } from "@/components/shared/Portrait";
import { PORTRAIT_IMAGE_SOBRE } from "@/lib/config";
import type { Lang } from "@/lib/i18n";

const COPY = {
  es: {
    eyebrow: "04 — Sobre Clara",
    alt: "Dra. Clara Vidal Millet",
    h2: "Médico especialista en Medicina Física y Rehabilitación, formada en valoración pericial del daño corporal",
    parrafos: [
      "En mi práctica clínica he realizado guardias de traumatología, donde he valorado al paciente en la fase aguda tras la lesión. Actualmente, realizo su seguimiento en consulta de rehabilitación, supervisando la evolución clínica, indicando tratamientos individualizados y controlando el proceso de fisioterapia.",
      "Además, lo compagino trabajando en la unidad del dolor, lo que me permite valorar y tratar tanto el dolor agudo como el dolor crónico, incluyendo aquellos casos en los que persisten secuelas tras el tratamiento inicial.",
      "Esta visión integral del proceso, desde el momento de la lesión hasta la estabilización de las secuelas, me permite realizar valoraciones del daño corporal rigurosas, objetivas y fundamentadas en la práctica clínica real.",
    ],
  },
  en: {
    eyebrow: "04 — About Clara",
    alt: "Dr Clara Vidal Millet",
    h2: "Consultant in Physical Medicine and Rehabilitation, trained in medico-legal assessment of bodily injury",
    parrafos: [
      "My clinical work has included trauma on-call shifts, assessing patients in the acute phase right after the injury. I now follow those same patients in rehabilitation clinic, tracking how they progress, prescribing individualised treatment and overseeing their physiotherapy.",
      "Alongside that I work in the pain unit, which lets me assess and treat both acute and chronic pain, including cases where symptoms persist long after the initial treatment has ended.",
      "That complete view of the process, from the moment of injury through to the point where the sequelae stabilise, is what lets me produce injury assessments that are rigorous, objective and grounded in real clinical practice.",
    ],
  },
} satisfies Record<Lang, unknown>;

export function AboutClara({ lang = "es" }: { lang?: Lang }) {
  const c = COPY[lang];

  return (
    <section id="sobre" className="border-b border-line reveal">
      <div className="wrap py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-[72px] items-center">
          <Portrait height={420} src={PORTRAIT_IMAGE_SOBRE} alt={c.alt} />
          <div>
            <Eyebrow className="mb-3.5">{c.eyebrow}</Eyebrow>
            <h2
              className="font-serif text-ink mb-6"
              style={{
                fontSize: "clamp(24px, 3.6vw, 36px)",
                letterSpacing: "-0.02em",
                lineHeight: 1.15,
              }}
            >
              {c.h2}
            </h2>
            {c.parrafos.map((p, i) => (
              <p
                key={i}
                className={`text-base text-mute leading-[1.65] ${
                  i < c.parrafos.length - 1 ? "mb-4" : ""
                }`}
              >
                {p}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
