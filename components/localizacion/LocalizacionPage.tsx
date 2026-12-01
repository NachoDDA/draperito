import Link from "next/link";
import { BookingCTA } from "@/components/shared/BookingCTA";
import { Button } from "@/components/shared/Button";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { Eyebrow } from "@/components/shared/Eyebrow";
import { Icon } from "@/components/shared/Icon";
import { Verify } from "@/components/shared/Verify";
import {
  CAL_VALORACION_LINK,
  CAL_VALORACION_URL,
  COLEGIADO_NUM,
} from "@/lib/config";
import { LOCALIZACIONES } from "@/lib/localizaciones";
import {
  CIUDADES,
  NOMBRE_CIUDAD,
  rutaDe,
  type Ciudad,
  type Lang,
} from "@/lib/i18n";

const COPY = {
  es: {
    eyebrow: "Dónde atiendo",
    comoTrabajo: "Cómo trabajo aquí",
    donde: "Dónde",
    juzgados: "Ratificación",
    colegiada: "Colegiada nº",
    direccionPendiente: "Dirección pendiente de confirmar",
    calcTitulo: "Antes de nada, una cifra orientativa",
    calcTexto:
      "La calculadora te da una horquilla según el baremo vigente en menos de dos minutos, sin pedirte datos. Es el modo más rápido de saber si merece la pena seguir.",
    calcCta: "Abrir la calculadora",
    otras: "Otras zonas",
    cta: "Reservar valoración · 50 €",
    ctaNota: "20 minutos por videollamada · los 50 € se descuentan del informe",
  },
  en: {
    eyebrow: "Where I work",
    comoTrabajo: "How I work here",
    donde: "Where",
    juzgados: "Court testimony",
    colegiada: "Medical licence no.",
    direccionPendiente: "Address to be confirmed",
    calcTitulo: "First, an indicative figure",
    calcTexto:
      "The calculator gives you a range under the Spanish scale in under two minutes, without asking for your details. It is the quickest way to know whether it is worth going on.",
    calcCta: "Open the calculator",
    otras: "Other areas",
    cta: "Book assessment · €50",
    ctaNota: "20 minutes by video call · the €50 are deducted from the report",
  },
} satisfies Record<Lang, unknown>;

