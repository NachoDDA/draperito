import { faqCalculadoraSchemaEntities, faqSchemaEntities } from "@/lib/faq";
import {
  COLEGIADO_NUM,
  CONSULTA_ADDRESS_LINE1,
  CONSULTA_ADDRESS_LINE2,
  LINKEDIN_URL,
  PORTRAIT_IMAGE,
  SITE_URL,
  WHATSAPP_NUMBER,
} from "@/lib/config";

const BUSINESS_ID = `${SITE_URL}/#business`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const FAQ_ID = `${SITE_URL}/#faq`;

function telephoneE164(): string {
  return `+${WHATSAPP_NUMBER}`;
}

function postalCode(): string {
  return CONSULTA_ADDRESS_LINE2.match(/\d{5}/)?.[0] ?? "46004";
}

function sharedAddress() {
  return {
    "@type": "PostalAddress" as const,
    streetAddress: CONSULTA_ADDRESS_LINE1,
    addressLocality: "Valencia",
    postalCode: postalCode(),
    addressCountry: "ES",
  };
}

function medicalBusinessBase() {
  return {
    "@type": "MedicalBusiness" as const,
    "@id": BUSINESS_ID,
    name: "Dra. Clara Vidal Millet",
    url: SITE_URL,
    image: `${SITE_URL}${PORTRAIT_IMAGE}`,
    description:
      "Perito médico en Valencia. Valoración pericial del daño corporal con visión clínica completa.",
    medicalSpecialty: "https://schema.org/PhysicalMedicine",
    areaServed: { "@type": "City" as const, name: "Valencia" },
    address: sharedAddress(),
    telephone: telephoneE164(),
    sameAs: [LINKEDIN_URL],
    identifier: {
      "@type": "PropertyValue" as const,
      name: "Número de colegiado",
      value: COLEGIADO_NUM,
    },
  };
}

export function homeJsonLdGraph() {
  const faqEntities = faqSchemaEntities().map(({ question, answer }) => ({
    "@type": "Question" as const,
    name: question,
    acceptedAnswer: {
      "@type": "Answer" as const,
      text: answer,
    },
  }));

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_URL,
        name: "Dra. Clara Vidal Millet",
        description:
          "Perito médico en Valencia. Valoración pericial del daño corporal.",
        inLanguage: "es-ES",
        publisher: { "@id": BUSINESS_ID },
      },
      medicalBusinessBase(),
      {
        "@type": "FAQPage",
        "@id": FAQ_ID,
        url: `${SITE_URL}/#faq`,
        mainEntity: faqEntities,
      },
    ],
  };
}

export function abogadosJsonLdGraph() {
  const pageUrl = `${SITE_URL}/abogados`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      medicalBusinessBase(),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Inicio",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Para abogados",
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "ProfessionalService",
        "@id": `${pageUrl}#service`,
        name: "Peritaje médico para abogados y despachos",
        url: pageUrl,
        provider: { "@id": BUSINESS_ID },
        areaServed: { "@type": "City", name: "Comunidad Valenciana" },
        description:
          "Informes de peritaje médico, revisión de informes adversos y ratificación judicial del daño corporal para abogados, despachos y aseguradoras.",
        serviceType: "Informe pericial médico y ratificación judicial",
      },
    ],
  };
}

export function calculadoraJsonLdGraph() {
  const pageUrl = `${SITE_URL}/calculadora-indemnizacion`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      medicalBusinessBase(),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Inicio",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Calculadora de indemnización",
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "WebApplication",
        "@id": `${pageUrl}#app`,
        name: "Calculadora de indemnización por accidente de tráfico",
        url: pageUrl,
        applicationCategory: "HealthApplication",
        operatingSystem: "Web",
        isAccessibleForFree: true,
        provider: { "@id": BUSINESS_ID },
        description:
          "Estimación orientativa de la indemnización por accidente de tráfico según el baremo de la Ley 35/2015, con las modificaciones de la Ley 5/2025. Devuelve una horquilla, no una cifra vinculante: los puntos de secuela los fija una valoración médica.",
        offers: {
          "@type": "Offer",
          price: 0,
          priceCurrency: "EUR",
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: faqCalculadoraSchemaEntities().map(({ question, answer }) => ({
          "@type": "Question" as const,
          name: question,
          acceptedAnswer: { "@type": "Answer" as const, text: answer },
        })),
      },
    ],
  };
}
