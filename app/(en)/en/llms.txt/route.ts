// English llms.txt index, following the llms.txt convention (https://llmstxt.org).
//
// Mirrors /llms.txt for the English side of the site. Keep both in sync when
// page content changes — the duplication is deliberate, the content is stable.

export const dynamic = "force-static";

const content = `# Dr Clara Vidal Millet — medical expert witness in Spain

> Last updated: 2026-12-01

> También disponible en español: https://draperito.com/llms.txt

> English-speaking medical expert witness based in Valencia, Spain. Bodily injury assessment with a complete clinical view, from the initial injury through to the final sequela. Consultant in Physical Medicine and Rehabilitation, certified in Bodily Injury Assessment by the Official College of Physicians of Valencia. Medical licence no. 462875302.

Core services:
- Initial questions by WhatsApp (free)
- Medico-legal assessment by video consultation (€50, 20 min)
- Written medico-legal report (from €500)
- Expert testimony in court (€300)
- Review of third-party expert reports (from €100)
- Free professional meeting for solicitors and firms

## Main pages

- [Home](https://draperito.com/en): who she is, four common situations, compensation calculator, the four service levels, FAQ.
- [Compensation calculator](https://draperito.com/en/compensation-calculator): free tool estimating an indicative RANGE under the Spanish scale (Ley 35/2015 and Ley 5/2025). Runs in the browser, collects no data.
- [Calculator (llms.txt)](https://draperito.com/calculadora-indemnizacion/llms.txt): what it calculates, what it does not, and its stated limitations.
- [For lawyers](https://draperito.com/en/for-lawyers): technical detail, service commitments and fees for firms and insurers.

## Areas covered

Video assessment from anywhere in Spain; in-person examination and court testimony in these areas.

- [Medical expert witness in Valencia](https://draperito.com/en/medical-expert-valencia): in-person practice at C/ Cirilo Amorós, 57. Testimony at the Valencia courts with no surcharge.
- [Medical expert witness in Alzira](https://draperito.com/en/medical-expert-alzira): practice on Av. Luis Suñer. Consultant at Hospital de la Ribera; testimony at the Alzira courts with no surcharge.
- [Medical expert witness in Alicante](https://draperito.com/en/medical-expert-alicante): practice on Carrer Alemania, 36, covering Elche, Benidorm and Dénia. Assessment and reports in English, for the large expatriate community.
- [Medical expert witness in Madrid](https://draperito.com/en/medical-expert-madrid): practice on Calle José Ortega y Gasset, 60. Trained at Hospital Gregorio Marañón.
- [Medical expert witness in Murcia](https://draperito.com/en/medical-expert-murcia): practice on Calle Periodista Nicolás Ortega Pagán, 4, covering Cartagena. Assessment and reports in English.

## For English speakers injured in Spain

The Spanish compensation scale applies to foreign residents and visitors exactly as it does to Spanish nationals, and so does the right to an independent medical assessment. Consultations, reports and correspondence are available in English; the version filed with the court is in Spanish, as the procedure requires.

## Background

Consultant in Physical Medicine and Rehabilitation. Clinical path: trauma on-call shifts (acute phase), rehabilitation clinic (clinical course), pain unit (pain and sequelae), stabilisation. That complete view — from initial injury to final sequela — is what makes a report hold up in court. Member of SERMEF, SED and SERI.

- Degree in Medicine and Surgery, University of Valencia.
- Specialist training in Physical Medicine and Rehabilitation, Hospital Gregorio Marañón, Madrid.
- Consultant at Hospital de la Ribera (Musculoskeletal Rehabilitation Unit and Pain Unit).
- Certified in Bodily Injury Assessment, Official College of Physicians of Valencia.
- Master's in Bodily Injury Assessment and Judicial Expert Witness practice.
- Author of numerous articles in peer-reviewed journals.

## Applicable legislation

- Ley 35/2015 — the valuation system for bodily injury in road traffic accidents.
- Ley 5/2025, of 24 July — in force since 26/07/2025. Transposes Directive (EU) 2021/2118 and amends annex tables: the income used for loss of earnings can never fall below the Spanish minimum wage (arts. 83 and 128).
- Annual update of amounts by DGSFP resolution (2026: +2.9% over 2025).
- RDL 8/2015 — Spanish Social Security Act, scale applied by analogy to workplace accidents.
- Article 9 GDPR — processing of health data (special category).
- Ley 41/2002 — patient autonomy and medical records.

## Note on legal documents

The legal notice, privacy policy, cookie policy and terms are published in Spanish only. They are the binding versions; no English translation is offered precisely so that no discrepancy can arise between them.

- [Legal notice](https://draperito.com/aviso-legal)
- [Privacy policy](https://draperito.com/politica-de-privacidad): processing of health data (art. 9 GDPR)
- [Cookie policy](https://draperito.com/politica-de-cookies)
- [Terms and conditions](https://draperito.com/terminos-y-condiciones)

## Contact

- Email: clara@draperito.com
- WhatsApp: +34 696 782 485
- Practice address: C/ Cirilo Amorós, 57, 46004 Valencia, Spain
- LinkedIn: https://www.linkedin.com/in/claravidalmillet/
- Book online (€50 assessment): https://cal.eu/clara-vidal-millet-ym8li5/valoracion
- Book online (free professional meeting, lawyers): https://cal.eu/clara-vidal-millet-ym8li5/despachos

## Optional

- [llms-full.txt](https://draperito.com/llms-full.txt): full content of every page in markdown (Spanish).
- [Sitemap XML](https://draperito.com/sitemap.xml)
`;

export async function GET() {
  return new Response(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, must-revalidate",
    },
  });
}
