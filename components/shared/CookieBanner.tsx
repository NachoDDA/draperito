"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { Lang } from "@/lib/i18n";

const STORAGE_KEY = "cookie-banner-dismissed";

const COPY = {
  es: {
    aria: "Aviso de cookies",
    titulo: "Sobre cookies y datos",
    texto:
      "Esta web no instala cookies propias ni utiliza herramientas de analítica. Al reservar una cita, se abre un módulo de Cal.com que sí puede instalar cookies en su propio dominio.",
    enlaceCookies: "Política de cookies",
    boton: "Entendido",
    enlacePrivacidad: "Política de privacidad",
  },
  en: {
    aria: "Cookie notice",
    titulo: "About cookies and data",
    texto:
      "This site sets no cookies of its own and uses no analytics tools. When you book an appointment, a Cal.com module opens that may set cookies on its own domain.",
    enlaceCookies: "Cookie policy (ES)",
    boton: "Got it",
    enlacePrivacidad: "Privacy policy (ES)",
  },
} satisfies Record<Lang, unknown>;

/**
 * Lightweight informational notice — this site stores no own cookies. The
 * banner exists to (1) disclose third-party cookies set by embeds (Cal.com
 * booking modal) and (2) acknowledge use of localStorage for the dismiss flag.
 *
 * Persistence is via localStorage, not cookies. localStorage isn't subject to
 * Spain's LSSI-CE cookies law (only cookies are), but it does fall under RGPD.
 * Because we only store a single non-personal boolean flag, this falls within
 * the "estrictamente necesarias" exception.
 */
export function CookieBanner({ lang = "es" }: { lang?: Lang }) {
  const c = COPY[lang];
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Avoid SSR mismatch — only check client-side.
    try {
      const dismissed = window.localStorage.getItem(STORAGE_KEY);
      if (!dismissed) setVisible(true);
    } catch {
      // localStorage may be disabled (private browsing, strict cookie blockers).
      // In that case, show the banner each visit — same as a freshly-arriving user.
      setVisible(true);
    }
  }, []);

  if (!visible) return null;

  const dismiss = () => {
    try {
      window.localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Ignore — banner will just reappear next visit.
    }
    setVisible(false);
  };

  return (
    <div
      role="dialog"
      aria-label={c.aria}
      className="fixed left-4 right-4 bottom-4 md:left-6 md:bottom-6 md:right-auto md:max-w-md z-[60]"
    >
      <div
        className="bg-ink text-[#E8E4DB] p-5 md:p-6 shadow-[0_12px_32px_rgba(19,35,58,0.35)] flex flex-col gap-4"
        style={{ borderRadius: 2 }}
      >
        <div>
          <div
            className="font-serif text-lg md:text-xl text-white mb-2"
            style={{ letterSpacing: "-0.015em" }}
          >
            {c.titulo}
          </div>
          <p
            className="text-[13.5px] leading-[1.55]"
            style={{ color: "#B8C0CE" }}
          >
            {c.texto}{" "}
            <Link
              href="/politica-de-cookies"
              className="underline hover:text-white"
            >
              {c.enlaceCookies}
            </Link>
            .
          </p>
        </div>
        <div className="flex flex-wrap gap-3 items-center">
          <button
            type="button"
            onClick={dismiss}
            className="bg-accent-ink hover:bg-ink text-white text-sm font-medium px-5 py-2.5 rounded-[2px] transition-colors"
          >
            {c.boton}
          </button>
          <Link
            href="/politica-de-privacidad"
            className="text-[13px] hover:text-white"
            style={{ color: "#B8C0CE" }}
          >
            {c.enlacePrivacidad}
          </Link>
        </div>
      </div>
    </div>
  );
}
