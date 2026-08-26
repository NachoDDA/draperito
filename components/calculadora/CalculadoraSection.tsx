import { Eyebrow } from "@/components/shared/Eyebrow";
import { Calculadora } from "./Calculadora";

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
};

export function CalculadoraSection({
  numero,
  encuadre = "Si tu caso es de tráfico, empieza por aquí",
  comoTitulo = "h2",
  idPrefijo = "calc",
}: Props) {
  const Titulo = comoTitulo;

  return (
    <section id="calculadora" className="bg-paper border-b border-line reveal">
      <div className="wrap py-16 md:py-24">
        <div className="max-w-[720px] mx-auto text-center mb-9 md:mb-11">
          <Eyebrow className="mb-3.5">
            {numero ? `${numero} — ${encuadre}` : encuadre}
          </Eyebrow>
          <Titulo
            className="font-serif text-ink mb-3.5"
            style={{
              fontSize: "clamp(26px, 4.2vw, 40px)",
              letterSpacing: "-0.02em",
              lineHeight: 1.1,
            }}
          >
            Calcula tu indemnización
          </Titulo>
          <p className="text-base text-mute leading-[1.6] max-w-[560px] mx-auto">
            Una horquilla orientativa según el baremo vigente, en menos de dos
            minutos. No pedimos tus datos y el cálculo se hace en tu propio
            navegador.
          </p>
        </div>

        <div className="max-w-[720px] mx-auto">
          <Calculadora idPrefijo={idPrefijo} />
        </div>
      </div>
    </section>
  );
}
