import { Button } from "@/components/shared/Button";
import { BookingCTA } from "@/components/shared/BookingCTA";
import { Eyebrow } from "@/components/shared/Eyebrow";
import { Icon } from "@/components/shared/Icon";
import { Portrait } from "@/components/shared/Portrait";
import {
  CAL_VALORACION_LINK,
  CAL_VALORACION_URL,
  PORTRAIT_IMAGE,
  whatsappUrl,
} from "@/lib/config";

export function Hero() {
  return (
    <section className="border-b border-line">
      <div className="wrap py-14 md:py-20 lg:py-[88px] lg:pb-[72px]">
        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-10 lg:gap-[72px] items-center">
          <div>
            <Eyebrow withLine className="mb-6 md:mb-7">
              Perito médico · Valencia
            </Eyebrow>
            <h1
              className="font-serif text-ink"
              style={{
                fontSize: "clamp(36px, 6.5vw, 64px)",
                lineHeight: 1.04,
                letterSpacing: "-0.025em",
              }}
            >
              ¿Has sufrido una lesión?
              <br />
              <em className="italic" style={{ color: "var(--accent-ink)" }}>
                Valoramos tus secuelas
              </em>
              <br />y el impacto real en tu vida.
            </h1>
            <p className="text-mute mt-6 md:mt-7 max-w-[560px] text-base md:text-[18px] leading-[1.55]">
              Perito con nº de colegiado{" "}
              <strong className="text-ink font-medium">462875302</strong> con
              capacitación en Valoración del Daño Corporal por el Ilustre Colegio
              Oficial de Médicos de Valencia.
            </p>
            <div className="flex flex-wrap gap-3 mt-8 md:mt-10">
              <BookingCTA
                calLink={CAL_VALORACION_LINK}
                fallbackHref={CAL_VALORACION_URL}
                variant="primary"
                size="lg"
                icon={<Icon name="arrow" size={16} color="#fff" />}
              >
                Valorar mi caso
              </BookingCTA>
              <Button
                variant="whatsapp"
                size="lg"
                href={whatsappUrl()}
                icon={<Icon name="whatsapp" size={17} color="#fff" />}
              >
                Antes, dudas por WhatsApp
              </Button>
            </div>
            <div className="flex flex-wrap gap-7 mt-10 md:mt-12 pt-6 border-t border-line">
              <Trust k="Colegiada nº" v="462875302" />
              <Trust k="Especialidad" v="Med. Física y Rehabilitación" />
              <Trust k="Sociedades" v="SERMEF · SED · SERI" />
            </div>
          </div>
          <div className="order-first lg:order-last">
            {/* Responsive heights: shorter on mobile so the photo doesn't
                dominate the iPhone viewport. Grayscale filter for an
                editorial B&W treatment in the hero. */}
            <Portrait
              src={PORTRAIT_IMAGE}
              alt="Dra. Clara Vidal Millet en su consulta"
              className="grayscale h-[380px] md:h-[520px] lg:h-[620px]"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Trust({ k, v }: { k: string; v: React.ReactNode }) {
  return (
    <div>
      <div className="eyebrow mb-1.5">{k}</div>
      <div className="text-sm text-ink font-medium">{v}</div>
    </div>
  );
}
