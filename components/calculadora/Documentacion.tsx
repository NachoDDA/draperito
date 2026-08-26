import { BookingCTA } from "@/components/shared/BookingCTA";
import { Eyebrow } from "@/components/shared/Eyebrow";
import { Icon } from "@/components/shared/Icon";
import { CAL_VALORACION_LINK, CAL_VALORACION_URL } from "@/lib/config";

const DOCS = [
  "Parte de asistencia o informe de urgencias del día del accidente",
  "Partes de baja y de alta médica",
  "Informes de las especialidades que te hayan visto",
  "Pruebas de imagen: radiografías, resonancias, TAC",
  "Informes y número de sesiones de rehabilitación",
  "Atestado de la Guardia Civil o parte amistoso, si lo tienes",
];

export function Documentacion() {
  return (
    <section className="bg-paper border-b border-line reveal">
      <div className="wrap py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-[300px_minmax(0,1fr)] gap-8 lg:gap-12 items-start">
          <div>
            <Eyebrow className="mb-3.5">Antes de la cita</Eyebrow>
            <h2
              className="font-serif text-ink mb-4"
              style={{
                fontSize: "clamp(24px, 3.6vw, 32px)",
                letterSpacing: "-0.02em",
                lineHeight: 1.15,
              }}
            >
              Qué conviene que traigas
            </h2>
            <p className="text-[14.5px] text-mute leading-[1.6]">
              Si te falta algo, no pasa nada: en la valoración vemos cómo
              conseguirlo.
            </p>
          </div>

          <div>
            <ul className="m-0 p-0 list-none grid grid-cols-1 md:grid-cols-2 gap-x-10">
              {DOCS.map((d) => (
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
                Reservar valoración
              </BookingCTA>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
