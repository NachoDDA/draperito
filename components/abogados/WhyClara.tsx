import { Eyebrow } from "@/components/shared/Eyebrow";

const PHASES = [
  {
    t: "Fase aguda",
    d: "4 años de guardias en traumatología. Valoración del paciente inmediatamente tras la lesión.",
  },
  {
    t: "Evolución clínica",
    d: "Seguimiento en consulta de rehabilitación. Tratamiento individualizado y supervisión de fisioterapia.",
  },
  {
    t: "Dolor y secuelas",
    d: "Trabajo en unidad del dolor. Valoración del dolor agudo y crónico, incluyendo secuelas persistentes.",
  },
  {
    t: "Estabilización",
    d: "Valoración objetiva del daño corporal una vez estabilizadas las secuelas.",
  },
];

export function WhyClara() {
  return (
    <section className="border-b border-line reveal">
      <div className="wrap py-16 md:py-[88px]">
        <Eyebrow className="mb-3.5">01 — Por qué Dra. Vidal</Eyebrow>
        <h2
          className="font-serif text-ink max-w-[880px] mb-9 leading-[1.08]"
          style={{
            fontSize: "clamp(26px, 4.2vw, 40px)",
            letterSpacing: "-0.02em",
          }}
        >
          Especialista en Rehabilitación y Medicina Física:
          <br />
          <em className="italic" style={{ color: "var(--accent-ink)" }}>
            visión completa del proceso lesional.
          </em>
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-16 items-start">
          <div className="flex flex-col gap-[18px]">
            <p className="text-base text-body leading-[1.65]">
              Como médico especialista en Rehabilitación y Medicina Física,
              dispongo de una formación y experiencia especialmente adecuadas
              para la valoración del daño corporal. Mi actividad asistencial me
              permite analizar de forma global todo el proceso lesional y sus
              posibles secuelas.
            </p>
            <p className="text-base text-body leading-[1.65]">
              En mi práctica clínica realicé{" "}
              <strong className="text-ink font-semibold">
                4 años de guardias en traumatología
              </strong>
              , donde valoré al paciente en la fase aguda tras la lesión.
              Posteriormente, realizo su seguimiento en consulta de
              rehabilitación, supervisando la evolución clínica, indicando
              tratamientos individualizados y controlando el proceso de
              fisioterapia.
            </p>
            <p className="text-base text-body leading-[1.65]">
              Además, mi trabajo en la{" "}
              <strong className="text-ink font-semibold">
                unidad del dolor
              </strong>{" "}
              me permite valorar y tratar tanto el dolor agudo como el dolor
              crónico, incluyendo aquellos casos en los que persisten secuelas
              tras el tratamiento inicial.
            </p>
            <p className="text-base text-body leading-[1.65]">
              Esta visión integral del proceso, desde el momento de la lesión
              hasta la estabilización de las secuelas, me permite realizar
              valoraciones del daño corporal rigurosas, objetivas y
              fundamentadas en la práctica clínica real.
            </p>
          </div>
          <div className="bg-paper-alt border border-line p-7 md:p-8 flex flex-col gap-5">
            <Eyebrow className="mb-0">Visión integral del proceso</Eyebrow>
            {PHASES.map((x, i) => (
              <div
                key={x.t}
                className={i === PHASES.length - 1 ? "" : "pb-[18px] border-b border-line"}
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
