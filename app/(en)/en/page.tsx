import type { Metadata } from "next";
import { SITE_URL } from "@/lib/config";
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
  title: "Medical expert witness in Valencia — bodily injury assessment",
  description:
    "English-speaking medical expert witness in Spain. Bodily injury assessment by a consultant in Physical Medicine and Rehabilitation. Reports and court testimony in Valencia, Alzira, Alicante, Madrid and Murcia.",
  alternates: {
    canonical: "/en",
    ...alternativasHreflang("home", SITE_URL),
  },
};

export default function EnHomePage() {
  return (
    <>
      <HeroImagePreload />
      <Header active="home" lang="en" ruta="home" />
      <main>
        <Hero lang="en" />
        <LawyerBanner lang="en" />
        <Situations lang="en" />
        <CalculadoraSection numero="02" idPrefijo="home-en" lang="en" />
        <HowIWork lang="en" />
        <AboutClara lang="en" />
        <Trayectoria lang="en" />
        <FAQ lang="en" />
        <FinalCTA lang="en" />
      </main>
      <Footer lang="en" />
      <FloatingActions lang="en" />
      <JsonLd data={homeJsonLdGraph("en")} />
    </>
  );
}
