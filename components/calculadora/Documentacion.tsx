import { BookingCTA } from "@/components/shared/BookingCTA";
import { Eyebrow } from "@/components/shared/Eyebrow";
import { Icon } from "@/components/shared/Icon";
import { CAL_VALORACION_LINK, CAL_VALORACION_URL } from "@/lib/config";
import type { Lang } from "@/lib/i18n";

const COPY = {
  es: {
    eyebrow: "Antes de la cita",
    h2: "Qué conviene que traigas",
    lead: "Si te falta algo, no pasa nada: en la valoración vemos cómo conseguirlo.",
    cta: "Reservar valoración",
    docs: [
      "Parte de asistencia o informe de urgencias del día del accidente",
      "Partes de baja y de alta médica",
      "Informes de las especialidades que te hayan visto",
      "Pruebas de imagen: radiografías, resonancias, TAC",
      "Informes y número de sesiones de rehabilitación",
      "Atestado de la Guardia Civil o parte amistoso, si lo tienes",
    ],
  },
  en: {
    eyebrow: "Before the appointment",
    h2: "What it helps to bring",
    lead: "If something is missing, don't worry: we'll work out how to get it during the assessment.",
    cta: "Book assessment",
    docs: [
      "A&E or first-attendance report from the day of the accident",
      "Sick notes and medical discharge papers",
      "Reports from any specialists who have seen you",
      "Imaging: X-rays, MRI scans, CT scans",
      "Physiotherapy reports and number of sessions",
      "Police report or the accident statement form, if you have one",
    ],
  },
} satisfies Record<Lang, unknown>;

export function Documentacion({ lang = "es" }: { lang?: Lang }) {
  const c = COPY[lang];

  return (
    <section className="bg-paper border-b border-line reveal">
      <div className="wrap py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-[300px_minmax(0,1fr)] gap-8 lg:gap-12 items-start">
          <div>
            <Eyebrow className="mb-3.5">{c.eyebrow}</Eyebrow>
            <h2
              className="font-serif text-ink mb-4"
              style={{
                fontSize: "clamp(24px, 3.6vw, 32px)",
                letterSpacing: "-0.02em",
                lineHeight: 1.15,
              }}
            >
              {c.h2}
            </h2>
            <p className="text-[14.5px] text-mute leading-[1.6]">{c.lead}</p>
          </div>

          <div>
            <ul className="m-0 p-0 list-none grid grid-cols-1 md:grid-cols-2 gap-x-10">
              {c.docs.map((d) => (
                <li
                  key={d}
                  className="flex gap-3 items-start py-3 border-b border-line-soft"
                >
                  <span className="text-accent shrink-0 pt-0.5">
                    <Icon name="check" size={15} />
                  </span>
                  <span className="text-[14.5px] text-body leading-[1.55]">
                    {d}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-9">
              <BookingCTA
                calLink={CAL_VALORACION_LINK}
                fallbackHref={CAL_VALORACION_URL}
                variant="primary"
                size="lg"
                icon={<Icon name="arrow" size={16} color="#fff" />}
              >
                {c.cta}
              </BookingCTA>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
