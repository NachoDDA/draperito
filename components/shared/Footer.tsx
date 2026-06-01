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

export function Footer() {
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
              MED. FÍSICA Y REHABILITACIÓN · DAÑO CORPORAL
            </div>
            <p className="text-[13px] mt-[22px] max-w-[300px] leading-[1.6]" style={{ color: "#B8C0CE" }}>
              Consulta en Valencia. Informes periciales con visión completa del
              daño corporal.
            </p>
            <div
              className="font-mono text-[11px] mt-6 tracking-[0.06em]"
              style={{ color: "var(--on-dark-muted)" }}
            >
              Colegiada nº {COLEGIADO_NUM}
            </div>
          </div>

          <FooterCol heading="Contacto">
            <FooterLink href={`mailto:${EMAIL_CONTACT}`}>{EMAIL_CONTACT}</FooterLink>
            {WHATSAPP_NUMBER ? (
              <FooterLink href={whatsappUrl()}>WhatsApp</FooterLink>
            ) : (
              <FooterLink href="#">
                <Verify onDark>WhatsApp pendiente</Verify>
              </FooterLink>
            )}
          </FooterCol>

          <FooterCol heading="Consulta">
            <FooterText>
              {CONSULTA_ADDRESS_LINE1}
              <br />
              {CONSULTA_ADDRESS_LINE2}
            </FooterText>
          </FooterCol>

          <FooterCol heading="Navegar">
            <FooterLink href="/#sobre">Sobre mí</FooterLink>
            <FooterLink href="/#servicios">Servicios</FooterLink>
            <FooterLink href="/abogados">Abogados</FooterLink>
            <FooterLink href="/#faq">FAQ</FooterLink>
          </FooterCol>

          <FooterCol heading="Legal">
            <FooterLink href="/aviso-legal">Aviso legal</FooterLink>
            <FooterLink href="/politica-de-privacidad">Privacidad</FooterLink>
            <FooterLink href="/politica-de-cookies">Cookies</FooterLink>
            <FooterLink href="/terminos-y-condiciones">Términos</FooterLink>
            <FooterLink href={LINKEDIN_URL}>LinkedIn ↗</FooterLink>
          </FooterCol>
        </div>

        <div
          className="mt-12 md:mt-14 pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row justify-between gap-3 text-xs"
          style={{ color: "var(--on-dark-muted)" }}
        >
          <div className="font-mono tracking-[0.06em]">© 2026 · CLARA VIDAL MILLET</div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ heading, children }: { heading: string; children: React.ReactNode }) {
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

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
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
  return <Link href={href} className={cls} style={{ color: "#E8E4DB" }}>{children}</Link>;
}

function FooterText({ children }: { children: React.ReactNode }) {
  return <div className="text-sm" style={{ color: "#B8C0CE" }}>{children}</div>;
}
