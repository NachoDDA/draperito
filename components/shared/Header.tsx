import Link from "next/link";
import { BookingCTA } from "./BookingCTA";
import { CAL_VALORACION_LINK, CAL_VALORACION_URL } from "@/lib/config";
import {
  LANGS,
  NOMBRE_IDIOMA,
  rutaDe,
  type ClaveRuta,
  type Lang,
} from "@/lib/i18n";

type NavItem = { id: string; label: string; href: string };

const COPY: Record<
  Lang,
  { rotulo: string; nav: NavItem[]; cta: string; abrirMenu: string; idioma: string }
> = {
  es: {
    rotulo: "PERITO MÉDICO · VALENCIA",
    cta: "Valorar mi caso",
    abrirMenu: "Abrir menú",
    idioma: "Cambiar idioma",
    nav: [
      { id: "sobre", label: "Sobre mí", href: "/#sobre" },
      { id: "servicios", label: "Servicios", href: "/#servicios" },
      { id: "calculadora", label: "Calculadora", href: "/calculadora-indemnizacion" },
      { id: "abogados", label: "Abogados", href: "/abogados" },
      { id: "faq", label: "FAQ", href: "/#faq" },
    ],
  },
  en: {
    rotulo: "MEDICAL EXPERT · VALENCIA",
    cta: "Assess my case",
    abrirMenu: "Open menu",
    idioma: "Change language",
    nav: [
      { id: "sobre", label: "About", href: "/en#sobre" },
      { id: "servicios", label: "Services", href: "/en#servicios" },
      { id: "calculadora", label: "Calculator", href: "/en/compensation-calculator" },
      { id: "abogados", label: "Lawyers", href: "/en/for-lawyers" },
      { id: "faq", label: "FAQ", href: "/en#faq" },
    ],
  },
};

type Props = {
  /** Qué entrada del menú se marca como activa. */
  active?: string;
  lang?: Lang;
  /** Página actual, para que el selector lleve a su equivalente y no a la home. */
  ruta?: ClaveRuta;
};

export function Header({ active = "home", lang = "es", ruta = "home" }: Props) {
  const c = COPY[lang];

  return (
    <header
      className="sticky top-0 z-50 border-b border-line"
      style={{
        background: "rgba(250, 248, 244, 0.9)",
        backdropFilter: "saturate(140%) blur(10px)",
        WebkitBackdropFilter: "saturate(140%) blur(10px)",
      }}
    >
      <div className="wrap flex items-center gap-6 py-4 lg:py-[18px]">
        <Link href={lang === "es" ? "/" : "/en"} className="flex flex-col leading-none shrink-0">
          <span className="font-serif text-ink text-[17px] lg:text-[20px] tracking-[-0.02em]">
            Dra. Clara Vidal Millet
          </span>
          <span className="font-mono text-[10px] text-mute tracking-[0.08em] mt-1">
            {c.rotulo}
          </span>
        </Link>

        <nav className="hidden lg:flex gap-[22px] ml-auto">
          {c.nav.map((it) => {
            const isActive = active === it.id;
            return (
              <Link
                key={it.id}
                href={it.href}
                className={`text-sm pb-[2px] whitespace-nowrap border-b ${
                  isActive
                    ? "text-ink font-medium border-ink"
                    : "text-mute font-normal border-transparent hover:text-ink"
                }`}
              >
                {it.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3.5 ml-3 shrink-0">
          <SelectorIdioma actual={lang} ruta={ruta} etiqueta={c.idioma} />
          <BookingCTA
            calLink={CAL_VALORACION_LINK}
            fallbackHref={CAL_VALORACION_URL}
            variant="primary"
            size="sm"
            className="whitespace-nowrap"
          >
            {c.cta}
          </BookingCTA>
        </div>

        {/* Móvil: disclosure con details/summary, sin JS */}
        <details className="lg:hidden ml-auto group mobile-nav">
          <summary
            className="list-none cursor-pointer inline-flex items-center justify-center w-10 h-10 -mr-2 rounded-[2px] border border-line text-ink"
            aria-label={c.abrirMenu}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="group-open:hidden"
              aria-hidden
            >
              <path d="M3 6h18M3 12h18M3 18h18" />
            </svg>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="hidden group-open:block"
              aria-hidden
            >
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </summary>
          <div
            className="absolute left-0 right-0 top-full border-b border-line"
            style={{ background: "rgba(250, 248, 244, 0.98)" }}
          >
            <div className="wrap py-6 flex flex-col gap-3">
              {c.nav.map((it) => (
                <Link
                  key={it.id}
                  href={it.href}
                  className={`text-base py-2 ${
                    active === it.id ? "text-ink font-medium" : "text-mute"
                  }`}
                >
                  {it.label}
                </Link>
              ))}
              <div className="pt-1 pb-1">
                <SelectorIdioma actual={lang} ruta={ruta} etiqueta={c.idioma} />
              </div>
              <div className="pt-1">
                <BookingCTA
                  calLink={CAL_VALORACION_LINK}
                  fallbackHref={CAL_VALORACION_URL}
                  variant="primary"
                  size="md"
                  full
                >
                  {c.cta}
                </BookingCTA>
              </div>
            </div>
          </div>
        </details>
      </div>
    </header>
  );
}

/**
 * Selector de idioma. Son dos enlaces reales, no un botón con JS: así funciona
 * sin hidratar, el rastreador los sigue y cada uno apunta a la traducción de
 * ESTA página, no a la home del otro idioma.
 */
function SelectorIdioma({
  actual,
  ruta,
  etiqueta,
}: {
  actual: Lang;
  ruta: ClaveRuta;
  etiqueta: string;
}) {
  return (
    <div
      className="inline-flex items-center border border-line rounded-[2px] overflow-hidden shrink-0"
      role="group"
      aria-label={etiqueta}
    >
      {LANGS.map((l) => {
        const activo = l === actual;
        return (
          <Link
            key={l}
            href={rutaDe(ruta, l)}
            hrefLang={l}
            lang={l}
            aria-current={activo ? "true" : undefined}
            title={NOMBRE_IDIOMA[l]}
            className={`font-mono text-[11px] tracking-[0.08em] px-2.5 py-[7px] transition-colors ${
              activo
                ? "bg-ink text-white"
                : "text-mute hover:text-ink hover:bg-paper-alt"
            }`}
          >
            {l.toUpperCase()}
          </Link>
        );
      })}
    </div>
  );
}
