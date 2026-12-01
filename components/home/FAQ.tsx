import { Eyebrow } from "@/components/shared/Eyebrow";
import { FAQ_LONG, FAQ_SHORT } from "@/lib/faq";
import type { Lang } from "@/lib/i18n";

type ShortQA = { q: string; a: string };
type LongQA = { q: string; paras: string[] };

const COPY = {
  es: { eyebrow: "06 — Antes de reservar", h2: "Preguntas frecuentes" },
  en: { eyebrow: "06 — Before you book", h2: "Frequently asked questions" },
} satisfies Record<Lang, unknown>;

function ShortCard({ o, className = "" }: { o: ShortQA; className?: string }) {
  return (
    <div className={`p-7 md:p-[30px] bg-paper ${className}`}>
      <div
        className="font-serif text-[18px] md:text-[19px] text-ink mb-2.5 leading-[1.25]"
        style={{ letterSpacing: "-0.01em" }}
      >
        {o.q}
      </div>
      <p className="text-sm text-mute leading-[1.55]">{o.a}</p>
    </div>
  );
}

function LongCard({ b, className = "" }: { b: LongQA; className?: string }) {
  return (
    <div className={`p-7 md:p-9 bg-paper ${className}`}>
      <div
        className="font-serif text-[22px] text-ink mb-4 leading-[1.2]"
        style={{ letterSpacing: "-0.015em" }}
      >
        {b.q}
      </div>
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
    </div>
  );
}

export function FAQ({ lang = "es" }: { lang?: Lang }) {
  const c = COPY[lang];
  const cortas = FAQ_SHORT[lang];
  const largas = FAQ_LONG[lang];

  return (
    <section id="faq" className="bg-paper-alt border-b border-line reveal">
      <div className="wrap py-16 md:py-24">
        <Eyebrow className="mb-3.5">{c.eyebrow}</Eyebrow>
        <h2
          className="font-serif text-ink max-w-[760px] mb-12"
          style={{
            fontSize: "clamp(28px, 4.4vw, 40px)",
            letterSpacing: "-0.02em",
            lineHeight: 1.1,
          }}
        >
          {c.h2}
        </h2>

        {/* Móvil: una columna, orden natural (5 cortas, luego 2 largas). */}
        <div className="grid grid-cols-1 border-t border-l border-line md:hidden">
          {cortas.map((o, i) => (
            <ShortCard key={i} o={o} className="border-r border-b border-line" />
          ))}
          {largas.map((b, i) => (
            <LongCard key={i} b={b} className="border-r border-b border-line" />
          ))}
        </div>

        {/* Escritorio: dos columnas independientes para que los bloques largos
            encajen apretados (masonry) y el hueco caiga abajo a la derecha. */}
        <div className="hidden md:grid grid-cols-2 border-t border-l border-line">
          <div className="border-r border-line flex flex-col">
            <ShortCard o={cortas[0]} className="border-b border-line" />
            <ShortCard o={cortas[2]} className="border-b border-line" />
            <ShortCard o={cortas[4]} className="border-b border-line" />
            <LongCard b={largas[0]} className="border-b border-line" />
          </div>
          <div className="border-r border-line flex flex-col">
            <ShortCard o={cortas[1]} className="border-b border-line" />
            <ShortCard o={cortas[3]} className="border-b border-line" />
            <LongCard b={largas[1]} className="border-b border-line" />
          </div>
        </div>
      </div>
    </section>
  );
}
