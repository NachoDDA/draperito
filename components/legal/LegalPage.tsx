import type { ReactNode } from "react";
import { Header } from "@/components/shared/Header";
import { Footer } from "@/components/shared/Footer";
import { FloatingActions } from "@/components/shared/FloatingActions";

type Props = {
  title: string;
  subtitle?: string;
  updated?: string;
  children: ReactNode;
};

/**
 * Shared layout for all legal pages (aviso, privacidad, cookies, términos).
 * Renders the standard chrome + a narrow, readable text column.
 */
export function LegalPage({ title, subtitle, updated, children }: Props) {
  return (
    <>
      <Header />
      <main className="border-b border-line">
        <div className="wrap py-14 md:py-20">
          <div className="max-w-[720px] mx-auto">
            <div className="eyebrow mb-3.5">Información legal</div>
            <h1
              className="font-serif"
              style={{
                fontSize: "clamp(32px, 4.8vw, 48px)",
                lineHeight: 1.1,
                letterSpacing: "-0.02em",
                color: "var(--ink)",
              }}
            >
              {title}
            </h1>
            {subtitle && (
              <p className="text-mute text-base md:text-[17px] mt-5 leading-[1.55] max-w-[640px]">
                {subtitle}
              </p>
            )}
            {updated && (
              <div className="font-mono text-[11px] mt-6 tracking-[0.06em] text-mute">
                ÚLTIMA ACTUALIZACIÓN: {updated.toUpperCase()}
              </div>
            )}
            <hr className="my-10 md:my-12 border-line" />
            <article className="legal-prose">{children}</article>
          </div>
        </div>
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
