import { BookingCTA } from "@/components/shared/BookingCTA";
import { Eyebrow } from "@/components/shared/Eyebrow";
import { Icon } from "@/components/shared/Icon";
import {
  CAL_ABOGADOS_LINK,
  CAL_ABOGADOS_URL,
  EMAIL_CONTACT,
} from "@/lib/config";
import type { Lang } from "@/lib/i18n";

const COPY = {
  es: {
    eyebrow: "03 — Empezar a colaborar",
    h2a: "Reunión profesional inicial",
    h2b: "gratuita",
    lead: "30 minutos para conocernos, revisar el tipo de casos en los que puedo ayudar a tu despacho, y dejar claros los términos de colaboración. Sin compromiso.",
    puntos: [
      "Verificación previa de colegiado ICAV",
      "Acuerdo NDA disponible si lo necesitas",
      "Sin compromiso de encargo posterior",
    ],
    reservar: "Reservar",
    tarjeta: "Reunión profesional",
    cta: "Elegir hora",
  },
  en: {
    eyebrow: "03 — Starting to work together",
    h2a: "Initial professional meeting",
    h2b: "free of charge",
    lead: "30 minutes to get to know each other, go over the kind of cases I can help your firm with, and set out the terms of working together. No obligation.",
    puntos: [
      "Prior verification of bar registration",
      "NDA available if you need one",
      "No obligation to instruct afterwards",
    ],
    reservar: "Book",
    tarjeta: "Professional meeting",
    cta: "Pick a time",
  },
} satisfies Record<Lang, unknown>;

export function StartCollab({ lang = "es" }: { lang?: Lang }) {
  const c = COPY[lang];

  return (
    <section id="reunion" className="border-b border-line reveal">
      <div className="wrap py-16 md:py-[88px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <Eyebrow className="mb-3.5">{c.eyebrow}</Eyebrow>
            <h2
              className="font-serif text-ink mb-5"
              style={{
                fontSize: "clamp(24px, 3.6vw, 36px)",
                letterSpacing: "-0.02em",
                lineHeight: 1.15,
              }}
            >
              {c.h2a}
              <br />
              <em className="italic" style={{ color: "var(--accent-ink)" }}>
                {c.h2b}
              </em>
            </h2>
            <p className="text-base text-mute leading-[1.6] mb-7">{c.lead}</p>
            <div className="flex flex-col gap-2.5 text-sm text-body">
              {c.puntos.map((p) => (
                <div key={p} className="flex gap-3 items-center">
                  <Icon name="check" size={15} color="var(--accent)" />
                  {p}
                </div>
              ))}
            </div>
          </div>
          <div className="bg-ink text-[#E8E4DB] p-7 md:p-9">
            <Eyebrow onDark className="mb-3.5">
              {c.reservar}
            </Eyebrow>
            <div
              className="font-serif text-2xl md:text-[26px] text-white mb-5"
              style={{ letterSpacing: "-0.015em" }}
            >
              {c.tarjeta}
            </div>
            <BookingCTA
              calLink={CAL_ABOGADOS_LINK}
              fallbackHref={CAL_ABOGADOS_URL}
              variant="accent"
              size="lg"
              full
              icon={<Icon name="arrow" size={16} color="#fff" />}
            >
              {c.cta}
            </BookingCTA>
            <div
              className="mt-6 pt-5 flex flex-col gap-3 text-[13.5px]"
              style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}
            >
              <a
                href={`mailto:${EMAIL_CONTACT}`}
                className="flex gap-3 items-center hover:text-white transition-colors"
                style={{ color: "#E8E4DB" }}
              >
                <Icon name="mail" size={15} color="#E5C9BD" />
                <span>{EMAIL_CONTACT}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
