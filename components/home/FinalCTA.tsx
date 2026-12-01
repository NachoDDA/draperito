import { Button } from "@/components/shared/Button";
import { BookingCTA } from "@/components/shared/BookingCTA";
import { Icon } from "@/components/shared/Icon";
import {
  CAL_VALORACION_LINK,
  CAL_VALORACION_URL,
  whatsappUrl,
} from "@/lib/config";
import type { Lang } from "@/lib/i18n";

const COPY = {
  es: {
    h2a: "¿Tienes una lesión y no sabes",
    h2b: "por dónde empezar?",
    lead: "La forma más rápida de saber si tu caso es viable es reservar una valoración. 20 minutos en videollamada, 50 €, y sales con una respuesta clara.",
    cta: "Reservar valoración · 50 €",
    whatsapp: "Antes, una duda rápida",
    nota: "El WhatsApp es para resolver dudas generales sobre el proceso. La valoración del caso solo se hace en consulta.",
  },
  en: {
    h2a: "Injured and not sure",
    h2b: "where to start?",
    lead: "The quickest way to find out whether your case holds up is to book an assessment. 20 minutes by video call, €50, and you leave with a straight answer.",
    cta: "Book assessment · €50",
    whatsapp: "First, a quick question",
    nota: "WhatsApp is for general questions about the process. Your case is only assessed in consultation.",
  },
} satisfies Record<Lang, unknown>;

export function FinalCTA({ lang = "es" }: { lang?: Lang }) {
  const c = COPY[lang];

  return (
    <section className="bg-ink text-[#E8E4DB] reveal">
      <div className="wrap max-w-[960px] py-16 md:py-24 text-center">
        <h2
          className="font-serif text-white"
          style={{
            fontSize: "clamp(28px, 4.8vw, 44px)",
            lineHeight: 1.1,
            letterSpacing: "-0.02em",
          }}
        >
          {c.h2a}
          <br className="hidden sm:block" /> {c.h2b}
        </h2>
        <p
          className="text-base md:text-[17px] mt-6 max-w-[620px] mx-auto leading-[1.6]"
          style={{ color: "#B8C0CE" }}
        >
          {c.lead}
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-3 mt-9">
          <BookingCTA
            calLink={CAL_VALORACION_LINK}
            fallbackHref={CAL_VALORACION_URL}
            variant="accent"
            size="lg"
            icon={<Icon name="arrow" size={16} color="#fff" />}
          >
            {c.cta}
          </BookingCTA>
          <Button
            variant="whatsapp"
            size="lg"
            href={whatsappUrl()}
            icon={<Icon name="whatsapp" size={18} color="#fff" />}
          >
            {c.whatsapp}
          </Button>
        </div>
        <p
          className="text-[13px] mt-7 max-w-[560px] mx-auto leading-[1.55] italic"
          style={{ color: "#9FA9BA" }}
        >
          {c.nota}
        </p>
      </div>
    </section>
  );
}
