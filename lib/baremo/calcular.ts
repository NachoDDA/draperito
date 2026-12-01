/**
 * Motor de cálculo orientativo del baremo de tráfico.
 *
 * Devuelve siempre una horquilla, nunca una cifra única. El importe real
 * depende de los puntos de secuela, y esos los fija un perito explorando al
 * lesionado: dar un número exacto aquí sería técnicamente indefendible.
 */

import {
  DIA_LESION_TEMPORAL,
  INTERVENCION_QUIRURGICA,
  ANCLAS_SECUELAS_2025,
  IPC_BAREMO,
  TRAMOS_EDAD,
  SECUELAS,
  type Anio,
} from "./tablas.ts";
import type { Lang } from "@/lib/i18n";

export type Alta = "si" | "no" | "ns";

export interface Entrada {
  anio: Anio;
  edad: number;
  alta: Alta;
  /** Días ingresado → perjuicio grave. */
  diasHospital: number;
  /** Días de baja médica o laboral → perjuicio moderado. */
  diasBaja: number;
  /** Días de rehabilitación ya sin baja, hasta estabilización → básico. */
  diasRehabilitacion: number;
  intervenciones: number;
  /** ids del catálogo SECUELAS. */
  secuelas: string[];
}

export interface Horquilla {
  min: number;
  max: number;
}

export interface Resultado {
  temporales: number;
  intervenciones: Horquilla;
  secuelas: Horquilla;
  puntos: Horquilla;
  total: Horquilla;
  diasTotales: number;
  /** true si no hay alta médica: sin estabilización no hay secuela valorable. */
  sinEstabilizar: boolean;
}

/**
 * Fórmula de Balthazard (art. 98): las secuelas concurrentes se combinan, no se
 * suman, de forma que el total nunca puede superar los 100 puntos.
 *
 *   combinado = ((100 − M) × m) / 100 + M,  aplicado de mayor a menor
 *
 * Se redondea una sola vez al final: redondear en cada iteración desviaría el
 * resultado al alza. En horquillas pequeñas el combinado coincide con la suma
 * simple; la diferencia aparece a partir de secuelas de bastantes puntos.
 */
export function combinarPuntos(puntos: number[]): number {
  const combinado = puntos
    .filter((p) => p > 0)
    .sort((a, b) => b - a)
    .reduce((M, m) => ((100 - M) * m) / 100 + M, 0);
  return Math.round(combinado);
}

function factorEdad(edad: number): number {
  return (TRAMOS_EDAD.find((t) => edad <= t.hasta) ?? TRAMOS_EDAD[TRAMOS_EDAD.length - 1]).factor;
}

/**
 * Importe total de secuelas para un número de puntos y una edad.
 *
 * VERIFICAR: interpola entre las filas ancla de la Tabla 2.A.2. Sustituir por
 * lookup exacto cuando se vuelque la matriz oficial completa.
 */
export function valorSecuelas(puntos: number, edad: number, anio: Anio): number {
  if (puntos <= 0) return 0;
  const p = Math.min(puntos, 100);
  const anclas = ANCLAS_SECUELAS_2025;

  const exacta = anclas.find((a) => a.puntos === p);
  let base: number;
  if (exacta) {
    base = exacta.total;
  } else {
    const inf = [...anclas].reverse().find((a) => a.puntos < p) ?? { puntos: 0, total: 0 };
    const sup = anclas.find((a) => a.puntos > p) ?? anclas[anclas.length - 1];
    base = inf.total + ((p - inf.puntos) / (sup.puntos - inf.puntos)) * (sup.total - inf.total);
  }

  return base * factorEdad(edad) * IPC_BAREMO[anio];
}

