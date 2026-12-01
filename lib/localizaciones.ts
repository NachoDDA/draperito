// Contenido de las páginas de localización.
//
// Cada ciudad tiene texto PROPIO, no una plantilla con el topónimo cambiado.
// Google penaliza las páginas-puerta (doorway pages) y, en una web sanitaria,
// cuatro páginas casi idénticas también erosionan la credibilidad profesional.
// El gancho local de cada una es real: la consulta en Valencia, la comunidad
// británica en Alicante y Murcia, la residencia de Clara en el Gregorio
// Marañón para Madrid.

import type { Ciudad, Lang } from "@/lib/i18n";

export type Direccion = {
  /** null cuando todavía no se ha confirmado: se pinta como VERIFICAR. */
  linea1: string | null;
  linea2: string | null;
};

type ContenidoCiudad = {
  /** Provincia o comunidad, para el schema y los textos. */
  region: string;
  direccion: Direccion;
  /** Órganos judiciales donde puede ratificar. */
  juzgados: string;
  copy: Record<
    Lang,
    {
      titulo: string;
      metaTitulo: string;
      metaDescripcion: string;
      lead: string;
      /** Dos o tres párrafos propios de la ciudad. */
      parrafos: string[];
      /** Tres puntos concretos de cómo trabaja allí. */
      comoTrabajo: { t: string; d: string }[];
    }
  >;
};

