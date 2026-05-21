import { BookingCTA } from "@/components/shared/BookingCTA";
import { Eyebrow } from "@/components/shared/Eyebrow";
import { Icon } from "@/components/shared/Icon";
import { CAL_VALORACION_LINK, CAL_VALORACION_URL } from "@/lib/config";

const STEPS = [
  {
    n: "01",
    t: "Dudas rápidas",
    via: "WhatsApp",
    desc: "Resolvemos preguntas generales sobre el proceso. Aquí no se valora el caso.",
    price: "Gratis",
    highlight: false,
  },
  {
    n: "02",
    t: "Valoro tu caso",
    via: "Reunión telemática",
    desc: "Reviso la documentación y te digo si deberíamos seguir adelante.",
    price: "50 €",
    highlight: true,
  },
  {
    n: "03",
    t: "Informe pericial",
    via: "Análisis completo",
    desc: "Si seguimos, redacto el informe pericial firmado, listo para tu abogado o procedimiento.",
    price: "Desde 450 €*",
    highlight: false,
  },
  {
    n: "04",
    t: "Defensa en sala",
    via: "Ratificación judicial",
    desc: "Si el caso va a juicio, ratifico el informe ante el tribunal y respondo al contrainterrogatorio.",
    price: "300 €",
    highlight: false,
  },
];

export function HowIWork() {
  return (
    <section
      id="servicios"
      className="bg-paper-alt border-b border-line reveal"
    >
      <div className="wrap py-16 md:py-24" id="reservar">
        <Eyebrow className="mb-3.5">02 — Cómo trabajo tu caso</Eyebrow>
        <h2
          className="font-serif text-ink max-w-[720px] mb-2"
          style={{
            fontSize: "clamp(26px, 4.2vw, 40px)",
            letterSpacing: "-0.02em",
          }}
        >
          Cuatro niveles, sin sorpresas económicas.
        </h2>
        <p className="text-base text-mute max-w-[680px] mb-12 md:mb-14">
          Cada paso tiene un coste claro antes de empezar. Solo se avanza al
          siguiente cuando tiene sentido para ti.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {STEPS.map((s) => (
            <div
              key={s.n}
              className={`p-6 md:p-7 flex flex-col gap-3.5 min-h-[280px] border ${
                s.highlight
                  ? "bg-ink text-[#E8E4DB] border-ink"
                  : "bg-paper text-body border-line"
              }`}
            >
              <div
                className={`font-mono text-[11px] tracking-[0.08em] ${
                  s.highlight ? "" : "text-accent"
                }`}
                style={s.highlight ? { color: "#E5C9BD" } : undefined}
              >
                NIVEL {s.n}
              </div>
              <div
                className={`font-serif text-[22px] leading-[1.15] ${
                  s.highlight ? "text-white" : "text-ink"
                }`}
                style={{ letterSpacing: "-0.015em" }}
              >
                {s.t}
              </div>
              <div
                className={`text-[12.5px] italic -mt-2 ${
                  s.highlight ? "" : "text-mute"
                }`}
                style={s.highlight ? { color: "#9FA9BA" } : undefined}
              >
                {s.via}
              </div>
              <p
                className={`text-[13.5px] leading-[1.55] flex-1 ${
                  s.highlight ? "" : "text-mute"
                }`}
                style={s.highlight ? { color: "#B8C0CE" } : undefined}
              >
                {s.desc}
              </p>
              <div
                className={`pt-3.5 flex justify-between items-baseline ${
                  s.highlight ? "" : "border-t border-line"
                }`}
                style={
                  s.highlight
                    ? { borderTop: "1px solid rgba(255,255,255,0.15)" }
                    : undefined
                }
              >
                <span
                  className={`font-mono text-[10.5px] tracking-[0.08em] ${
                    s.highlight ? "" : "text-mute"
                  }`}
                  style={s.highlight ? { color: "#9FA9BA" } : undefined}
                >
                  COSTE
                </span>
                <span
                  className={`font-serif text-[22px] ${
                    s.highlight ? "text-white" : "text-ink"
                  }`}
                  style={{ letterSpacing: "-0.01em" }}
                >
                  {s.price}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div
          className="mt-7 px-5 md:px-6 py-4 md:py-[18px] bg-paper border border-dashed flex items-center gap-3.5"
          style={{ borderColor: "var(--accent)" }}
        >
          <Icon name="star" size={18} color="var(--accent)" />
          <p className="text-sm text-body">
            <strong className="text-ink font-semibold">
              * Los 50 € de la valoración se descuentan del informe pericial.
            </strong>{" "}
            Si decides seguir adelante tras el nivel 2, el coste efectivo del
            informe arranca en{" "}
            <strong className="text-ink font-semibold">450 €</strong>.
          </p>
        </div>

        <div className="text-center mt-10">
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
    </section>
  );
}
