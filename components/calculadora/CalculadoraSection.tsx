import { Eyebrow } from "@/components/shared/Eyebrow";
import type { Lang } from "@/lib/i18n";
import { Calculadora } from "./Calculadora";

const COPY = {
  es: {
    encuadre: "Si tu caso es de tráfico, empieza por aquí",
    h: "Calcula tu indemnización",
    lead: "Una horquilla orientativa según el baremo vigente, en menos de dos minutos. No pedimos tus datos y el cálculo se hace en tu propio navegador.",
  },
  en: {
    encuadre: "If yours is a road traffic case, start here",
    h: "Calculate your compensation",
    lead: "An indicative range under the Spanish scale in force, in under two minutes. We don't ask for your details and the calculation runs in your own browser.",
  },
} satisfies Record<Lang, unknown>;

type Props = {
  /** Número de sección en la home ("02 — …"). Se omite en la página propia. */
  numero?: string;
  /**
   * Encuadre corto sobre el titular. En la home es obligatorio: sin él, una
   * calculadora de tráfico hace que toda la página se lea como la de una
   * perito que solo lleva accidentes de circulación.
   */
  encuadre?: string;
  /** `h2` en la home, donde ya hay un h1; `h1` cuando la sección es la página. */
  comoTitulo?: "h1" | "h2";
  idPrefijo?: string;
  lang?: Lang;
};

export function CalculadoraSection({
  numero,
  encuadre,
  comoTitulo = "h2",
  idPrefijo = "calc",
  lang = "es",
}: Props) {
  const c = COPY[lang];
  const Titulo = comoTitulo;
  const texto = encuadre ?? c.encuadre;

  return (
    <section id="calculadora" className="bg-paper border-b border-line reveal">
      <div className="wrap py-16 md:py-24">
        <div className="max-w-[720px] mx-auto text-center mb-9 md:mb-11">
          <Eyebrow className="mb-3.5">
            {numero ? `${numero} — ${texto}` : texto}
          </Eyebrow>
          <Titulo
            className="font-serif text-ink mb-3.5"
            style={{
              fontSize: "clamp(26px, 4.2vw, 40px)",
              letterSpacing: "-0.02em",
              lineHeight: 1.1,
            }}
          >
            {c.h}
          </Titulo>
          <p className="text-base text-mute leading-[1.6] max-w-[560px] mx-auto">
            {c.lead}
          </p>
        </div>

        <div className="max-w-[720px] mx-auto">
          <Calculadora idPrefijo={idPrefijo} lang={lang} />
        </div>
      </div>
    </section>
  );
}
