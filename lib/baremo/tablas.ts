/**
 * Baremo de tráfico — cuantías oficiales.
 *
 * Sistema de valoración del texto refundido de la LRCSCVM (RDL 8/2004), en la
 * redacción dada por la Ley 35/2015 y modificado por la Ley 5/2025, de 24 de
 * julio (en vigor desde el 26/07/2025), que transpone la Directiva (UE)
 * 2021/2118 y da nueva redacción a varias tablas del anexo.
 *
 * La Ley 5/2025 toca sobre todo el lucro cesante — el cómputo de ingresos del
 * multiplicando no puede quedar por debajo del SMI (arts. 83 y 128). Este
 * módulo no calcula lucro cesante, así que no le afecta; si algún día se añade
 * la Tabla 2.C hay que partir de las tablas del anexo de la Ley 5/2025.
 *
 * Fuente autoritativa: resoluciones anuales de la Dirección General de Seguros
 * y Fondos de Pensiones (DGSFP), publicadas en
 * https://dgsfp.mineco.gob.es/es/Regulacion/DocumentosRegulacion/
 *
 * Actualizaciones aplicadas: 2025 = +2,8 % sobre 2024 · 2026 = +2,9 % sobre 2025.
 */

import type { Lang } from "@/lib/i18n";

export type Anio = 2024 | 2025 | 2026;

export const ANIOS: readonly Anio[] = [2024, 2025, 2026];

export type GradoDia = "basico" | "moderado" | "grave" | "muyGrave";

/**
 * Tabla 3.A — Lesiones temporales. Importe por día.
 *
 * Los cuatro grados son EXCLUYENTES: cada día de curación se clasifica en uno
 * solo, no se acumulan. El «básico» es el suelo que se aplica a todo día hasta
 * la estabilización que no merezca un grado superior.
 */
export const DIA_LESION_TEMPORAL: Record<Anio, Record<GradoDia, number>> = {
  2024: { basico: 37.06, moderado: 64.24, grave: 92.66, muyGrave: 123.55 },
  2025: { basico: 38.1, moderado: 66.04, grave: 95.25, muyGrave: 127.01 },
  2026: { basico: 39.2, moderado: 67.96, grave: 98.01, muyGrave: 130.69 },
};

/**
 * Tabla 3.B — Intervenciones quirúrgicas. Horquilla por intervención según
 * complejidad. Se suma tantas veces como intervenciones haya.
 */
export const INTERVENCION_QUIRURGICA: Record<
  Anio,
  { min: number; max: number }
> = {
  2024: { min: 494.19, max: 1976.77 },
  2025: { min: 508.03, max: 2032.12 },
  2026: { min: 522.76, max: 2091.05 },
};

/**
 * Tabla 2.A.2 — Baremo económico de las secuelas.
 *
 * No existe un «precio del punto»: el importe total depende del número total
 * de puntos (progresivo — 20 puntos valen mucho más que 20 × 1) y de la edad
 * del lesionado (a menor edad, más años de secuela, mayor importe).
 *
 * La tabla oficial es una matriz de 100 filas × tramos de edad.
 *
 * VERIFICAR: aquí solo están las filas ancla publicadas; `valorSecuelas()`
 * interpola entre ellas y marca el resultado como aproximado. Antes de
 * producción hay que volcar la matriz completa desde el PDF de la DGSFP y
 * sustituir la interpolación por lookup exacto.
 */
export const ANCLAS_SECUELAS_2025: ReadonlyArray<{
  puntos: number;
  total: number;
}> = [
  { puntos: 1, total: 1143 },
  { puntos: 2, total: 2357 },
  { puntos: 3, total: 3630 },
  { puntos: 10, total: 14200 },
  { puntos: 20, total: 35300 },
  { puntos: 50, total: 141000 },
  { puntos: 100, total: 400000 },
];

