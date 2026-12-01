import type { Metadata } from "next";
import { LLM_ALTERNATE_TYPES, SITE_URL } from "@/lib/config";
import { alternativasHreflang } from "@/lib/i18n";
import { homeJsonLdGraph } from "@/lib/schema";
import { HeroImagePreload } from "@/components/seo/HeroImagePreload";
import { JsonLd } from "@/components/seo/JsonLd";
import { Header } from "@/components/shared/Header";
import { Footer } from "@/components/shared/Footer";
import { FloatingActions } from "@/components/shared/FloatingActions";
import { Hero } from "@/components/home/Hero";
import { LawyerBanner } from "@/components/home/LawyerBanner";
import { Situations } from "@/components/home/Situations";
import { CalculadoraSection } from "@/components/calculadora/CalculadoraSection";
import { HowIWork } from "@/components/home/HowIWork";
import { AboutClara } from "@/components/home/AboutClara";
import { Trayectoria } from "@/components/home/Trayectoria";
import { FAQ } from "@/components/home/FAQ";
import { FinalCTA } from "@/components/home/FinalCTA";

export const metadata: Metadata = {
  title: "Perito médico en Valencia — Valoración del daño corporal",
  description:
    "Valoración pericial del daño corporal en Valencia. Médico especialista en Medicina Física y Rehabilitación. Informes periciales con visión clínica completa.",
  alternates: {
    canonical: "/",
    types: LLM_ALTERNATE_TYPES,
    ...alternativasHreflang("home", SITE_URL),
  },
};

export default function HomePage() {
  return (
    <>
      <HeroImagePreload />
      <Header active="home" lang="es" ruta="home" />
      <main>
        <Hero />
        <LawyerBanner />
        <Situations />
        <CalculadoraSection numero="02" idPrefijo="home" />
        <HowIWork />
        <AboutClara />
        <Trayectoria />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <FloatingActions />
      <JsonLd data={homeJsonLdGraph()} />
    </>
  );
}
