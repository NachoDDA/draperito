import { Eyebrow } from "@/components/shared/Eyebrow";
import { FAQ_CALCULADORA } from "@/lib/faq";
import type { Lang } from "@/lib/i18n";

const COPY = {
  es: { eyebrow: "Cómo funciona el baremo", h2: "Preguntas frecuentes" },
  en: {
    eyebrow: "How the Spanish scale works",
    h2: "Frequently asked questions",
  },
} satisfies Record<Lang, unknown>;

export function FaqCalculadora({ lang = "es" }: { lang?: Lang }) {
  const c = COPY[lang];

  return (
    <section id="faq" className="bg-paper-alt border-b border-line reveal">
      <div className="wrap py-16 md:py-24">
        <Eyebrow className="mb-3.5">{c.eyebrow}</Eyebrow>
        <h2
          className="font-serif text-ink max-w-[760px] mb-10 md:mb-12"
          style={{
            fontSize: "clamp(26px, 4.2vw, 38px)",
            letterSpacing: "-0.02em",
            lineHeight: 1.1,
          }}
        >
          {c.h2}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {FAQ_CALCULADORA[lang].map((b) => (
            <article
              key={b.q}
              className="bg-paper border border-line p-7 md:p-8"
            >
              <h3
                className="font-serif text-[19px] md:text-[21px] text-ink mb-3.5 leading-[1.22]"
                style={{ letterSpacing: "-0.015em" }}
              >
                {b.q}
              </h3>
              {b.paras.map((p, i) => (
                <p
                  key={i}
                  className={`text-sm text-mute leading-[1.65] ${
                    i < b.paras.length - 1 ? "mb-3" : ""
                  }`}
                >
                  {p}
                </p>
              ))}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
