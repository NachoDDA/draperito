import { Button } from "@/components/shared/Button";
import { BookingCTA } from "@/components/shared/BookingCTA";
import { Icon } from "@/components/shared/Icon";
import {
  CAL_VALORACION_LINK,
  CAL_VALORACION_URL,
  whatsappUrl,
} from "@/lib/config";

export function FinalCTA() {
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
          ¿Tienes un caso y no sabes
          <br className="hidden sm:block" /> por dónde empezar?
        </h2>
        <p
          className="text-base md:text-[17px] mt-6 max-w-[620px] mx-auto leading-[1.6]"
          style={{ color: "#B8C0CE" }}
        >
          La forma más rápida de saber si tu caso es viable es reservar una
          valoración. 30–45 minutos en videollamada, 50 €, y sales con una
          respuesta clara.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-3 mt-9">
          <BookingCTA
            calLink={CAL_VALORACION_LINK}
            fallbackHref={CAL_VALORACION_URL}
            variant="accent"
            size="lg"
            icon={<Icon name="arrow" size={16} color="#fff" />}
          >
            Reservar valoración · 50 €
          </BookingCTA>
          <Button
            variant="whatsapp"
            size="lg"
            href={whatsappUrl()}
            icon={<Icon name="whatsapp" size={18} color="#fff" />}
          >
            Antes, una duda rápida
          </Button>
        </div>
        <p
          className="text-[13px] mt-7 max-w-[560px] mx-auto leading-[1.55] italic"
          style={{ color: "#9FA9BA" }}
        >
          El WhatsApp es para resolver dudas generales sobre el proceso. La
          valoración del caso solo se hace en consulta.
        </p>
      </div>
    </section>
  );
}
