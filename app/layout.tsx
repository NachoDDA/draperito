import type { Metadata } from "next";
import { Newsreader, Public_Sans, JetBrains_Mono } from "next/font/google";
import { CookieBanner } from "@/components/shared/CookieBanner";
import "./globals.css";

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://draperito.com"),
  title: {
    default: "Dra. Clara Vidal Millet · Perito médico en Valencia",
    template: "%s · Dra. Clara Vidal Millet",
  },
  description:
    "Perito médico en Valencia. Valoración pericial del daño corporal con visión clínica completa, desde la lesión inicial hasta la secuela definitiva.",
  openGraph: {
    type: "website",
    locale: "es_ES",
    siteName: "Dra. Clara Vidal Millet",
    title: "Dra. Clara Vidal Millet · Perito médico en Valencia",
    description:
      "Valoración pericial del daño corporal. Médico especialista en Medicina Física y Rehabilitación.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${newsreader.variable} ${publicSans.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        {children}
        <CookieBanner />
      </body>
    </html>
  );
}
