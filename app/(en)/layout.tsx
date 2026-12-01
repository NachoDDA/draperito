import type { Metadata } from "next";
import { CookieBanner } from "@/components/shared/CookieBanner";
import { FUENTES } from "../fuentes";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://draperito.com"),
  title: {
    default: "Dr Clara Vidal Millet · Medical expert witness in Spain",
    template: "%s · Dra. Clara Vidal Millet",
  },
  description: "English-speaking medical expert witness in Valencia, Spain. Bodily injury assessment with a complete clinical view, from the initial injury through to the final sequela.",
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: "Dra. Clara Vidal Millet",
    title: "Dr Clara Vidal Millet · Medical expert witness in Spain",
    description: "Bodily injury assessment. Consultant in Physical Medicine and Rehabilitation.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dr Clara Vidal Millet · Medical expert witness in Spain",
    description: "Bodily injury assessment. Consultant in Physical Medicine and Rehabilitation.",
  },
  // alternates.types vive en cada página (no aquí): Next.js reemplaza el
  // objeto `alternates` por página en vez de fusionar sus campos.
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={FUENTES}>
      <body>
        {children}
        <CookieBanner lang="en" />
      </body>
    </html>
  );
}
