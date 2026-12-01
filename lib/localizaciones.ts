// Contenido de las páginas de localización.
//
// Cada ciudad tiene texto PROPIO, no una plantilla con el topónimo cambiado.
// Google penaliza las páginas-puerta (doorway pages) y, en una web sanitaria,
// cinco páginas casi idénticas también erosionan la credibilidad profesional.
// El gancho local de cada una es real: la consulta del centro en Valencia, el
// Hospital de la Ribera en Alzira, la comunidad británica en Alicante y
// Murcia, y la residencia de Clara en el Gregorio Marañón para Madrid.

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

  alzira: {
    region: "Comunidad Valenciana",
    direccion: { linea1: "Av. Luis Suñer", linea2: "46600 Alzira, Valencia" },
    juzgados: "Juzgados de Alzira y Audiencia Provincial de Valencia",
    copy: {
      es: {
        titulo: "Perito médico en Alzira",
        metaTitulo: "Perito médico en Alzira — Valoración del daño corporal",
        metaDescripcion:
          "Perito médico en Alzira y la Ribera, con consulta en Av. Luis Suñer. Médico adjunto del Hospital de la Ribera y especialista en Medicina Física y Rehabilitación. Informes periciales y ratificación.",
        lead: "Paso consulta en Alzira y soy médico adjunto del Hospital de la Ribera. Aquí no soy una perito que viene de fuera.",
        parrafos: [
          "Alzira es, junto con Valencia, el sitio donde más horas de bata acumulo. Trabajo como médico adjunto en el Hospital de la Ribera, en la Unidad de Musculoesquelético de Rehabilitación y en la Unidad del Dolor, atendiendo precisamente a pacientes de la comarca con lesiones de columna, de hombro y de rodilla.",
          "Para un peritaje eso tiene una consecuencia práctica: conozco de primera mano cómo se documenta una lesión en los centros de la Ribera, qué pruebas se piden, cuánto tarda la rehabilitación en el área y qué significa realmente lo que aparece escrito en un alta hospitalaria de aquí. Cuando hay que leer críticamente un informe previo, eso ahorra semanas.",
          "Y para ti significa no tener que desplazarte a Valencia para que te exploren. La consulta está en la Av. Luis Suñer, la ratificación en los juzgados de Alzira no lleva recargo por desplazamiento y los plazos son los mismos que en la capital.",
        ],
        comoTrabajo: [
          { t: "Práctica clínica en la comarca", d: "Médico adjunto del Hospital de la Ribera: los pacientes de la Ribera son mi día a día, no un expediente." },
          { t: "Exploración sin ir a Valencia", d: "Consulta propia en Alzira, con las pruebas funcionales completas que exige el baremo." },
          { t: "Ratificación sin recargo", d: "Los juzgados de Alzira entran en el régimen de la Comunidad Valenciana, sin suplemento." },
        ],
      },
      en: {
        titulo: "Medical expert witness in Alzira",
        metaTitulo: "Medical expert witness in Alzira — bodily injury assessment",
        metaDescripcion:
          "English-speaking medical expert witness in Alzira and the Ribera, with a practice on Av. Luis Suñer. Consultant at Hospital de la Ribera and specialist in Physical Medicine and Rehabilitation.",
        lead: "I hold clinic in Alzira and work as a consultant at Hospital de la Ribera. Here I am not an expert brought in from elsewhere.",
        parrafos: [
          "Alzira is, along with Valencia, where most of my clinical hours happen. I work as a consultant at Hospital de la Ribera, in the Musculoskeletal Rehabilitation Unit and the Pain Unit, treating patients from this very area with spine, shoulder and knee injuries.",
          "For a medico-legal report that has a practical consequence: I know first-hand how an injury is documented in the Ribera's hospitals, which tests get ordered, how long rehabilitation takes in this area and what a discharge summary from here actually means. When prior documentation has to be read critically, that saves weeks.",
          "For you it means not having to travel to Valencia to be examined. The clinic is on Av. Luis Suñer, testimony at the Alzira courts carries no travel surcharge, and turnaround is the same as in the capital.",
        ],
        comoTrabajo: [
          { t: "Clinical practice in the area", d: "Consultant at Hospital de la Ribera: patients from the Ribera are my daily work, not a case file." },
          { t: "Examined without going to Valencia", d: "My own clinic in Alzira, with the full functional testing the Spanish scale requires." },
          { t: "Testimony with no surcharge", d: "The Alzira courts fall under the standard Valencian Community terms." },
        ],
      },
    },
  },

  alicante: {
    region: "Comunidad Valenciana",
    direccion: { linea1: "Carrer Alemania, 36", linea2: "03003 Alicante" },
    juzgados: "Juzgados de Alicante, Elche, Benidorm y Dénia",
    copy: {
      es: {
        titulo: "Perito médico en Alicante",
        metaTitulo: "Perito médico en Alicante — Valoración del daño corporal",
        metaDescripcion:
          "Perito médico en Alicante, con consulta en Carrer Alemania. Valoración del daño corporal por especialista en Medicina Física y Rehabilitación, con ratificación en los juzgados de Alicante, Elche, Benidorm y Dénia.",
        lead: "Consulta propia en Alicante, misma comunidad autónoma y ratificación incluida en toda la provincia.",
        parrafos: [
          "Alicante entra dentro de mi ámbito habitual de trabajo: es Comunidad Valenciana, así que la ratificación judicial está cubierta por los honorarios ordinarios, sin recargo por desplazamiento.",
          "La provincia tiene un volumen alto de siniestros de tráfico con víctimas extranjeras, sobre todo en la Marina Baixa y la Vega Baja. Atiendo en inglés y en castellano, y los informes se pueden emitir en cualquiera de los dos idiomas cuando el procedimiento lo requiere.",
          "La consulta está en Carrer Alemania, en Alicante capital. Si prefieres no moverte de entrada, la primera valoración puede hacerse por videollamada y dejamos la exploración presencial para cuando sepamos que el caso tiene recorrido.",
        ],
        comoTrabajo: [
          { t: "Consulta en Alicante capital", d: "Exploración presencial en Carrer Alemania, sin subir a Valencia." },
          { t: "Ratificación incluida", d: "Alicante, Elche, Benidorm y Dénia entran en el régimen de la Comunidad Valenciana." },
          { t: "Atención en inglés", d: "Consulta e informe en inglés para lesionados de la comunidad británica de la provincia." },
        ],
      },
      en: {
        titulo: "Medical expert witness in Alicante",
        metaTitulo: "English-speaking medical expert witness in Alicante, Spain",
        metaDescripcion:
          "English-speaking medical expert witness in Alicante, with a practice on Carrer Alemania, covering Elche, Benidorm and Dénia. Bodily injury assessment under the Spanish compensation scale, reports available in English.",
        lead: "A clinic in Alicante itself, with assessment and reports in English for the province's large expatriate community.",
        parrafos: [
          "If you were injured in Spain and English is your first language, the hardest part is usually not the injury: it is that every report, every insurer letter and every medical term arrives in Spanish. I assess and write in both languages.",
          "Alicante province sees a high volume of road traffic claims involving foreign residents and visitors, particularly along the Marina Baixa and the Vega Baja. The Spanish compensation scale applies to you exactly as it does to a Spanish resident, and so does your right to an independent medical assessment.",
          "The clinic is on Carrer Alemania, in Alicante itself, and the city is within the Valencian Community, so court testimony is covered by the standard fee with no travel surcharge. If you would rather not travel at first, the initial assessment can be done by video call.",
        ],
        comoTrabajo: [
          { t: "Everything in English", d: "Consultation, report and correspondence in English, with the Spanish version the courts require." },
          { t: "A clinic in Alicante", d: "In-person examination on Carrer Alemania, with no trip up to Valencia." },
          { t: "Testimony included", d: "Alicante, Elche, Benidorm and Dénia fall under the standard Valencian Community terms." },
        ],
      },
    },
  },

  madrid: {
    region: "Comunidad de Madrid",
    direccion: { linea1: "Calle José Ortega y Gasset, 60", linea2: "28006 Madrid" },
    juzgados: "Juzgados de Madrid y Audiencia Provincial de Madrid",
    copy: {
      es: {
        titulo: "Perito médico en Madrid",
        metaTitulo: "Perito médico en Madrid — Valoración del daño corporal",
        metaDescripcion:
          "Perito médico en Madrid, con consulta en Calle José Ortega y Gasset. Valoración del daño corporal por especialista en Medicina Física y Rehabilitación formada en el Hospital Gregorio Marañón.",
        lead: "Hice la residencia de Rehabilitación en el Gregorio Marañón. Madrid no es territorio nuevo.",
        parrafos: [
          "Me formé como especialista en Medicina Física y Rehabilitación en el Hospital Gregorio Marañón, en Madrid. Conozco los circuitos asistenciales de la comunidad, cómo se documentan las lesiones en sus hospitales y qué cabe esperar de los informes que vas a recibir.",
          "Eso importa más de lo que parece en un peritaje: buena parte del trabajo consiste en leer críticamente la documentación previa, y saber cómo se redacta en cada sistema ahorra tiempo y evita malinterpretaciones.",
          "La consulta está en la Calle José Ortega y Gasset, en el barrio de Salamanca. La valoración inicial puede ser telemática si te resulta más cómodo, pero ni la exploración presencial ni la ratificación ante los juzgados de Madrid dependen de que nadie se desplace desde Valencia.",
        ],
        comoTrabajo: [
          { t: "Conozco el sistema madrileño", d: "Residencia en el Gregorio Marañón: sé cómo se documenta una lesión en esos hospitales." },
          { t: "Consulta en el barrio de Salamanca", d: "Exploración presencial en Ortega y Gasset, sin esperar a que cuadre un viaje." },
          { t: "Ratificación en Madrid", d: "Comparecencia ante los juzgados de Madrid y la Audiencia Provincial." },
        ],
      },
      en: {
        titulo: "Medical expert witness in Madrid",
        metaTitulo: "Medical expert witness in Madrid — bodily injury assessment",
        metaDescripcion:
          "Medical expert witness in Madrid, with a practice on Calle José Ortega y Gasset. Bodily injury assessment by a consultant in Physical Medicine and Rehabilitation trained at Hospital Gregorio Marañón.",
        lead: "I trained in Rehabilitation at Hospital Gregorio Marañón. Madrid is not new ground.",
        parrafos: [
          "I qualified as a consultant in Physical Medicine and Rehabilitation at Hospital Gregorio Marañón in Madrid. I know how care is organised across the region, how injuries get documented in its hospitals and what to expect from the reports you will be handed.",
          "That matters more than it sounds in a medico-legal case: much of the work is reading prior documentation critically, and knowing how each system writes it saves time and prevents misreadings.",
          "The clinic is on Calle José Ortega y Gasset, in the Salamanca district. The first assessment can be by video call if that suits you better, but neither the in-person examination nor testimony before the Madrid courts depends on anyone travelling from Valencia.",
        ],
        comoTrabajo: [
          { t: "I know the Madrid system", d: "Residency at Gregorio Marañón: I know how an injury is documented in those hospitals." },
          { t: "A clinic in Salamanca", d: "In-person examination on Ortega y Gasset, without waiting for a trip to line up." },
          { t: "Testimony in Madrid", d: "Appearances before the Madrid courts and the Provincial Court." },
        ],
      },
    },
  },

  murcia: {
    region: "Región de Murcia",
    direccion: { linea1: "Calle Periodista Nicolás Ortega Pagán, 4", linea2: "30003 Murcia" },
    juzgados: "Juzgados de Murcia y Cartagena",
    copy: {
      es: {
        titulo: "Perito médico en Murcia",
        metaTitulo: "Perito médico en Murcia — Valoración del daño corporal",
        metaDescripcion:
          "Perito médico en Murcia, con consulta en Calle Periodista Nicolás Ortega Pagán. Valoración del daño corporal por especialista en Medicina Física y Rehabilitación, también en Cartagena.",
        lead: "Consulta en el centro de Murcia, dentro del arco mediterráneo en el que trabajo habitualmente.",
        parrafos: [
          "Murcia queda dentro del radio en el que me muevo con normalidad por la cercanía con la provincia de Alicante. La consulta está en la Calle Periodista Nicolás Ortega Pagán, en el centro, de modo que la exploración presencial no obliga a nadie a cruzar media comunidad.",
          "Como en la Vega Baja alicantina, aquí hay una proporción alta de lesionados extranjeros, sobre todo en la costa y en el entorno de Cartagena. Atiendo en inglés y en castellano.",
          "El primer paso, si lo prefieres, sigue siendo la valoración telemática: 20 minutos para saber si el caso se sostiene antes de encargar nada.",
        ],
        comoTrabajo: [
          { t: "Consulta en el centro de Murcia", d: "Exploración presencial sin desplazarte a Alicante ni a Valencia." },
          { t: "Atención en inglés", d: "Consulta e informe en inglés para la comunidad extranjera de la costa murciana." },
          { t: "Primero, viabilidad", d: "La valoración telemática determina si hay caso antes de incurrir en ningún gasto." },
        ],
      },
      en: {
        titulo: "Medical expert witness in Murcia",
        metaTitulo: "English-speaking medical expert witness in Murcia, Spain",
        metaDescripcion:
          "English-speaking medical expert witness in Murcia, with a practice on Calle Periodista Nicolás Ortega Pagán, also covering Cartagena. Bodily injury assessment with reports available in English.",
        lead: "A clinic in central Murcia, inside the Mediterranean arc I work across routinely.",
        parrafos: [
          "Murcia sits within the radius I cover routinely thanks to its proximity to Alicante province. The clinic is on Calle Periodista Nicolás Ortega Pagán, in the city centre, so an in-person examination does not mean crossing half the region.",
          "As on the Alicante side of the border, a high proportion of injured claimants here are foreign residents, particularly along the coast and around Cartagena. I work in English and in Spanish.",
          "If you prefer, the first step is still the video assessment: 20 minutes to find out whether the case holds up, before commissioning anything.",
        ],
        comoTrabajo: [
          { t: "A clinic in central Murcia", d: "In-person examination without travelling to Alicante or Valencia." },
          { t: "Everything in English", d: "Consultation and report in English for the international community on the Murcian coast." },
          { t: "Viability first", d: "The video assessment establishes whether there is a case before you spend anything." },
        ],
      },
    },
  },
};
