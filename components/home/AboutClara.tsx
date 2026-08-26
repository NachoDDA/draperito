import { Eyebrow } from "@/components/shared/Eyebrow";
import { Portrait } from "@/components/shared/Portrait";
import { PORTRAIT_IMAGE_SOBRE } from "@/lib/config";

export function AboutClara() {
  return (
    <section id="sobre" className="border-b border-line reveal">
      <div className="wrap py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-[72px] items-center">
          <Portrait
            height={420}
            src={PORTRAIT_IMAGE_SOBRE}
            alt="Dra. Clara Vidal Millet"
          />
          <div>
            <Eyebrow className="mb-3.5">04 — Sobre Clara</Eyebrow>
            <h2
              className="font-serif text-ink mb-6"
              style={{
                fontSize: "clamp(24px, 3.6vw, 36px)",
                letterSpacing: "-0.02em",
                lineHeight: 1.15,
              }}
            >
              Médico especialista en Medicina Física y Rehabilitación, formada
              en valoración pericial del daño corporal
            </h2>
            <p className="text-base text-mute leading-[1.65] mb-4">
              En mi práctica clínica he realizado guardias de traumatología,
              donde he valorado al paciente en la fase aguda tras la lesión.
              Actualmente, realizo su seguimiento en consulta de rehabilitación,
              supervisando la evolución clínica, indicando tratamientos
              individualizados y controlando el proceso de fisioterapia.
            </p>
            <p className="text-base text-mute leading-[1.65] mb-4">
              Además, lo compagino trabajando en la unidad del dolor, lo que me
              permite valorar y tratar tanto el dolor agudo como el dolor
              crónico, incluyendo aquellos casos en los que persisten secuelas
              tras el tratamiento inicial.
            </p>
            <p className="text-base text-mute leading-[1.65]">
              Esta visión integral del proceso, desde el momento de la lesión
              hasta la estabilización de las secuelas, me permite realizar
              valoraciones del daño corporal rigurosas, objetivas y
              fundamentadas en la práctica clínica real.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
