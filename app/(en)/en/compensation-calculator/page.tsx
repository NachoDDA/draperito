import type { Metadata } from "next";
import { SITE_URL } from "@/lib/config";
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
  title: "Spanish accident compensation calculator 2026",
  description:
    "Work out an indicative range for your compensation under the Spanish scale (Ley 35/2015 and Ley 5/2025). Free, in English, and calculated entirely in your browser.",
  alternates: {
    canonical: "/en/compensation-calculator",
    ...alternativasHreflang("calculadora", SITE_URL),
  },
};

export default function EnCalculatorPage() {
  return (
    <>
      <Header active="calculadora" lang="en" ruta="calculadora" />
      <main>
        <Breadcrumb actual="Compensation calculator" lang="en" />
        <CalculadoraSection
          comoTitulo="h1"
          encuadre="Road traffic accident · scale in force"
          idPrefijo="page-en"
          lang="en"
        />
        <MarcoLegal lang="en" />
        <Documentacion lang="en" />
        <FaqCalculadora lang="en" />
      </main>
      <Footer lang="en" />
      <FloatingActions lang="en" />
      <JsonLd data={calculadoraJsonLdGraph("en")} />
    </>
  );
}
