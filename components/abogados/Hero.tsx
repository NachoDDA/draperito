import { BookingCTA } from "@/components/shared/BookingCTA";
import { Eyebrow } from "@/components/shared/Eyebrow";
import { Icon } from "@/components/shared/Icon";
import { CAL_ABOGADOS_LINK, CAL_ABOGADOS_URL } from "@/lib/config";
import type { Lang } from "@/lib/i18n";

const COPY = {
  es: {
    eyebrow: "Para abogados · despachos · aseguradoras",
    h1a: "Del diagnóstico a la secuela:",
    h1b: "peritaje médico",
    h1c: "con defensa en sala.",
    lead: "Informes de peritaje y ratificación del dictamen pericial. Trayectoria clínica completa, trazada al baremo, con visión del daño desde la lesión inicial hasta la secuela definitiva.",
    cta: "Reunión profesional · gratuita",
    nota: "SUJETA A VERIFICACIÓN DE COLEGIADO + DESPACHO",
    compromiso: "Compromiso de servicio",
    items: [
      ["Respuesta a encargo", "< 48 h"],
      ["Entrega informe", "< 3 semanas"],
      ["Ratificación", "Comunidad Valenciana"],
      ["Honorarios por escrito", "Siempre"],
    ] as [string, string][],
  },
  en: {
    eyebrow: "For solicitors · firms · insurers",
    h1a: "From diagnosis to sequela:",
    h1b: "medico-legal reports",
    h1c: "defended in court.",
    lead: "Expert reports and testimony in court. A complete clinical background, mapped to the Spanish scale, with a view of the damage from the first injury through to the final sequela.",
    cta: "Professional meeting · free",
    nota: "SUBJECT TO VERIFICATION OF BAR REGISTRATION + FIRM",
    compromiso: "Service commitments",
    items: [
      ["Response to instruction", "< 48 h"],
      ["Report delivery", "< 3 weeks"],
      ["Court testimony", "Valencian Community"],
      ["Fees in writing", "Always"],
    ] as [string, string][],
  },
} satisfies Record<Lang, unknown>;

export function AbogadosHero({ lang = "es" }: { lang?: Lang }) {
  const c = COPY[lang];

  return (
    <section className="bg-ink text-[#E8E4DB] border-b border-line">
      <div className="wrap py-16 md:py-[88px]">
        <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_0.7fr] gap-10 lg:gap-[72px] items-end">
          <div>
            <Eyebrow onDark className="mb-6">
              {c.eyebrow}
            </Eyebrow>
            <h1
              className="font-serif text-white"
              style={{
                fontSize: "clamp(34px, 6vw, 60px)",
                lineHeight: 1.04,
                letterSpacing: "-0.025em",
              }}
            >
              {c.h1a}
              <br />
              <em className="italic" style={{ color: "#E5C9BD" }}>
                {c.h1b}
              </em>
              <br />
              {c.h1c}
            </h1>
            <p
              className="text-base md:text-[18px] mt-6 md:mt-7 max-w-[620px] leading-[1.55]"
              style={{ color: "#B8C0CE" }}
            >
              {c.lead}
            </p>
            <div className="flex flex-wrap gap-3 mt-9 md:mt-10">
              <BookingCTA
                calLink={CAL_ABOGADOS_LINK}
                fallbackHref={CAL_ABOGADOS_URL}
                variant="accent"
                size="lg"
                icon={<Icon name="arrow" size={16} color="#fff" />}
              >
                {c.cta}
              </BookingCTA>
            </div>
            <div
              className="font-mono text-[11px] mt-4 tracking-[0.06em]"
              style={{ color: "#9FA9BA" }}
            >
              {c.nota}
            </div>
          </div>

          <div
            className="p-7 md:p-7"
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.1)",
            }}
          >
            <Eyebrow onDark className="mb-3.5">
              {c.compromiso}
            </Eyebrow>
            {c.items.map(([k, v], i) => (
              <div
                key={k}
                className="flex justify-between py-3"
                style={{
                  borderBottom:
                    i === c.items.length - 1
                      ? "none"
                      : "1px solid rgba(255,255,255,0.08)",
                }}
              >
                <span className="text-[13px]" style={{ color: "#9FA9BA" }}>
                  {k}
                </span>
                <span className="font-mono text-[13px] text-white font-medium">
                  {v}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