export function calcular(e: Entrada): Resultado {
  const dia = DIA_LESION_TEMPORAL[e.anio];
  const iq = INTERVENCION_QUIRURGICA[e.anio];

  // Cada día cae en un único grado. No se acumulan grados sobre el mismo día.
  const temporales =
    e.diasHospital * dia.grave +
    e.diasBaja * dia.moderado +
    e.diasRehabilitacion * dia.basico;

  const elegidas = e.secuelas
    .map((id) => SECUELAS.find((s) => s.id === id))
    .filter((s): s is (typeof SECUELAS)[number] => Boolean(s));

  const funcionales = elegidas.filter((s) => !s.estetico);
  const esteticas = elegidas.filter((s) => s.estetico);

  // Funcionales y estéticas se combinan por separado y luego se suman.
  const ptsFunc = {
    min: combinarPuntos(funcionales.map((s) => s.puntosMin)),
    max: combinarPuntos(funcionales.map((s) => s.puntosMax)),
  };
  const ptsEst = {
    min: combinarPuntos(esteticas.map((s) => s.puntosMin)),
    max: combinarPuntos(esteticas.map((s) => s.puntosMax)),
  };

  const sinEstabilizar = e.alta !== "si";

  const secuelas: Horquilla = sinEstabilizar
    ? { min: 0, max: 0 }
    : {
        min: valorSecuelas(ptsFunc.min, e.edad, e.anio) + valorSecuelas(ptsEst.min, e.edad, e.anio),
        max: valorSecuelas(ptsFunc.max, e.edad, e.anio) + valorSecuelas(ptsEst.max, e.edad, e.anio),
      };

  const intervenciones: Horquilla = {
    min: e.intervenciones * iq.min,
    max: e.intervenciones * iq.max,
  };

  return {
    temporales,
    intervenciones,
    secuelas,
    puntos: sinEstabilizar
      ? { min: 0, max: 0 }
      : { min: ptsFunc.min + ptsEst.min, max: ptsFunc.max + ptsEst.max },
    total: {
      min: Math.round(temporales + intervenciones.min + secuelas.min),
      max: Math.round(temporales + intervenciones.max + secuelas.max),
    },
    diasTotales: e.diasHospital + e.diasBaja + e.diasRehabilitacion,
    sinEstabilizar,
  };
}

const EUR = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});

const EUR_EXACTO = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/** Importes grandes: sin céntimos, que solo añaden ruido a una estimación. */
export const euro = (n: number) => EUR.format(n);

/** Tarifas unitarias (importe por día), donde los céntimos sí son la cifra oficial. */
export const euroExacto = (n: number) => EUR_EXACTO.format(n);

/**
 * Resumen de una línea para prerrellenar la pregunta de reserva de Cal.com.
 *
 * Deliberadamente escueto: es un resumen de contexto, no datos clínicos.
 * Solo se envía si la persona marca la casilla de consentimiento.
 */
export function resumenParaReserva(
  e: Entrada,
  r: Resultado,
  lang: Lang = "es",
): string {
  const n = e.secuelas.length;
  const horquilla = `${euro(r.total.min)} – ${euro(r.total.max)}`;

  if (lang === "en") {
    const partes = [
      `Indicative estimate: ${horquilla}`,
      `${e.anio} accident`,
      `age ${e.edad}`,
      `${r.diasTotales} days of recovery`,
    ];
    if (e.intervenciones > 0) {
      partes.push(`${e.intervenciones} ${e.intervenciones === 1 ? "surgery" : "surgeries"}`);
    }
    partes.push(
      n === 0 ? "no sequelae selected" : `${n} ${n === 1 ? "sequela" : "sequelae"} selected`,
    );
    if (r.sinEstabilizar) partes.push("not yet medically discharged");
    return `${partes.join(" · ")}. Calculated on the website, pending assessment.`;
  }

  const partes = [
    `Estimación orientativa: ${horquilla}`,
    `Accidente ${e.anio}`,
    `${e.edad} años`,
    `${r.diasTotales} días de recuperación`,
  ];
  if (e.intervenciones > 0) {
    partes.push(`${e.intervenciones} ${e.intervenciones === 1 ? "cirugía" : "cirugías"}`);
  }
  partes.push(
    n === 0
      ? "sin secuelas marcadas"
      : `${n} ${n === 1 ? "secuela marcada" : "secuelas marcadas"}`,
  );
  if (r.sinEstabilizar) partes.push("sin alta médica todavía");

  return `${partes.join(" · ")}. Calculada en la web, pendiente de valoración.`;
}