/** Tramos de edad de la Tabla 2.A.2, como factor sobre la columna más joven. */
export const TRAMOS_EDAD = [
  { hasta: 20, factor: 1.0 },
  { hasta: 40, factor: 0.93 },
  { hasta: 55, factor: 0.85 },
  { hasta: 65, factor: 0.76 },
  { hasta: 200, factor: 0.66 },
] as const;

/** Factor interanual para derivar 2024 y 2026 de las anclas de 2025. */
export const IPC_BAREMO: Record<Anio, number> = {
  2024: 1 / 1.028,
  2025: 1,
  2026: 1.029,
};

/**
 * Catálogo de secuelas con horquilla ORIENTATIVA de puntos.
 *
 * Diferencia de fondo con las calculadoras de los despachos: ellas asignan un
 * punto fijo por nombre de lesión, lo que es médicamente falso. Los puntos los
 * fija el perito tras explorar. Aquí se devuelve una horquilla y el resultado
 * se presenta como tal.
 *
 * VERIFICAR (Clara): horquillas a contrastar una a una con la Tabla 2.A.1 del
 * anexo. La tabla oficial tiene ~500 entradas; esto es un subconjunto curado
 * de las más frecuentes en accidente de tráfico.
 */
export type ZonaSecuela =
  | "columna"
  | "superior"
  | "inferior"
  | "cabeza"
  | "tronco"
  | "general"
  | "estetico";

export const NOMBRE_ZONA: Record<Lang, Record<ZonaSecuela, string>> = {
  es: {
    columna: "Columna y cuello",
    superior: "Extremidad superior",
    inferior: "Extremidad inferior",
    cabeza: "Cabeza y sentidos",
    tronco: "Tórax y abdomen",
    general: "General",
    estetico: "Perjuicio estético",
  },
  en: {
    columna: "Spine and neck",
    superior: "Upper limb",
    inferior: "Lower limb",
    cabeza: "Head and senses",
    tronco: "Chest and abdomen",
    general: "General",
    estetico: "Cosmetic damage",
  },
};

export interface Secuela {
  id: string;
  nombre: Record<Lang, string>;
  zona: ZonaSecuela;
  puntosMin: number;
  puntosMax: number;
  /** El perjuicio estético se valora en su propia escala y se suma aparte. */
  estetico?: boolean;
  /** Términos extra para el buscador (sinónimos, lenguaje de paciente). */
  alias?: Record<Lang, string>;
}

const s = (
  id: string,
  zona: ZonaSecuela,
  es: string,
  en: string,
  puntosMin: number,
  puntosMax: number,
  alias?: [string, string],
  estetico?: boolean,
): Secuela => ({
  id,
  zona,
  nombre: { es, en },
  puntosMin,
  puntosMax,
  ...(alias ? { alias: { es: alias[0], en: alias[1] } } : {}),
  ...(estetico ? { estetico } : {}),
});

