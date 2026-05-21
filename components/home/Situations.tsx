import { BookingCTA } from "@/components/shared/BookingCTA";
import { Eyebrow } from "@/components/shared/Eyebrow";
import { Icon } from "@/components/shared/Icon";
import { CAL_VALORACION_LINK, CAL_VALORACION_URL } from "@/lib/config";

const SITUATIONS = [
  {
    ic: "car" as const,
    t: "Has tenido un accidente de tráfico",
    d: "Coche, moto, atropello o caída del transporte público. Tienes lesiones, partes médicos y, probablemente, una oferta de la aseguradora que no sabes si es justa.",
    bullets: [
      "Cuantifico tus lesiones y secuelas",
      "Reviso la oferta antes de firmar",
      "Documento técnico para tu reclamación",
    ],
    law: "Ley 35/2015 · Ley 5/2025 · baremo 2026",
  },
  {
    ic: "briefcase" as const,
    t: "¿Has tenido un accidente laboral?",
    d: "Secuelas que limitan tu actividad, o discrepancia con la mutua sobre el alta o el grado de incapacidad.",
    bullets: [
      "Valoración del daño y limitaciones reales",
      "Apoyo médico para incapacidad o reclamación",
    ],
    law: "RDL 8/2015 · baremo orientativo (TS)",
  },
  {
    ic: "shield" as const,
    t: "Tu aseguradora ofrece menos de lo que te corresponde",
    d: "Has recibido una propuesta que no cuadra con la gravedad real de tus lesiones, o llevas meses sin respuesta clara. Quieres saber qué pedir y por qué.",
    bullets: [
      "Análisis crítico de la oferta recibida",
      "Cifra independiente apoyada en baremo",
      "Argumentación técnica para negociar",
    ],
    law: "Vía extrajudicial y judicial",
  },
  {
    ic: "eye" as const,
    t: "Tienes ya un informe que no te convence",
    d: "Te han hecho una pericial que minimiza el daño o no recoge tu situación. Quieres una segunda lectura técnica.",
    bullets: [
      "Revisión clínica del informe adverso",
      "Identificación de errores u omisiones",
      "Contrainforme listo para procedimiento",
    ],
    law: "Informe pericial contradictorio",
  },
];

export function Situations() {
  return (
    <section
      id="areas"
      className="bg-paper-alt border-b border-line reveal"
    >
      <div className="wrap py-16 md:py-24">
        <div className="mb-10 md:mb-14 max-w-[760px]">
          <Eyebrow className="mb-3.5">
            01 — Si te encuentras en una de estas situaciones
          </Eyebrow>
          <h2
            className="font-serif text-ink"
            style={{
              fontSize: "clamp(26px, 4.2vw, 40px)",
              letterSpacing: "-0.02em",
              lineHeight: 1.1,
            }}
          >
            Cuatro situaciones frecuentes.
            <br />
            <em className="italic" style={{ color: "var(--accent-ink)" }}>
              Comprueba si estás en una de ellas.
            </em>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-line">
          {SITUATIONS.map((a, i) => (
            <a
              key={i}
              href="#reservar"
              className="border-r border-b border-line p-7 md:p-9 flex flex-col gap-4 bg-paper hover:bg-paper-alt transition-colors"
            >
              <div className="flex items-center gap-3.5">
                <div
                  className="w-11 h-11 flex items-center justify-center shrink-0"
                  style={{
                    background: "rgba(184,102,75,0.1)",
                    color: "var(--accent)",
                  }}
                >
                  <Icon name={a.ic} size={22} stroke={1.4} />
                </div>
                <div
                  className="font-serif text-[20px] md:text-[22px] text-ink leading-[1.2]"
                  style={{ letterSpacing: "-0.015em" }}
                >
                  {a.t}
                </div>
              </div>
              <p className="text-[14.5px] text-mute leading-[1.6]">{a.d}</p>
              <ul className="m-0 p-0 list-none flex flex-col gap-1.5">
                {a.bullets.map((b, j) => (
                  <li
                    key={j}
                    className="flex gap-2.5 text-[13.5px] text-body items-start"
                  >
                    <span className="text-accent pt-0.5 shrink-0">
                      <Icon name="check" size={14} />
                    </span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-4 border-t border-line-soft">
                <span className="font-mono text-[10px] text-mute tracking-[0.06em]">
                  {a.law.toUpperCase()}
                </span>
              </div>
            </a>
          ))}
        </div>
        <div className="text-center mt-9">
          <BookingCTA
            calLink={CAL_VALORACION_LINK}
            fallbackHref={CAL_VALORACION_URL}
            variant="primary"
            size="lg"
            icon={<Icon name="arrow" size={16} color="#fff" />}
          >
            Valorar mi caso
          </BookingCTA>
        </div>
      </div>
    </section>
  );
}