export const LOCALIZACIONES: Record<Ciudad, ContenidoCiudad> = {
  valencia: {
    region: "Comunidad Valenciana",
    direccion: { linea1: "C/ Cirilo Amorós, 57", linea2: "46004 Valencia" },
    juzgados: "Juzgados de Valencia y Audiencia Provincial de Valencia",
    copy: {
      es: {
        titulo: "Perito médico en Valencia",
        metaTitulo: "Perito médico en Valencia — Valoración del daño corporal",
        metaDescripcion:
          "Perito médico en Valencia, con consulta en C/ Cirilo Amorós. Valoración del daño corporal por especialista en Medicina Física y Rehabilitación. Informes periciales y ratificación judicial.",
        lead: "Consulta presencial en el centro de Valencia, con exploración física completa y ratificación en los juzgados de la ciudad.",
        parrafos: [
          "Valencia es donde paso consulta y donde está el grueso de mi trabajo pericial. Eso significa que puedo explorarte en persona, que es la diferencia entre medir una limitación y creerse lo que pone en un informe anterior.",
          "Trabajo además como médico adjunto en el Hospital de la Ribera, en la Unidad de Musculoesquelético de Rehabilitación y en la Unidad de Dolor. Esa práctica clínica diaria en la provincia es lo que sostiene técnicamente los informes: las escalas que aplico son las mismas que uso con mis pacientes.",
          "Para los despachos de Valencia la ratificación no supone desplazamiento ni coste añadido, y los plazos de entrega son los más cortos de todas las provincias en las que trabajo.",
        ],
        comoTrabajo: [
          { t: "Exploración presencial", d: "En consulta, con las pruebas funcionales y las escalas que exige una valoración defendible." },
          { t: "Ratificación sin desplazamiento", d: "Los juzgados de Valencia están incluidos en los honorarios de ratificación, sin suplementos." },
          { t: "Plazos más cortos", d: "Al no mediar desplazamientos, los informes de Valencia son los que antes salen." },
        ],
      },
      en: {
        titulo: "Medical expert witness in Valencia",
        metaTitulo: "Medical expert witness in Valencia — bodily injury assessment",
        metaDescripcion:
          "English-speaking medical expert witness in Valencia, with a practice on C/ Cirilo Amorós. Bodily injury assessment by a consultant in Physical Medicine and Rehabilitation.",
        lead: "In-person consultation in central Valencia, with a full physical examination and testimony at the city's courts.",
        parrafos: [
          "Valencia is where I hold clinic and where most of my medico-legal work happens. It means I can examine you in person, which is the difference between measuring a limitation and taking a previous report's word for it.",
          "I also work as a consultant at Hospital de la Ribera, in the Musculoskeletal Rehabilitation Unit and the Pain Unit. That day-to-day clinical practice in the province is what gives the reports their technical footing: the scales I apply are the same ones I use with my own patients.",
          "For firms based in Valencia, testimony involves no travel and no surcharge, and turnaround times are the shortest of all the provinces I cover.",
        ],
        comoTrabajo: [
          { t: "In-person examination", d: "At the clinic, with the functional tests and scales a defensible assessment requires." },
          { t: "Testimony with no travel", d: "Valencia's courts are included in the standard testimony fee, with no supplement." },
          { t: "Fastest turnaround", d: "With no travel involved, Valencia reports are the quickest to come out." },
        ],
      },
    },
  },

  alicante: {
    region: "Comunidad Valenciana",
    direccion: { linea1: null, linea2: null },
    juzgados: "Juzgados de Alicante, Elche, Benidorm y Dénia",
    copy: {
      es: {
        titulo: "Perito médico en Alicante",
        metaTitulo: "Perito médico en Alicante — Valoración del daño corporal",
        metaDescripcion:
          "Perito médico en Alicante y provincia. Valoración del daño corporal por especialista en Medicina Física y Rehabilitación, con ratificación en los juzgados de Alicante, Elche, Benidorm y Dénia.",
        lead: "Misma comunidad autónoma, mismos plazos y ratificación incluida en toda la provincia.",
        parrafos: [
          "Alicante entra dentro de mi ámbito habitual de trabajo: es Comunidad Valenciana, así que la ratificación judicial está cubierta por los honorarios ordinarios, sin recargo por desplazamiento.",
          "La provincia tiene un volumen alto de siniestros de tráfico con víctimas extranjeras, sobre todo en la Marina Baixa y la Vega Baja. Atiendo en inglés y en castellano, y los informes se pueden emitir en cualquiera de los dos idiomas cuando el procedimiento lo requiere.",
          "La valoración inicial es telemática, lo que te ahorra el desplazamiento mientras decidimos si el caso tiene recorrido. La exploración presencial, cuando hace falta para el informe, se concierta después.",
        ],
        comoTrabajo: [
          { t: "Valoración telemática primero", d: "20 minutos por videollamada antes de que nadie se desplace a ningún sitio." },
          { t: "Ratificación incluida", d: "Alicante, Elche, Benidorm y Dénia entran en el régimen de la Comunidad Valenciana." },
          { t: "Atención en inglés", d: "Consulta e informe en inglés para lesionados de la comunidad británica de la provincia." },
        ],
      },
      en: {
        titulo: "Medical expert witness in Alicante",
        metaTitulo: "English-speaking medical expert witness in Alicante, Spain",
        metaDescripcion:
          "English-speaking medical expert witness covering Alicante, Elche, Benidorm and Dénia. Bodily injury assessment under the Spanish compensation scale, reports available in English.",
        lead: "Assessment and reports in English, for the large expatriate community across the province.",
        parrafos: [
          "If you were injured in Spain and English is your first language, the hardest part is usually not the injury: it is that every report, every insurer letter and every medical term arrives in Spanish. I assess and write in both languages.",
          "Alicante province sees a high volume of road traffic claims involving foreign residents and visitors, particularly along the Marina Baixa and the Vega Baja. The Spanish compensation scale applies to you exactly as it does to a Spanish resident, and so does your right to an independent medical assessment.",
          "Alicante is within the Valencian Community, so court testimony is covered by the standard fee with no travel surcharge. The first assessment is by video call, so nobody travels until we know the case is worth pursuing.",
        ],
        comoTrabajo: [
          { t: "Everything in English", d: "Consultation, report and correspondence in English, with the Spanish version the courts require." },
          { t: "Video assessment first", d: "20 minutes by video call before anyone travels anywhere." },
          { t: "Testimony included", d: "Alicante, Elche, Benidorm and Dénia fall under the standard Valencian Community terms." },
        ],
      },
    },
  },

  madrid: {
    region: "Comunidad de Madrid",
    direccion: { linea1: null, linea2: null },
    juzgados: "Juzgados de Madrid y Audiencia Provincial de Madrid",
    copy: {
      es: {
        titulo: "Perito médico en Madrid",
        metaTitulo: "Perito médico en Madrid — Valoración del daño corporal",
        metaDescripcion:
          "Perito médico en Madrid. Valoración del daño corporal por especialista en Medicina Física y Rehabilitación formada en el Hospital Gregorio Marañón. Informes periciales y ratificación.",
        lead: "Hice la residencia de Rehabilitación en el Gregorio Marañón. Madrid no es territorio nuevo.",
        parrafos: [
          "Me formé como especialista en Medicina Física y Rehabilitación en el Hospital Gregorio Marañón, en Madrid. Conozco los circuitos asistenciales de la comunidad, cómo se documentan las lesiones en sus hospitales y qué cabe esperar de los informes que vas a recibir.",
          "Eso importa más de lo que parece en un peritaje: buena parte del trabajo consiste en leer críticamente la documentación previa, y saber cómo se redacta en cada sistema ahorra tiempo y evita malinterpretaciones.",
          "La valoración inicial es telemática. Para la exploración presencial y la ratificación ante los juzgados de Madrid me desplazo, con los honorarios de desplazamiento acordados por escrito antes de aceptar el encargo.",
        ],
        comoTrabajo: [
          { t: "Conozco el sistema madrileño", d: "Residencia en el Gregorio Marañón: sé cómo se documenta una lesión en esos hospitales." },
          { t: "Valoración telemática", d: "La primera consulta es por videollamada, sin que tengas que moverte." },
          { t: "Desplazamiento acordado", d: "Exploración presencial y ratificación en Madrid, con el coste por escrito antes de empezar." },
        ],
      },
      en: {
        titulo: "Medical expert witness in Madrid",
        metaTitulo: "Medical expert witness in Madrid — bodily injury assessment",
        metaDescripcion:
          "Medical expert witness covering Madrid. Bodily injury assessment by a consultant in Physical Medicine and Rehabilitation trained at Hospital Gregorio Marañón.",
        lead: "I trained in Rehabilitation at Hospital Gregorio Marañón. Madrid is not new ground.",
        parrafos: [
          "I qualified as a consultant in Physical Medicine and Rehabilitation at Hospital Gregorio Marañón in Madrid. I know how care is organised across the region, how injuries get documented in its hospitals and what to expect from the reports you will be handed.",
          "That matters more than it sounds in a medico-legal case: much of the work is reading prior documentation critically, and knowing how each system writes it saves time and prevents misreadings.",
          "The first assessment is by video call. For in-person examination and for testimony before the Madrid courts I travel, with travel fees agreed in writing before I accept the instruction.",
        ],
        comoTrabajo: [
          { t: "I know the Madrid system", d: "Residency at Gregorio Marañón: I know how an injury is documented in those hospitals." },
          { t: "Video assessment", d: "The first consultation is by video call, with no need for you to travel." },
          { t: "Travel agreed upfront", d: "In-person examination and court testimony in Madrid, costed in writing beforehand." },
        ],
      },
    },
  },

  murcia: {
    region: "Región de Murcia",
    direccion: { linea1: null, linea2: null },
    juzgados: "Juzgados de Murcia y Cartagena",
    copy: {
      es: {
        titulo: "Perito médico en Murcia",
        metaTitulo: "Perito médico en Murcia — Valoración del daño corporal",
        metaDescripcion:
          "Perito médico en Murcia y Cartagena. Valoración del daño corporal por especialista en Medicina Física y Rehabilitación. Valoración telemática e informes periciales.",
        lead: "A una hora de Alicante, dentro del arco mediterráneo en el que trabajo habitualmente.",
        parrafos: [
          "Murcia queda dentro del radio en el que me muevo con normalidad por la cercanía con la provincia de Alicante, de modo que los desplazamientos para exploración o ratificación son asumibles y se presupuestan sin sorpresas.",
          "Como en la Vega Baja alicantina, aquí hay una proporción alta de lesionados extranjeros, sobre todo en la costa y en el entorno de Cartagena. Atiendo en inglés y en castellano.",
          "El primer paso siempre es la valoración telemática: 20 minutos para saber si el caso se sostiene antes de que nadie se desplace ni encargue nada.",
        ],
        comoTrabajo: [
          { t: "Cercanía real", d: "La proximidad con Alicante hace que los desplazamientos a Murcia y Cartagena sean razonables." },
          { t: "Atención en inglés", d: "Consulta e informe en inglés para la comunidad extranjera de la costa murciana." },
          { t: "Primero, viabilidad", d: "La valoración telemática determina si hay caso antes de incurrir en ningún gasto." },
        ],
      },
      en: {
        titulo: "Medical expert witness in Murcia",
        metaTitulo: "English-speaking medical expert witness in Murcia, Spain",
        metaDescripcion:
          "English-speaking medical expert witness covering Murcia and Cartagena. Bodily injury assessment under the Spanish compensation scale, reports available in English.",
        lead: "An hour from Alicante, inside the Mediterranean arc I work across routinely.",
        parrafos: [
          "Murcia sits within the radius I cover routinely thanks to its proximity to Alicante province, so travel for examination or court testimony is manageable and quoted without surprises.",
          "As on the Alicante side of the border, a high proportion of injured claimants here are foreign residents, particularly along the coast and around Cartagena. I work in English and in Spanish.",
          "The first step is always the video assessment: 20 minutes to find out whether the case holds up, before anyone travels or commissions anything.",
        ],
        comoTrabajo: [
          { t: "Genuinely close by", d: "Proximity to Alicante keeps travel to Murcia and Cartagena reasonable." },
          { t: "Everything in English", d: "Consultation and report in English for the international community on the Murcian coast." },
          { t: "Viability first", d: "The video assessment establishes whether there is a case before you spend anything." },
        ],
      },
    },
  },
};
