import type { Metadata } from "next";
import { LLM_ALTERNATE_TYPES } from "@/lib/config";
import { Header } from "@/components/shared/Header";
import { Footer } from "@/components/shared/Footer";
import { FloatingActions } from "@/components/shared/FloatingActions";
import { Hero } from "@/components/home/Hero";
import { LawyerBanner } from "@/components/home/LawyerBanner";
import { Situations } from "@/components/home/Situations";
import { HowIWork } from "@/components/home/HowIWork";
import { AboutClara } from "@/components/home/AboutClara";
import { Trayectoria } from "@/components/home/Trayectoria";
import { FAQ } from "@/components/home/FAQ";
import { FinalCTA } from "@/components/home/FinalCTA";

export const metadata: Metadata = {
  title: "Perito médico en Valencia — Valoración del daño corporal",
  description:
    "Valoración pericial del daño corporal en Valencia. Médico especialista en Medicina Física y Rehabilitación. Informes periciales con visión clínica completa.",
  alternates: { canonical: "/", types: LLM_ALTERNATE_TYPES },
};

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    name: "Dra. Clara Vidal Millet",
    description:
      "Perito médico en Valencia. Valoración pericial del daño corporal.",
    medicalSpecialty: ["PhysicalMedicineAndRehabilitation"],
    areaServed: { "@type": "City", name: "Valencia" },
    address: {
      "@type": "PostalAddress",
      streetAddress: "C/ Cirilo Amorós, 57",
      addressLocality: "Valencia",
      postalCode: "46004",
      addressCountry: "ES",
    },
    // Email intentionally omitted from structured data to reduce scraping
    // surface; the contact email is still discoverable on the page itself,
    // but isn't volunteered to every crawler that consumes JSON-LD.
    sameAs: [],
  };

  return (
    <>
      <Header active="home" />
      <main>
        <Hero />
        <LawyerBanner />
        <Situations />
        <HowIWork />
        <AboutClara />
        <Trayectoria />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <FloatingActions />
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
