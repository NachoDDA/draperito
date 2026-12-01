import type { Metadata } from "next";
import { SITE_URL } from "@/lib/config";
import { alternativasHreflang } from "@/lib/i18n";
import { LOCALIZACIONES } from "@/lib/localizaciones";
import { localizacionJsonLdGraph } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { Header } from "@/components/shared/Header";
import { Footer } from "@/components/shared/Footer";
import { FloatingActions } from "@/components/shared/FloatingActions";
import { LocalizacionPage } from "@/components/localizacion/LocalizacionPage";

const CIUDAD = "alicante" as const;
const LANG = "en" as const;
const t = LOCALIZACIONES[CIUDAD].copy[LANG];

export const metadata: Metadata = {
  title: t.metaTitulo,
  description: t.metaDescripcion,
  alternates: {
    canonical: "/en/medical-expert-alicante",
    ...alternativasHreflang(CIUDAD, SITE_URL),
  },
};

export default function Pagina() {
  return (
    <>
      <Header lang={LANG} ruta={CIUDAD} />
      <main>
        <LocalizacionPage ciudad={CIUDAD} lang={LANG} />
      </main>
      <Footer lang={LANG} />
      <FloatingActions lang={LANG} />
      <JsonLd data={localizacionJsonLdGraph(CIUDAD, LANG)} />
    </>
  );
}
