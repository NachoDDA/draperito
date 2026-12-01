import type { Metadata } from "next";
import { LLM_ALTERNATE_ABOGADOS_TYPES, SITE_URL } from "@/lib/config";
import { alternativasHreflang } from "@/lib/i18n";
import { abogadosJsonLdGraph } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { Header } from "@/components/shared/Header";
import { Footer } from "@/components/shared/Footer";
import { FloatingActions } from "@/components/shared/FloatingActions";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { AbogadosHero } from "@/components/abogados/Hero";
import { WhyClara } from "@/components/abogados/WhyClara";
import { Fees } from "@/components/abogados/Fees";
import { StartCollab } from "@/components/abogados/StartCollab";

export const metadata: Metadata = {
  title: "Para abogados y despachos — Peritaje médico con defensa en sala",
  description:
    "Perito médico para abogados, despachos y aseguradoras en Valencia. Visión clínica completa del daño corporal, entrega en < 3 semanas, ratificación en Comunidad Valenciana.",
  alternates: {
    canonical: "/abogados",
    types: LLM_ALTERNATE_ABOGADOS_TYPES,
    ...alternativasHreflang("abogados", SITE_URL),
  },
};

export default function AbogadosPage() {
  return (
    <>
      <Header active="abogados" lang="es" ruta="abogados" />
      <main>
        <Breadcrumb actual="Para abogados" lang="es" />
        <AbogadosHero />
        <WhyClara />
        <Fees />
        <StartCollab />
      </main>
      <Footer />
      <FloatingActions />
      <JsonLd data={abogadosJsonLdGraph()} />
    </>
  );
}
