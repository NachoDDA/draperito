import { Eyebrow } from "@/components/shared/Eyebrow";
import { Portrait } from "@/components/shared/Portrait";
import { PORTRAIT_IMAGE } from "@/lib/config";

export function AboutClara() {
  return (
    <section id="sobre" className="border-b border-line reveal">
      <div className="wrap py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-[72px] items-center">
          <Portrait
            height={420}
            src={PORTRAIT_IMAGE}
            alt="Dra. Clara Vidal Millet"
          />
          <div>
            <Eyebrow className="mb-3.5">03 — Sobre Clara</Eyebrow>
            <h2
              className="font-serif text-ink mb-6"
              style={{
                fontSize: "clamp(24px, 3.6vw, 36px)",
                letterSpacing: "-0.02em",
                lineHeight: 1.15,
              }}
            >
              Médico especialista en Medicina Física y Rehabilitación, formada
              en valoración pericial del daño corporal.
            </h2>
            <p className="text-base text-mute leading-[1.65] mb-4">
              Miembro de SERMEF, SED y SERI. Ejerce en Valencia. Su enfoque
              pericial parte de algo que parece obvio pero no siempre se hace:
              entender el daño desde la lesión inicial hasta la secuela
              definitiva.
            </p>
            <p className="text-base text-mute leading-[1.65]">
              Esa visión clínica completa, unida al rigor técnico, es lo que
              diferencia un informe que se sostiene de uno que se cae.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
