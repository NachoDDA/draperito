import { test } from "node:test";
import assert from "node:assert/strict";

import { calcular, combinarPuntos, valorSecuelas, resumenParaReserva, type Entrada } from "./calcular.ts";
import { DIA_LESION_TEMPORAL, SECUELAS } from "./tablas.ts";

const base: Entrada = {
  anio: 2025,
  edad: 38,
  alta: "si",
  diasHospital: 4,
  diasBaja: 96,
  diasRehabilitacion: 40,
  intervenciones: 1,
  secuelas: ["cervicalgia", "mov-hombro"],
};

test("cada día se paga a un solo grado, los grados no se acumulan", () => {
  const r = calcular({ ...base, intervenciones: 0, secuelas: [] });
  const d = DIA_LESION_TEMPORAL[2025];
  const esperado = 4 * d.grave + 96 * d.moderado + 40 * d.basico;
  assert.equal(r.temporales, esperado);
  // El total no puede ser la suma de aplicar varios grados al mismo día.
  assert.ok(r.temporales < 140 * d.grave);
});

test("Balthazard combina, no suma, y nunca pasa de 100 puntos", () => {
  assert.equal(combinarPuntos([]), 0);
  assert.equal(combinarPuntos([7]), 7);
  // En horquillas pequeñas el combinado nunca supera la suma simple, aunque
  // pueda igualarla al redondear.
  assert.ok(combinarPuntos([5, 3]) <= 8);
  // Con secuelas grandes la diferencia es real: 40 + 30 no son 70.
  assert.ok(combinarPuntos([40, 30]) < 70);
  assert.ok(combinarPuntos([60, 40, 30]) < 100);
  assert.ok(combinarPuntos([90, 90, 90, 90]) <= 100);
  // El orden de entrada no cambia el resultado.
  assert.equal(combinarPuntos([30, 60, 40]), combinarPuntos([60, 40, 30]));
});

test("el valor del punto de secuela baja con la edad", () => {
  const joven = valorSecuelas(10, 18, 2025);
  const medio = valorSecuelas(10, 45, 2025);
  const mayor = valorSecuelas(10, 70, 2025);
  assert.ok(joven > medio, "18 años debe valer más que 45");
  assert.ok(medio > mayor, "45 años debe valer más que 70");
});

test("el baremo de secuelas es progresivo: 20 puntos valen más que 20 veces 1", () => {
  const uno = valorSecuelas(1, 40, 2025);
  const veinte = valorSecuelas(20, 40, 2025);
  assert.ok(veinte > uno * 20);
});

test("sin alta médica no hay estabilización, así que las secuelas no computan", () => {
  const conAlta = calcular(base);
  const sinAlta = calcular({ ...base, alta: "no" });

  assert.equal(sinAlta.secuelas.min, 0);
  assert.equal(sinAlta.secuelas.max, 0);
  assert.equal(sinAlta.puntos.max, 0);
  assert.ok(sinAlta.sinEstabilizar);
  assert.ok(sinAlta.total.max < conAlta.total.max);
});

test("cada año aplica su propia tarifa y 2026 es mayor que 2024", () => {
  const a = calcular({ ...base, anio: 2024 }).total.max;
  const b = calcular({ ...base, anio: 2025 }).total.max;
  const c = calcular({ ...base, anio: 2026 }).total.max;
  assert.ok(a < b && b < c, `esperaba 2024 < 2025 < 2026, obtuve ${a}, ${b}, ${c}`);
});

test("el resultado es siempre una horquilla con min menor o igual que max", () => {
  const r = calcular(base);
  assert.ok(r.total.min <= r.total.max);
  assert.ok(r.total.min > 0);
  // Con secuelas de horquilla ancha, min y max deben separarse de verdad.
  assert.ok(r.total.max > r.total.min * 1.5);
});

test("las secuelas estéticas se valoran aparte de las funcionales", () => {
  const soloFuncional = calcular({ ...base, secuelas: ["cervicalgia"] });
  const conEstetico = calcular({ ...base, secuelas: ["cervicalgia", "estetico-moderado"] });
  assert.ok(conEstetico.secuelas.max > soloFuncional.secuelas.max);
});

test("una secuela desconocida se ignora en vez de romper el cálculo", () => {
  const r = calcular({ ...base, secuelas: ["no-existe", "cervicalgia"] });
  assert.ok(Number.isFinite(r.total.max));
  assert.ok(r.total.max > 0);
});

test("todos los ids del catálogo son únicos y tienen horquilla coherente", () => {
  const ids = new Set<string>();
  for (const s of SECUELAS) {
    assert.ok(!ids.has(s.id), `id duplicado: ${s.id}`);
    ids.add(s.id);
    assert.ok(s.puntosMin >= 1, `${s.id}: puntosMin debe ser al menos 1`);
    assert.ok(s.puntosMax >= s.puntosMin, `${s.id}: puntosMax menor que puntosMin`);
    assert.ok(s.puntosMax <= 100, `${s.id}: puntosMax fuera de escala`);
  }
});

test("el resumen para la reserva lleva la horquilla y ningún dato clínico crudo", () => {
  const r = calcular(base);
  const s = resumenParaReserva(base, r);
  assert.match(s, /Estimación orientativa/);
  assert.match(s, /2025/);
  assert.match(s, /140 días/);
  assert.match(s, /2 secuelas marcadas/);
  // No debe filtrar el nombre de las secuelas concretas.
  assert.doesNotMatch(s, /Cervicalgia/i);
});
