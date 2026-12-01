import { Button } from "@/components/shared/Button";
import { BookingCTA } from "@/components/shared/BookingCTA";
import { Eyebrow } from "@/components/shared/Eyebrow";
import { Icon } from "@/components/shared/Icon";
import { Portrait } from "@/components/shared/Portrait";
import {
  CAL_VALORACION_LINK,
  CAL_VALORACION_URL,
  COLEGIADO_NUM,
  PORTRAIT_IMAGE,
  whatsappUrl,
} from "@/lib/config";
import type { Lang } from "@/lib/i18n";

const COPY = {
  es: {
    eyebrow: "Perito médico · Valencia",
    h1a: "¿Has sufrido una lesión?",
    h1b: "Valoramos tus secuelas",
    h1c: "y el impacto real en tu vida.",
    lead: (
      <>
        Perito con nº de colegiado{" "}
        <strong className="text-ink font-medium">{COLEGIADO_NUM}</strong> con
        capacitación en Valoración del Daño Corporal por el Ilustre Colegio
        Oficial de Médicos de Valencia.
      </>
    ),
    cta: "Valorar mi caso",
    whatsapp: "Antes, dudas por WhatsApp",
    trust: [
      { k: "Colegiada nº", v: COLEGIADO_NUM },
      { k: "Especialidad", v: "Med. Física y Rehabilitación" },
      { k: "Sociedades", v: "SERMEF · SED · SERI" },
    ],
    alt: "Dra. Clara Vidal Millet en su consulta",
  },
  en: {
    eyebrow: "Medical expert · Valencia",
    h1a: "Have you been injured?",
    h1b: "We assess your sequelae",
    h1c: "and their real impact on your life.",
    lead: (
      <>
        Medical expert, licence no.{" "}
        <strong className="text-ink font-medium">{COLEGIADO_NUM}</strong>,
        certified in Bodily Injury Assessment by the Official College of
        Physicians of Valencia.
      </>
    ),
    cta: "Assess my case",
    whatsapp: "First, a question on WhatsApp",
    trust: [
      { k: "Licence no.", v: COLEGIADO_NUM },
      { k: "Specialty", v: "Physical Medicine & Rehabilitation" },
      { k: "Member of", v: "SERMEF · SED · SERI" },
    ],
    alt: "Dr Clara Vidal Millet at her practice",
  },
} satisfies Record<Lang, unknown>;

export function Hero({ lang = "es" }: { lang?: Lang }) {
  const c = COPY[lang];

  return (
    <section className="border-b border-line">
      <div className="wrap py-14 md:py-20 lg:py-[88px] lg:pb-[72px]">
        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-10 lg:gap-[72px] items-center">
          <div>
            <Eyebrow withLine className="mb-6 md:mb-7">
              {c.eyebrow}
            </Eyebrow>
            <h1
              className="font-serif text-ink"
              style={{
                fontSize: "clamp(36px, 6.5vw, 64px)",
                lineHeight: 1.04,
                letterSpacing: "-0.025em",
              }}
            >
              {c.h1a}
              <br />
              <em className="italic" style={{ color: "var(--accent-ink)" }}>
                {c.h1b}
              </em>
              <br />
              {c.h1c}
            </h1>
            <p className="text-mute mt-6 md:mt-7 max-w-[560px] text-base md:text-[18px] leading-[1.55]">
              {c.lead}
            </p>
            <div className="flex flex-wrap gap-3 mt-8 md:mt-10">
              <BookingCTA
                calLink={CAL_VALORACION_LINK}
                fallbackHref={CAL_VALORACION_URL}
                variant="primary"
                size="lg"
                icon={<Icon name="arrow" size={16} color="#fff" />}
              >
                {c.cta}
              </BookingCTA>
              <Button
                variant="whatsapp"
                size="lg"
                href={whatsappUrl()}
                icon={<Icon name="whatsapp" size={17} color="#fff" />}
              >
                {c.whatsapp}
              </Button>
            </div>
            <div className="flex flex-wrap gap-7 mt-10 md:mt-12 pt-6 border-t border-line">
              {c.trust.map((t) => (
                <Trust key={t.k} k={t.k} v={t.v} />
              ))}
            </div>
          </div>
          <div className="order-first lg:order-last">
            {/* Alturas responsive: más baja en móvil para que la foto no se
                coma el viewport. Filtro grayscale para el tratamiento
                editorial en blanco y negro del hero. */}
            <Portrait
              src={PORTRAIT_IMAGE}
              alt={c.alt}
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