export const SECUELAS: ReadonlyArray<Secuela> = [
  // ── Columna y cuello ────────────────────────────────────────────────
  s("cervicalgia", "columna", "Cervicalgia (dolor de cuello)", "Cervicalgia (neck pain)", 1, 5, ["latigazo esguince cervical", "whiplash neck sprain"]),
  s("dorsalgia", "columna", "Dorsalgia (dolor dorsal)", "Dorsalgia (mid-back pain)", 1, 5, ["espalda", "back"]),
  s("lumbalgia", "columna", "Lumbalgia (dolor lumbar)", "Lumbago (lower back pain)", 1, 5, ["espalda riñones", "back lumbar"]),
  s("mov-cervical", "columna", "Limitación de movilidad cervical", "Restricted neck movement", 1, 10, ["cuello rigidez", "neck stiffness"]),
  s("mov-lumbar", "columna", "Limitación de movilidad lumbar", "Restricted lower back movement", 1, 10),
  s("hernia-discal", "columna", "Hernia discal postraumática", "Post-traumatic disc herniation", 3, 12, ["disco", "slipped disc"]),
  s("fractura-vertebral", "columna", "Secuela de fractura vertebral", "Sequela of vertebral fracture", 5, 20),
  s("latigazo", "columna", "Síndrome cervical postraumático", "Post-traumatic cervical syndrome", 1, 8, ["latigazo whiplash", "whiplash"]),

  // ── Extremidad superior ─────────────────────────────────────────────
  s("hombro-doloroso", "superior", "Hombro doloroso", "Painful shoulder", 1, 5),
  s("mov-hombro", "superior", "Limitación de movilidad de hombro", "Restricted shoulder movement", 1, 15),
  s("manguito", "superior", "Rotura del manguito de los rotadores", "Rotator cuff tear", 3, 15, ["hombro tendón", "shoulder tendon"]),
  s("clavicula", "superior", "Secuela de fractura de clavícula", "Sequela of collarbone fracture", 1, 8),
  s("mov-codo", "superior", "Limitación de movilidad de codo", "Restricted elbow movement", 1, 12),
  s("muneca", "superior", "Secuela de fractura de muñeca", "Sequela of wrist fracture", 1, 10),
  s("mov-muneca", "superior", "Limitación de movilidad de muñeca", "Restricted wrist movement", 1, 10),
  s("dedos-mano", "superior", "Secuela en dedos de la mano", "Sequela in the fingers", 1, 10),
  s("nervio-brazo", "superior", "Afectación nerviosa del brazo", "Nerve damage in the arm", 2, 20, ["radial cubital mediano hormigueo", "radial ulnar median tingling numbness"]),

  // ── Extremidad inferior ─────────────────────────────────────────────
  s("gonalgia", "inferior", "Gonalgia (dolor de rodilla)", "Gonalgia (knee pain)", 1, 5, ["rodilla", "knee"]),
  s("menisco", "inferior", "Lesión meniscal", "Meniscal tear", 1, 10, ["rodilla", "knee"]),
  s("ligamentos-rodilla", "inferior", "Rotura de ligamentos con inestabilidad", "Ligament tear with instability", 5, 15, ["rodilla cruzado", "knee cruciate ACL"]),
  s("mov-rodilla", "inferior", "Limitación de movilidad de rodilla", "Restricted knee movement", 1, 15),
  s("cadera", "inferior", "Secuela de fractura de cadera", "Sequela of hip fracture", 5, 25),
  s("mov-cadera", "inferior", "Limitación de movilidad de cadera", "Restricted hip movement", 1, 15),
  s("tibia-perone", "inferior", "Secuela de fractura de tibia o peroné", "Sequela of tibia or fibula fracture", 2, 15, ["pierna", "leg"]),
  s("mov-tobillo", "inferior", "Limitación de movilidad de tobillo", "Restricted ankle movement", 1, 12),
  s("pie", "inferior", "Secuela de fractura de pie", "Sequela of foot fracture", 1, 12),
  s("acortamiento", "inferior", "Acortamiento de extremidad inferior", "Shortening of the lower limb", 1, 15, ["cojera pierna corta", "limp leg length"]),
  s("dismetria-marcha", "inferior", "Alteración de la marcha", "Altered gait", 2, 20, ["cojera andar", "limp walking"]),

  // ── Cabeza y sentidos ───────────────────────────────────────────────
  s("cefaleas", "cabeza", "Cefaleas postraumáticas", "Post-traumatic headaches", 1, 8, ["dolor de cabeza", "headache migraine"]),
  s("vertigos", "cabeza", "Vértigos o inestabilidad", "Vertigo or unsteadiness", 1, 10, ["mareos", "dizziness"]),
  s("tce-leve", "cabeza", "Secuela de traumatismo craneal leve", "Sequela of mild head injury", 1, 10, ["TCE cabeza", "concussion head injury"]),
  s("tce-moderado", "cabeza", "Secuela de traumatismo craneal moderado", "Sequela of moderate head injury", 10, 30, ["TCE cabeza", "brain head injury"]),
  s("memoria", "cabeza", "Trastornos de memoria o concentración", "Memory or concentration problems", 2, 20, ["cognitivo despistes", "cognitive brain fog"]),
  s("audicion", "cabeza", "Pérdida de agudeza auditiva", "Hearing loss", 1, 20, ["oído sordera", "ear deafness"]),
  s("acufenos", "cabeza", "Acúfenos (pitidos en el oído)", "Tinnitus (ringing in the ears)", 1, 8, ["tinnitus zumbido", "ringing buzzing ear"]),
  s("vision", "cabeza", "Pérdida de agudeza visual", "Loss of visual acuity", 1, 25, ["ojo vista", "eye sight vision"]),
  s("diplopia", "cabeza", "Diplopía (visión doble)", "Diplopia (double vision)", 5, 20, ["ojo vista", "eye vision"]),
  s("olfato-gusto", "cabeza", "Pérdida de olfato o gusto", "Loss of smell or taste", 1, 10),
  s("dientes", "cabeza", "Pérdida de piezas dentales", "Loss of teeth", 1, 12, ["dientes muelas", "teeth dental"]),
  s("mandibula", "cabeza", "Secuela de fractura mandibular", "Sequela of jaw fracture", 1, 15, ["mandíbula boca", "jaw mouth"]),

  // ── Tórax y abdomen ─────────────────────────────────────────────────
  s("costillas", "tronco", "Secuela de fractura costal o esternal", "Sequela of rib or sternum fracture", 1, 8, ["costillas pecho", "ribs chest"]),
  s("respiratoria-leve", "tronco", "Insuficiencia respiratoria leve", "Mild respiratory impairment", 5, 15),
  s("pelvis", "tronco", "Secuela de fractura de pelvis", "Sequela of pelvic fracture", 3, 20),
  s("abdominal", "tronco", "Secuela de lesión de víscera abdominal", "Sequela of abdominal organ injury", 3, 25, ["bazo hígado riñón", "spleen liver kidney"]),

  // ── General ─────────────────────────────────────────────────────────
  s("osteosintesis", "general", "Material de osteosíntesis (placas o tornillos)", "Internal fixation hardware (plates or screws)", 1, 5, ["placas tornillos hierros", "plates screws metalwork"]),
  s("artrosis", "general", "Agravación de artrosis previa", "Aggravation of pre-existing osteoarthritis", 1, 10),
  s("algodistrofia", "general", "Síndrome de dolor regional complejo", "Complex regional pain syndrome", 5, 25, ["algodistrofia sudeck", "CRPS sudeck"]),
  s("estres-postraumatico", "general", "Trastorno de estrés postraumático", "Post-traumatic stress disorder", 1, 15, ["psicológico ansiedad miedo a conducir", "PTSD anxiety fear of driving"]),
  s("trastorno-sueno", "general", "Trastorno del sueño postraumático", "Post-traumatic sleep disorder", 1, 8, ["insomnio dormir", "insomnia sleep"]),

  // ── Perjuicio estético (escala propia, se suma aparte) ──────────────
  s("estetico-ligero", "estetico", "Perjuicio estético ligero", "Slight cosmetic damage", 1, 6, ["cicatriz marca pequeña", "scar small mark"], true),
  s("estetico-moderado", "estetico", "Perjuicio estético moderado", "Moderate cosmetic damage", 7, 12, ["cicatriz visible", "visible scar"], true),
  s("estetico-medio", "estetico", "Perjuicio estético medio", "Medium cosmetic damage", 13, 18, ["cicatriz importante", "significant scar"], true),
  s("estetico-importante", "estetico", "Perjuicio estético importante", "Major cosmetic damage", 19, 24, ["cicatriz grave desfiguración", "severe scar disfigurement"], true),
];

/** Orden en que se muestran los grupos en el paso 3. */
export const ORDEN_ZONAS: ReadonlyArray<ZonaSecuela> = [
  "columna",
  "superior",
  "inferior",
  "cabeza",
  "tronco",
  "general",
  "estetico",
];
