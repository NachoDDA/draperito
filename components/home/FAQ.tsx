import { Eyebrow } from "@/components/shared/Eyebrow";
import { FAQ_LONG, FAQ_SHORT } from "@/lib/faq";

type ShortQA = (typeof FAQ_SHORT)[number];
type LongQA = (typeof FAQ_LONG)[number];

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

export function FAQ() {
  return (
    <section id="faq" className="bg-paper-alt border-b border-line reveal">
      <div className="wrap py-16 md:py-24">
        <Eyebrow className="mb-3.5">05 — Antes de reservar</Eyebrow>
        <h2
          className="font-serif text-ink max-w-[760px] mb-12"
          style={{
            fontSize: "clamp(28px, 4.4vw, 40px)",
            letterSpacing: "-0.02em",
            lineHeight: 1.1,
          }}
        >
          Preguntas frecuentes
        </h2>

        {/* Mobile: single column, natural order (5 short, then 2 long). */}
        <div className="grid grid-cols-1 border-t border-l border-line md:hidden">
          {FAQ_SHORT.map((o, i) => (
            <ShortCard key={i} o={o} className="border-r border-b border-line" />
          ))}
          {FAQ_LONG.map((b, i) => (
            <LongCard key={i} b={b} className="border-r border-b border-line" />
          ))}
        </div>

        {/* Desktop: two independent column stacks so the long blocks pack
            tightly (masonry) — "¿Por qué…?" rises beside the short questions
            and the empty space falls to the bottom-right. */}
        <div className="hidden md:grid grid-cols-2 border-t border-l border-line">
          <div className="border-r border-line flex flex-col">
            <ShortCard o={FAQ_SHORT[0]} className="border-b border-line" />
            <ShortCard o={FAQ_SHORT[2]} className="border-b border-line" />
            <ShortCard o={FAQ_SHORT[4]} className="border-b border-line" />
            <LongCard b={FAQ_LONG[0]} className="border-b border-line" />
          </div>
          <div className="border-r border-line flex flex-col">
            <ShortCard o={FAQ_SHORT[1]} className="border-b border-line" />
            <ShortCard o={FAQ_SHORT[3]} className="border-b border-line" />
            <LongCard b={FAQ_LONG[1]} className="border-b border-line" />
          </div>
        </div>
      </div>
    </section>
  );
}
