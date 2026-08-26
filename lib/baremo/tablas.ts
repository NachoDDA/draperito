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
  | "Columna y cuello"
  | "Extremidad superior"
  | "Extremidad inferior"
  | "Cabeza y sentidos"
  | "Tórax y abdomen"
  | "General"
  | "Perjuicio estético";

export interface Secuela {
  id: string;
  nombre: string;
  zona: ZonaSecuela;
  puntosMin: number;
  puntosMax: number;
  /** El perjuicio estético se valora en su propia escala y se suma aparte. */
  estetico?: boolean;
  /** Términos extra para el buscador (sinónimos, lenguaje de paciente). */
  alias?: string;
}

export const SECUELAS: ReadonlyArray<Secuela> = [
  // ── Columna y cuello ────────────────────────────────────────────────
  { id: "cervicalgia", nombre: "Cervicalgia (dolor de cuello)", zona: "Columna y cuello", puntosMin: 1, puntosMax: 5, alias: "latigazo esguince cervical" },
  { id: "dorsalgia", nombre: "Dorsalgia (dolor dorsal)", zona: "Columna y cuello", puntosMin: 1, puntosMax: 5, alias: "espalda" },
  { id: "lumbalgia", nombre: "Lumbalgia (dolor lumbar)", zona: "Columna y cuello", puntosMin: 1, puntosMax: 5, alias: "espalda riñones" },
  { id: "mov-cervical", nombre: "Limitación de movilidad cervical", zona: "Columna y cuello", puntosMin: 1, puntosMax: 10, alias: "cuello rigidez" },
  { id: "mov-lumbar", nombre: "Limitación de movilidad lumbar", zona: "Columna y cuello", puntosMin: 1, puntosMax: 10 },
  { id: "hernia-discal", nombre: "Hernia discal postraumática", zona: "Columna y cuello", puntosMin: 3, puntosMax: 12, alias: "disco" },
  { id: "fractura-vertebral", nombre: "Secuela de fractura vertebral", zona: "Columna y cuello", puntosMin: 5, puntosMax: 20 },
  { id: "latigazo", nombre: "Síndrome cervical postraumático", zona: "Columna y cuello", puntosMin: 1, puntosMax: 8, alias: "latigazo whiplash" },

  // ── Extremidad superior ─────────────────────────────────────────────
  { id: "hombro-doloroso", nombre: "Hombro doloroso", zona: "Extremidad superior", puntosMin: 1, puntosMax: 5 },
  { id: "mov-hombro", nombre: "Limitación de movilidad de hombro", zona: "Extremidad superior", puntosMin: 1, puntosMax: 15 },
  { id: "manguito", nombre: "Rotura del manguito de los rotadores", zona: "Extremidad superior", puntosMin: 3, puntosMax: 15, alias: "hombro tendón" },
  { id: "clavicula", nombre: "Secuela de fractura de clavícula", zona: "Extremidad superior", puntosMin: 1, puntosMax: 8 },
  { id: "mov-codo", nombre: "Limitación de movilidad de codo", zona: "Extremidad superior", puntosMin: 1, puntosMax: 12 },
  { id: "muneca", nombre: "Secuela de fractura de muñeca", zona: "Extremidad superior", puntosMin: 1, puntosMax: 10 },
  { id: "mov-muneca", nombre: "Limitación de movilidad de muñeca", zona: "Extremidad superior", puntosMin: 1, puntosMax: 10 },
  { id: "dedos-mano", nombre: "Secuela en dedos de la mano", zona: "Extremidad superior", puntosMin: 1, puntosMax: 10 },
  { id: "nervio-brazo", nombre: "Afectación nerviosa del brazo", zona: "Extremidad superior", puntosMin: 2, puntosMax: 20, alias: "radial cubital mediano hormigueo" },

  // ── Extremidad inferior ─────────────────────────────────────────────
  { id: "gonalgia", nombre: "Gonalgia (dolor de rodilla)", zona: "Extremidad inferior", puntosMin: 1, puntosMax: 5, alias: "rodilla" },
  { id: "menisco", nombre: "Lesión meniscal", zona: "Extremidad inferior", puntosMin: 1, puntosMax: 10, alias: "rodilla" },
  { id: "ligamentos-rodilla", nombre: "Rotura de ligamentos con inestabilidad", zona: "Extremidad inferior", puntosMin: 5, puntosMax: 15, alias: "rodilla cruzado" },
  { id: "mov-rodilla", nombre: "Limitación de movilidad de rodilla", zona: "Extremidad inferior", puntosMin: 1, puntosMax: 15 },
  { id: "cadera", nombre: "Secuela de fractura de cadera", zona: "Extremidad inferior", puntosMin: 5, puntosMax: 25 },
  { id: "mov-cadera", nombre: "Limitación de movilidad de cadera", zona: "Extremidad inferior", puntosMin: 1, puntosMax: 15 },
  { id: "tibia-perone", nombre: "Secuela de fractura de tibia o peroné", zona: "Extremidad inferior", puntosMin: 2, puntosMax: 15, alias: "pierna" },
  { id: "mov-tobillo", nombre: "Limitación de movilidad de tobillo", zona: "Extremidad inferior", puntosMin: 1, puntosMax: 12 },
  { id: "pie", nombre: "Secuela de fractura de pie", zona: "Extremidad inferior", puntosMin: 1, puntosMax: 12 },
  { id: "acortamiento", nombre: "Acortamiento de extremidad inferior", zona: "Extremidad inferior", puntosMin: 1, puntosMax: 15, alias: "cojera pierna corta" },
  { id: "dismetria-marcha", nombre: "Alteración de la marcha", zona: "Extremidad inferior", puntosMin: 2, puntosMax: 20, alias: "cojera andar" },

  // ── Cabeza y sentidos ───────────────────────────────────────────────
  { id: "cefaleas", nombre: "Cefaleas postraumáticas", zona: "Cabeza y sentidos", puntosMin: 1, puntosMax: 8, alias: "dolor de cabeza" },
  { id: "vertigos", nombre: "Vértigos o inestabilidad", zona: "Cabeza y sentidos", puntosMin: 1, puntosMax: 10, alias: "mareos" },
  { id: "tce-leve", nombre: "Secuela de traumatismo craneal leve", zona: "Cabeza y sentidos", puntosMin: 1, puntosMax: 10, alias: "TCE cabeza" },
  { id: "tce-moderado", nombre: "Secuela de traumatismo craneal moderado", zona: "Cabeza y sentidos", puntosMin: 10, puntosMax: 30, alias: "TCE cabeza" },
  { id: "memoria", nombre: "Trastornos de memoria o concentración", zona: "Cabeza y sentidos", puntosMin: 2, puntosMax: 20, alias: "cognitivo despistes" },
  { id: "audicion", nombre: "Pérdida de agudeza auditiva", zona: "Cabeza y sentidos", puntosMin: 1, puntosMax: 20, alias: "oído sordera" },
  { id: "acufenos", nombre: "Acúfenos (pitidos en el oído)", zona: "Cabeza y sentidos", puntosMin: 1, puntosMax: 8, alias: "tinnitus zumbido" },
  { id: "vision", nombre: "Pérdida de agudeza visual", zona: "Cabeza y sentidos", puntosMin: 1, puntosMax: 25, alias: "ojo vista" },
  { id: "diplopia", nombre: "Diplopía (visión doble)", zona: "Cabeza y sentidos", puntosMin: 5, puntosMax: 20, alias: "ojo vista" },
  { id: "olfato-gusto", nombre: "Pérdida de olfato o gusto", zona: "Cabeza y sentidos", puntosMin: 1, puntosMax: 10 },
  { id: "dientes", nombre: "Pérdida de piezas dentales", zona: "Cabeza y sentidos", puntosMin: 1, puntosMax: 12, alias: "dientes muelas" },
  { id: "mandibula", nombre: "Secuela de fractura mandibular", zona: "Cabeza y sentidos", puntosMin: 1, puntosMax: 15, alias: "mandíbula boca" },

  // ── Tórax y abdomen ─────────────────────────────────────────────────
  { id: "costillas", nombre: "Secuela de fractura costal o esternal", zona: "Tórax y abdomen", puntosMin: 1, puntosMax: 8, alias: "costillas pecho" },
  { id: "respiratoria-leve", nombre: "Insuficiencia respiratoria leve", zona: "Tórax y abdomen", puntosMin: 5, puntosMax: 15 },
  { id: "pelvis", nombre: "Secuela de fractura de pelvis", zona: "Tórax y abdomen", puntosMin: 3, puntosMax: 20 },
  { id: "abdominal", nombre: "Secuela de lesión de víscera abdominal", zona: "Tórax y abdomen", puntosMin: 3, puntosMax: 25, alias: "bazo hígado riñón" },

  // ── General ─────────────────────────────────────────────────────────
  { id: "osteosintesis", nombre: "Material de osteosíntesis (placas o tornillos)", zona: "General", puntosMin: 1, puntosMax: 5, alias: "placas tornillos hierros" },
  { id: "artrosis", nombre: "Agravación de artrosis previa", zona: "General", puntosMin: 1, puntosMax: 10 },
  { id: "algodistrofia", nombre: "Síndrome de dolor regional complejo", zona: "General", puntosMin: 5, puntosMax: 25, alias: "algodistrofia sudeck" },
  { id: "estres-postraumatico", nombre: "Trastorno de estrés postraumático", zona: "General", puntosMin: 1, puntosMax: 15, alias: "psicológico ansiedad miedo a conducir" },
  { id: "trastorno-sueno", nombre: "Trastorno del sueño postraumático", zona: "General", puntosMin: 1, puntosMax: 8, alias: "insomnio dormir" },

  // ── Perjuicio estético (escala propia, se suma aparte) ──────────────
  { id: "estetico-ligero", nombre: "Perjuicio estético ligero", zona: "Perjuicio estético", puntosMin: 1, puntosMax: 6, estetico: true, alias: "cicatriz marca pequeña" },
  { id: "estetico-moderado", nombre: "Perjuicio estético moderado", zona: "Perjuicio estético", puntosMin: 7, puntosMax: 12, estetico: true, alias: "cicatriz visible" },
  { id: "estetico-medio", nombre: "Perjuicio estético medio", zona: "Perjuicio estético", puntosMin: 13, puntosMax: 18, estetico: true, alias: "cicatriz importante" },
  { id: "estetico-importante", nombre: "Perjuicio estético importante", zona: "Perjuicio estético", puntosMin: 19, puntosMax: 24, estetico: true, alias: "cicatriz grave desfiguración" },
];

/** Orden en que se muestran los grupos en el paso 3. */
export const ORDEN_ZONAS: ReadonlyArray<ZonaSecuela> = [
  "Columna y cuello",
  "Extremidad superior",
  "Extremidad inferior",
  "Cabeza y sentidos",
  "Tórax y abdomen",
  "General",
  "Perjuicio estético",
];
