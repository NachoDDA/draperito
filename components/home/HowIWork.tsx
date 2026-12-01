import { BookingCTA } from "@/components/shared/BookingCTA";
import { Eyebrow } from "@/components/shared/Eyebrow";
import { Icon } from "@/components/shared/Icon";
import { CAL_VALORACION_LINK, CAL_VALORACION_URL } from "@/lib/config";
import type { Lang } from "@/lib/i18n";

const COPY = {
  es: {
    eyebrow: "03 — Cómo trabajo tu caso",
    h2: "Cuatro niveles, sin sorpresas económicas",
    lead: "Cada paso tiene un coste claro antes de empezar. Solo se avanza al siguiente cuando tiene sentido para ti.",
    nivel: "NIVEL",
    coste: "COSTE",
    nota: "* Los 50 € de la valoración se descontarían del precio del informe pericial si decidimos seguir adelante.",
    cta: "Reservar valoración",
    steps: [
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
        desc: "Consulta de valoración de 20 minutos con la Dra. Clara Vidal Millet. Esta valoración tiene un coste de 50 € (se descuentan del informe si finalmente se realiza).",
        price: "50 €",
        highlight: true,
      },
      {
        n: "03",
        t: "Informe pericial",
        via: "Análisis completo",
        desc: "Si seguimos, redacto el informe pericial firmado, listo para tu abogado o procedimiento.",
        price: "Desde 500 €*",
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
    ],
  },
  en: {
    eyebrow: "03 — How I handle your case",
    h2: "Four levels, no financial surprises",
    lead: "Every step has a clear price before it starts. You only move to the next one when it makes sense for you.",
    nivel: "LEVEL",
    coste: "COST",
    nota: "* The €50 assessment fee is deducted from the price of the expert report if we go ahead.",
    cta: "Book assessment",
    steps: [
      {
        n: "01",
        t: "Quick questions",
        via: "WhatsApp",
        desc: "General questions about the process. Your case is not assessed here.",
        price: "Free",
        highlight: false,
      },
      {
        n: "02",
        t: "I assess your case",
        via: "Video consultation",
        desc: "A 20-minute assessment with Dr Clara Vidal Millet. It costs €50, deducted from the report if you go on to commission one.",
        price: "€50",
        highlight: true,
      },
      {
        n: "03",
        t: "Expert report",
        via: "Full analysis",
        desc: "If we continue, I write and sign the medico-legal report, ready for your solicitor or for proceedings.",
        price: "From €500*",
        highlight: false,
      },
      {
        n: "04",
        t: "Defence in court",
        via: "Expert testimony",
        desc: "If the case goes to trial, I ratify the report before the court and answer cross-examination.",
        price: "€300",
        highlight: false,
      },
    ],
  },
} satisfies Record<Lang, unknown>;

export function HowIWork({ lang = "es" }: { lang?: Lang }) {
  const c = COPY[lang];

  return (
    <section id="servicios" className="bg-paper-alt border-b border-line reveal">
      <div className="wrap py-16 md:py-24" id="reservar">
        <Eyebrow className="mb-3.5">{c.eyebrow}</Eyebrow>
        <h2
          className="font-serif text-ink max-w-[720px] mb-2"
          style={{
            fontSize: "clamp(26px, 4.2vw, 40px)",
            letterSpacing: "-0.02em",
          }}
        >
          {c.h2}
        </h2>
        <p className="text-base text-mute max-w-[680px] mb-12 md:mb-14">
          {c.lead}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {c.steps.map((s) => (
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
                {c.nivel} {s.n}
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
                  {c.coste}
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
            <strong className="text-ink font-semibold">{c.nota}</strong>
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
            {c.cta}
          </BookingCTA>
        </div>
      </div>
    </section>
  );
}