export function LocalizacionPage({
  ciudad,
  lang = "es",
}: {
  ciudad: Ciudad;
  lang?: Lang;
}) {
  const c = COPY[lang];
  const loc = LOCALIZACIONES[ciudad];
  const t = loc.copy[lang];
  const otras = CIUDADES.filter((x) => x !== ciudad);

  return (
    <>
      <Breadcrumb actual={t.titulo} lang={lang} />

      {/* ── hero ───────────────────────────────────────────────── */}
      <section className="border-b border-line">
        <div className="wrap py-14 md:py-20">
          <div className="max-w-[820px]">
            <Eyebrow withLine className="mb-6">
              {c.eyebrow} · {NOMBRE_CIUDAD[ciudad]}
            </Eyebrow>
            <h1
              className="font-serif text-ink"
              style={{
                fontSize: "clamp(32px, 5.6vw, 54px)",
                lineHeight: 1.06,
                letterSpacing: "-0.025em",
              }}
            >
              {t.titulo}
            </h1>
            <p className="text-mute mt-6 max-w-[640px] text-base md:text-[18px] leading-[1.55]">
              {t.lead}
            </p>
            <div className="flex flex-wrap gap-3 mt-8">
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
                variant="secondary"
                size="lg"
                href={rutaDe("calculadora", lang)}
              >
                {c.calcCta}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ── texto propio de la ciudad + ficha ──────────────────── */}
      <section className="bg-paper-alt border-b border-line reveal">
        <div className="wrap py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-10 lg:gap-16 items-start">
            <div className="flex flex-col gap-[18px]">
              {t.parrafos.map((p, i) => (
                <p key={i} className="text-base text-body leading-[1.7]">
                  {p}
                </p>
              ))}
            </div>

            <div className="bg-paper border border-line p-7 md:p-8 flex flex-col gap-6">
              <div>
                <Eyebrow className="mb-2.5">{c.donde}</Eyebrow>
                {loc.direccion.linea1 ? (
                  <p className="text-[15px] text-ink leading-[1.5]">
                    {loc.direccion.linea1}
                    <br />
                    {loc.direccion.linea2}
                  </p>
                ) : (
                  <Verify>{c.direccionPendiente}</Verify>
                )}
              </div>
              <div className="border-t border-line pt-5">
                <Eyebrow className="mb-2.5">{c.juzgados}</Eyebrow>
                <p className="text-[14px] text-mute leading-[1.55]">
                  {loc.juzgados}
                </p>
              </div>
              <div className="border-t border-line pt-5">
                <Eyebrow className="mb-2.5">{c.colegiada}</Eyebrow>
                <p className="font-mono text-[14px] text-ink">{COLEGIADO_NUM}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── cómo trabajo aquí ──────────────────────────────────── */}
      <section className="border-b border-line reveal">
        <div className="wrap py-16 md:py-24">
          <Eyebrow className="mb-3.5">{c.comoTrabajo}</Eyebrow>
          <h2
            className="font-serif text-ink mb-10 max-w-[720px]"
            style={{
              fontSize: "clamp(24px, 3.6vw, 34px)",
              letterSpacing: "-0.02em",
              lineHeight: 1.15,
            }}
          >
            {t.titulo}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {t.comoTrabajo.map((x) => (
              <div
                key={x.t}
                className="border border-line bg-paper p-7 flex flex-col gap-3"
              >
                <span className="text-accent">
                  <Icon name="check" size={20} />
                </span>
                <div
                  className="font-serif text-[20px] text-ink leading-[1.2]"
                  style={{ letterSpacing: "-0.015em" }}
                >
                  {x.t}
                </div>
                <p className="text-[14px] text-mute leading-[1.6]">{x.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── puente a la calculadora ────────────────────────────── */}
      <section className="bg-ink text-[#E8E4DB] border-b border-line reveal">
        <div className="wrap py-14 md:py-16 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-7 md:gap-12 items-center">
          <div>
            <div
              className="font-serif text-2xl md:text-[30px] text-white leading-[1.2] mb-2.5"
              style={{ letterSpacing: "-0.02em" }}
            >
              {c.calcTitulo}
            </div>
            <p
              className="text-[14.5px] leading-[1.6] max-w-[620px]"
              style={{ color: "#B8C0CE" }}
            >
              {c.calcTexto}
            </p>
          </div>
          <div className="md:justify-self-end">
            <Button
              variant="accent"
              size="lg"
              href={rutaDe("calculadora", lang)}
              icon={<Icon name="arrow" size={16} color="#fff" />}
              className="whitespace-nowrap"
            >
              {c.calcCta}
            </Button>
          </div>
        </div>
      </section>

      {/* ── otras zonas + cierre ───────────────────────────────── */}
      <section className="reveal">
        <div className="wrap py-16 md:py-20">
          <Eyebrow className="mb-5">{c.otras}</Eyebrow>
          <div className="flex flex-wrap gap-3 mb-12">
            {otras.map((x) => (
              <Link
                key={x}
                href={rutaDe(x, lang)}
                className="border border-line px-5 py-3 text-[15px] text-ink hover:border-accent hover:text-accent-ink transition-colors"
              >
                {LOCALIZACIONES[x].copy[lang].titulo}
              </Link>
            ))}
          </div>

          <div className="border-t border-line pt-12 text-center">
            <BookingCTA
              calLink={CAL_VALORACION_LINK}
              fallbackHref={CAL_VALORACION_URL}
              variant="primary"
              size="lg"
              icon={<Icon name="arrow" size={16} color="#fff" />}
            >
              {c.cta}
            </BookingCTA>
            <p className="text-[13px] text-quiet mt-4">{c.ctaNota}</p>
          </div>
        </div>
      </section>
    </>
  );
}
