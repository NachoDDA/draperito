import Link from "next/link";
import { Verify } from "./Verify";
import {
  CONSULTA_ADDRESS_LINE1,
  CONSULTA_ADDRESS_LINE2,
  EMAIL_CONTACT,
  WHATSAPP_NUMBER,
  COLEGIADO_NUM,
  LINKEDIN_URL,
  whatsappUrl,
} from "@/lib/config";
import { CIUDADES, NOMBRE_CIUDAD, rutaDe, type Lang } from "@/lib/i18n";

const COPY = {
  es: {
    rotulo: "MED. FÍSICA Y REHABILITACIÓN · DAÑO CORPORAL",
    intro: "Consulta en Valencia. Informes periciales con visión completa del daño corporal.",
    colegiada: "Colegiada nº",
    contacto: "Contacto",
    consulta: "Consulta",
    donde: "Dónde atiendo",
    navegar: "Navegar",
    legal: "Legal",
    whatsappPendiente: "WhatsApp pendiente",
    nav: [
      { href: "/#sobre", t: "Sobre mí" },
      { href: "/#servicios", t: "Servicios" },
      { href: "/calculadora-indemnizacion", t: "Calculadora" },
      { href: "/abogados", t: "Abogados" },
      { href: "/#faq", t: "FAQ" },
    ],
    legales: [
      { href: "/aviso-legal", t: "Aviso legal" },
      { href: "/politica-de-privacidad", t: "Privacidad" },
      { href: "/politica-de-cookies", t: "Cookies" },
      { href: "/terminos-y-condiciones", t: "Términos" },
    ],
  },
  en: {
    rotulo: "PHYSICAL MEDICINE & REHABILITATION · BODILY INJURY",
    intro: "Based in Valencia. Medico-legal reports with a complete clinical view of the injury.",
    colegiada: "Medical licence no.",
    contacto: "Contact",
    consulta: "Practice",
    donde: "Where I work",
    navegar: "Navigate",
    legal: "Legal",
    whatsappPendiente: "WhatsApp pending",
    nav: [
      { href: "/en#sobre", t: "About" },
      { href: "/en#servicios", t: "Services" },
      { href: "/en/compensation-calculator", t: "Calculator" },
      { href: "/en/for-lawyers", t: "Lawyers" },
      { href: "/en#faq", t: "FAQ" },
    ],
    legales: [
      { href: "/aviso-legal", t: "Legal notice (ES)" },
      { href: "/politica-de-privacidad", t: "Privacy (ES)" },
      { href: "/politica-de-cookies", t: "Cookies (ES)" },
      { href: "/terminos-y-condiciones", t: "Terms (ES)" },
    ],
  },
} satisfies Record<Lang, unknown>;

export function Footer({ lang = "es" }: { lang?: Lang }) {
  const c = COPY[lang];

  return (
    <footer className="bg-ink text-[#E8E4DB]">
      <div className="wrap pt-16 pb-10 md:pt-[72px] md:pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr_1fr] gap-10 lg:gap-12">
          <div>
            <div className="font-serif text-[22px] text-white">
              Clara Vidal Millet
            </div>
            <div
              className="font-mono text-[10px] tracking-[0.08em] mt-1"
              style={{ color: "var(--on-dark-muted)" }}
            >
              {c.rotulo}
            </div>
            <p
              className="text-[13px] mt-[22px] max-w-[300px] leading-[1.6]"
              style={{ color: "#B8C0CE" }}
            >
              {c.intro}
            </p>
            <div
              className="font-mono text-[11px] mt-6 tracking-[0.06em]"
              style={{ color: "var(--on-dark-muted)" }}
            >
              {c.colegiada} {COLEGIADO_NUM}
            </div>
          </div>

          <FooterCol heading={c.contacto}>
            <FooterLink href={`mailto:${EMAIL_CONTACT}`}>{EMAIL_CONTACT}</FooterLink>
            {WHATSAPP_NUMBER ? (
              <FooterLink href={whatsappUrl()}>WhatsApp</FooterLink>
            ) : (
              <FooterLink href="#">
                <Verify onDark>{c.whatsappPendiente}</Verify>
              </FooterLink>
            )}
          </FooterCol>

          <FooterCol heading={c.consulta}>
            <FooterText>
              {CONSULTA_ADDRESS_LINE1}
              <br />
              {CONSULTA_ADDRESS_LINE2}
            </FooterText>
          </FooterCol>

          <FooterCol heading={c.donde}>
            {CIUDADES.map((ciudad) => (
              <FooterLink key={ciudad} href={rutaDe(ciudad, lang)}>
                {NOMBRE_CIUDAD[ciudad]}
              </FooterLink>
            ))}
          </FooterCol>

          <div className="flex flex-col gap-8">
            <FooterCol heading={c.navegar}>
              {c.nav.map((n) => (
                <FooterLink key={n.href} href={n.href}>
                  {n.t}
                </FooterLink>
              ))}
            </FooterCol>
            <FooterCol heading={c.legal}>
              {c.legales.map((n) => (
                <FooterLink key={n.href} href={n.href}>
                  {n.t}
                </FooterLink>
              ))}
              <FooterLink href={LINKEDIN_URL}>LinkedIn ↗</FooterLink>
            </FooterCol>
          </div>
        </div>

        <div
          className="mt-12 md:mt-14 pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row justify-between gap-3 text-xs"
          style={{ color: "var(--on-dark-muted)" }}
        >
          <div className="font-mono tracking-[0.06em]">
            © 2026 · CLARA VIDAL MILLET
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  heading,
  children,
}: {
  heading: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2.5">
      <div
        className="font-mono text-xs tracking-[0.12em] uppercase mb-2"
        style={{ color: "var(--on-dark-muted)" }}
      >
        {heading}
      </div>
      {children}
    </div>
  );
}

function FooterLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  const isHttp = href.startsWith("http");
  const isExternal = isHttp || href.startsWith("mailto:") || href.startsWith("tel:");
  const cls = "text-sm hover:text-white transition-colors";
  if (isExternal) {
    return (
      <a
        href={href}
        className={cls}
        style={{ color: "#E8E4DB" }}
        target={isHttp ? "_blank" : undefined}
        rel={isHttp ? "noopener noreferrer" : undefined}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} style={{ color: "#E8E4DB" }}>
      {children}
    </Link>
  );
}

function FooterText({ children }: { children: React.ReactNode }) {
  return (
    <div className="text-sm" style={{ color: "#B8C0CE" }}>
      {children}
    </div>
  );
}
