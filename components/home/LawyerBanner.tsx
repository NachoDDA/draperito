import { Button } from "@/components/shared/Button";
import { Icon } from "@/components/shared/Icon";
import { rutaDe, type Lang } from "@/lib/i18n";

const COPY = {
  es: {
    titulo: "¿Eres abogado o despacho?",
    texto:
      "Información técnica, modalidades de encargo y reunión profesional gratuita en una página aparte.",
    cta: "Solicitar reunión",
  },
  en: {
    titulo: "Are you a lawyer or a firm?",
    texto:
      "Technical detail, instruction options and a free professional meeting, on a page of their own.",
    cta: "Request a meeting",
  },
} satisfies Record<Lang, unknown>;

export function LawyerBanner({ lang = "es" }: { lang?: Lang }) {
  const c = COPY[lang];

  return (
    <section
      id="abogados"
      className="bg-ink text-[#E8E4DB] border-b border-line reveal"
    >
      <div className="wrap py-8 md:py-10 grid grid-cols-1 md:grid-cols-[auto_1fr_auto] gap-5 md:gap-8 items-center">
        <div
          className="w-14 h-14 flex items-center justify-center shrink-0"
          style={{ background: "rgba(229,201,189,0.12)", color: "#E5C9BD" }}
        >
          <Icon name="gavel" size={26} stroke={1.3} />
        </div>
        <div>
          <div
            className="font-serif text-2xl md:text-[28px] text-white leading-[1.2] mb-1.5"
            style={{ letterSpacing: "-0.02em" }}
          >
            {c.titulo}
          </div>
          <div
            className="text-sm md:text-[14.5px] leading-[1.5] max-w-[620px]"
            style={{ color: "#9FA9BA" }}
          >
            {c.texto}
          </div>
        </div>
        <div className="md:justify-self-end">
          <Button
            variant="ghost-dark"
            size="md"
            href={rutaDe("abogados", lang)}
            icon={<Icon name="arrow" size={15} color="#fff" />}
            className="whitespace-nowrap"
          >
            {c.cta}
          </Button>
        </div>
      </div>
    </section>
  );
}
