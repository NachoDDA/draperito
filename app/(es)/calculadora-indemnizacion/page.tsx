import type { Metadata } from "next";
import { LLM_ALTERNATE_CALCULADORA_TYPES, SITE_URL } from "@/lib/config";
import { alternativasHreflang } from "@/lib/i18n";
import { calculadoraJsonLdGraph } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { Header } from "@/components/shared/Header";
import { Footer } from "@/components/shared/Footer";
import { FloatingActions } from "@/components/shared/FloatingActions";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { CalculadoraSection } from "@/components/calculadora/CalculadoraSection";
import { MarcoLegal } from "@/components/calculadora/MarcoLegal";
import { Documentacion } from "@/components/calculadora/Documentacion";
import { FaqCalculadora } from "@/components/calculadora/FaqCalculadora";

export const metadata: Metadata = {
  title: "Calculadora de indemnización por accidente de tráfico 2026",
  description:
    "Calcula gratis una horquilla orientativa de tu indemnización según el baremo de la Ley 35/2015 y la Ley 5/2025. Sin dejar tus datos: el cálculo se hace en tu navegador.",
  alternates: {
    canonical: "/calculadora-indemnizacion",
    types: LLM_ALTERNATE_CALCULADORA_TYPES,
    ...alternativasHreflang("calculadora", SITE_URL),
  },
};

export default function CalculadoraPage() {
  return (
    <>
      <Header active="calculadora" lang="es" ruta="calculadora" />
      <main>
        <Breadcrumb actual="Calculadora de indemnización" lang="es" />
        <CalculadoraSection
          comoTitulo="h1"
          encuadre="Accidente de tráfico · Baremo vigente"
          idPrefijo="pagina"
        />
        <MarcoLegal />
        <Documentacion />
        <FaqCalculadora />
      </main>
      <Footer />
      <FloatingActions />
      <JsonLd data={calculadoraJsonLdGraph()} />
    </>
  );
}
