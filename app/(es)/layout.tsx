import type { Metadata } from "next";
import { CookieBanner } from "@/components/shared/CookieBanner";
import { FUENTES } from "../fuentes";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://draperito.com"),
  title: {
    default: "Dra. Clara Vidal Millet · Perito médico en Valencia",
    template: "%s · Dra. Clara Vidal Millet",
  },
  description: "Perito médico en Valencia. Valoración pericial del daño corporal con visión clínica completa, desde la lesión inicial hasta la secuela definitiva.",
  openGraph: {
    type: "website",
    locale: "es_ES",
    siteName: "Dra. Clara Vidal Millet",
    title: "Dra. Clara Vidal Millet · Perito médico en Valencia",
    description: "Valoración pericial del daño corporal. Médico especialista en Medicina Física y Rehabilitación.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dra. Clara Vidal Millet · Perito médico en Valencia",
    description: "Valoración pericial del daño corporal. Médico especialista en Medicina Física y Rehabilitación.",
  },
  // alternates.types vive en cada página (no aquí): Next.js reemplaza el
  // objeto `alternates` por página en vez de fusionar sus campos.
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={FUENTES}>
      <body>
        {children}
        <CookieBanner lang="es" />
      </body>
    </html>
  );
}
