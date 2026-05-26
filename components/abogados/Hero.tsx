import { BookingCTA } from "@/components/shared/BookingCTA";
import { Eyebrow } from "@/components/shared/Eyebrow";
import { Icon } from "@/components/shared/Icon";
import { CAL_ABOGADOS_LINK, CAL_ABOGADOS_URL } from "@/lib/config";

const COMMITMENTS: [string, string][] = [
  ["Respuesta a encargo", "< 48 h"],
  ["Entrega informe", "< 3 semanas"],
  ["Ratificación", "Comunidad Valenciana"],
  ["Honorarios por escrito", "Siempre"],
];

export function AbogadosHero() {
  return (
    <section className="bg-ink text-[#E8E4DB] border-b border-line">
      <div className="wrap py-16 md:py-[88px]">
        <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_0.7fr] gap-10 lg:gap-[72px] items-end">
          <div>
            <Eyebrow onDark className="mb-6">
              Para abogados · despachos · aseguradoras
            </Eyebrow>
            <h1
              className="font-serif text-white"
              style={{
                fontSize: "clamp(34px, 6vw, 60px)",
                lineHeight: 1.04,
                letterSpacing: "-0.025em",
              }}
            >
              Del diagnóstico a la secuela:
              <br />
              <em className="italic" style={{ color: "#E5C9BD" }}>
                peritaje médico
              </em>
              <br />
              con defensa en sala.
            </h1>
            <p
              className="text-base md:text-[18px] mt-6 md:mt-7 max-w-[620px] leading-[1.55]"
              style={{ color: "#B8C0CE" }}
            >
              Informes de peritaje y ratificación del dictamen pericial.
              Trayectoria clínica completa, trazada al baremo, con visión del
              daño desde la lesión inicial hasta la secuela definitiva.
            </p>
            <div className="flex flex-wrap gap-3 mt-9 md:mt-10">
              <BookingCTA
                calLink={CAL_ABOGADOS_LINK}
                fallbackHref={CAL_ABOGADOS_URL}
                variant="accent"
                size="lg"
                icon={<Icon name="arrow" size={16} color="#fff" />}
              >
                Reunión profesional · gratuita
              </BookingCTA>
            </div>
            <div
              className="font-mono text-[11px] mt-4 tracking-[0.06em]"
              style={{ color: "#9FA9BA" }}
            >
              SUJETA A VERIFICACIÓN DE COLEGIADO + DESPACHO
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
              Compromiso de servicio
            </Eyebrow>
            {COMMITMENTS.map(([k, v], i) => (
              <div
                key={k}
                className="flex justify-between py-3"
                style={{
                  borderBottom:
                    i === COMMITMENTS.length - 1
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
