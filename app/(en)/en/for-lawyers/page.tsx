import type { Metadata } from "next";
import { SITE_URL } from "@/lib/config";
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
  title: "For solicitors and firms — medico-legal reports with court testimony",
  description:
    "Medical expert witness for solicitors, firms and insurers in Spain. Complete clinical view of bodily injury, delivery in under 3 weeks, testimony across the Valencian Community.",
  alternates: {
    canonical: "/en/for-lawyers",
    ...alternativasHreflang("abogados", SITE_URL),
  },
};

export default function EnLawyersPage() {
  return (
    <>
      <Header active="abogados" lang="en" ruta="abogados" />
      <main>
        <Breadcrumb actual="For lawyers" lang="en" />
        <AbogadosHero lang="en" />
        <WhyClara lang="en" />
        <Fees lang="en" />
        <StartCollab lang="en" />
      </main>
      <Footer lang="en" />
      <FloatingActions lang="en" />
      <JsonLd data={abogadosJsonLdGraph("en")} />
    </>
  );
}
