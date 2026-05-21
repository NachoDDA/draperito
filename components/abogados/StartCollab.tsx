import { BookingCTA } from "@/components/shared/BookingCTA";
import { Eyebrow } from "@/components/shared/Eyebrow";
import { Icon } from "@/components/shared/Icon";
import {
  CAL_ABOGADOS_LINK,
  CAL_ABOGADOS_URL,
  EMAIL_CONTACT,
} from "@/lib/config";

const POINTS = [
  "Verificación previa de colegiado ICAV",
  "Acuerdo NDA disponible si lo necesitas",
  "Sin compromiso de encargo posterior",
];

export function StartCollab() {
  return (
    <section id="reunion" className="border-b border-line reveal">
      <div className="wrap py-16 md:py-[88px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <Eyebrow className="mb-3.5">03 — Empezar a colaborar</Eyebrow>
            <h2
              className="font-serif text-ink mb-5"
              style={{
                fontSize: "clamp(24px, 3.6vw, 36px)",
                letterSpacing: "-0.02em",
                lineHeight: 1.15,
              }}
            >
              Reunión profesional inicial
              <br />
              <em className="italic" style={{ color: "var(--accent-ink)" }}>
                gratuita.
              </em>
            </h2>
            <p className="text-base text-mute leading-[1.6] mb-7">
              30 minutos para conocernos, revisar el tipo de casos en los que
              puedo ayudar a tu despacho, y dejar claros los términos de
              colaboración. Sin compromiso.
            </p>
            <div className="flex flex-col gap-2.5 text-sm text-body">
              {POINTS.map((p) => (
                <div key={p} className="flex gap-3 items-center">
                  <Icon name="check" size={15} color="var(--accent)" />
                  {p}
                </div>
              ))}
            </div>
          </div>
          <div className="bg-ink text-[#E8E4DB] p-7 md:p-9">
            <Eyebrow onDark className="mb-3.5">
              Reservar
            </Eyebrow>
            <div
              className="font-serif text-2xl md:text-[26px] text-white mb-5"
              style={{ letterSpacing: "-0.015em" }}
            >
              Reunión profesional
            </div>
            <BookingCTA
              calLink={CAL_ABOGADOS_LINK}
              fallbackHref={CAL_ABOGADOS_URL}
              variant="accent"
              size="lg"
              full
              icon={<Icon name="arrow" size={16} color="#fff" />}
            >
              Elegir hora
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
