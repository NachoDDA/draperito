"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { BookingCTA } from "@/components/shared/BookingCTA";
import { Button } from "@/components/shared/Button";
import { Icon } from "@/components/shared/Icon";
import {
  CAL_CAMPO_ESTIMACION,
  CAL_VALORACION_LINK,
  CAL_VALORACION_URL,
} from "@/lib/config";
import {
  ANIOS,
  DIA_LESION_TEMPORAL,
  INTERVENCION_QUIRURGICA,
  ORDEN_ZONAS,
  SECUELAS,
  type Anio,
} from "@/lib/baremo/tablas";
import {
  calcular,
  euro,
  euroExacto,
  resumenParaReserva,
  type Alta,
  type Entrada,
} from "@/lib/baremo/calcular";

const STORAGE_KEY = "cvm-calculadora-v1";
const ULTIMO_PASO = 4;

type Estado = {
  anio: Anio;
  edad: string;
  alta: Alta;
  hospital: string;
  baja: string;
  rehabilitacion: string;
  intervenciones: string;
  secuelas: string[];
};

const INICIAL: Estado = {
  anio: 2025,
  edad: "",
  alta: "si",
  hospital: "",
  baja: "",
  rehabilitacion: "",
  intervenciones: "",
  secuelas: [],
};

const ALTAS: { k: Alta; t: string }[] = [
  { k: "si", t: "Sí" },
  { k: "no", t: "Todavía no" },
  { k: "ns", t: "No lo sé" },
];

/** Entero acotado; cualquier basura cuenta como 0. */
function num(s: string, max = 3000): number {
  const n = Number.parseInt(s, 10);
  if (!Number.isFinite(n) || n < 0) return 0;
  return Math.min(n, max);
}

const TITULOS = [
  "Empecemos por lo básico",
  "¿Cuánto duró la recuperación?",
  "¿Te ha quedado alguna secuela?",
  "Tu estimación",
];

export function Calculadora({ idPrefijo = "calc" }: { idPrefijo?: string }) {
  const [paso, setPaso] = useState(1);
  const [st, setSt] = useState<Estado>(INICIAL);
  const [query, setQuery] = useState("");
  const [consiento, setConsiento] = useState(true);
  const [verDesglose, setVerDesglose] = useState(false);

  const encabezado = useRef<HTMLHeadingElement>(null);
  const primerRender = useRef(true);

  // Rehidratar tras montar: leer sessionStorage en render rompería el SSR.
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (raw) setSt({ ...INICIAL, ...(JSON.parse(raw) as Partial<Estado>) });
    } catch {
      // Almacenamiento bloqueado o dato corrupto: se sigue con los valores por defecto.
    }
  }, []);

  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(st));
    } catch {
      // Sin persistencia la calculadora sigue funcionando; no molestamos al usuario.
    }
  }, [st]);

  // Mover el foco al encabezado al cambiar de paso, pero no al cargar.
  useEffect(() => {
    if (primerRender.current) {
      primerRender.current = false;
      return;
    }
    encabezado.current?.focus();
  }, [paso]);

  const set = <K extends keyof Estado>(k: K, v: Estado[K]) =>
    setSt((s) => ({ ...s, [k]: v }));

  const entrada: Entrada = useMemo(
    () => ({
      anio: st.anio,
      edad: num(st.edad, 110),
      alta: st.alta,
      diasHospital: num(st.hospital),
      diasBaja: num(st.baja),
      diasRehabilitacion: num(st.rehabilitacion),
      intervenciones: num(st.intervenciones, 40),
      secuelas: st.secuelas,
    }),
    [st],
  );

  const r = useMemo(() => calcular(entrada), [entrada]);

  const grupos = useMemo(() => {
    const q = query.trim().toLowerCase();
    const coincide = (s: (typeof SECUELAS)[number]) =>
      q === "" ||
      s.nombre.toLowerCase().includes(q) ||
      s.zona.toLowerCase().includes(q) ||
      (s.alias?.toLowerCase().includes(q) ?? false);

    return ORDEN_ZONAS.map((zona) => ({
      zona,
      items: SECUELAS.filter((s) => s.zona === zona && coincide(s)),
    })).filter((g) => g.items.length > 0);
  }, [query]);

  const elegidas = useMemo(
    () => SECUELAS.filter((s) => st.secuelas.includes(s.id)),
    [st.secuelas],
  );

  const toggleSecuela = (id: string) =>
    setSt((s) => ({
      ...s,
      secuelas: s.secuelas.includes(id)
        ? s.secuelas.filter((x) => x !== id)
        : [...s.secuelas, id],
    }));

  const puedeSeguir = paso !== 1 || num(st.edad, 110) > 0;

  const prefill = consiento
    ? { [CAL_CAMPO_ESTIMACION]: resumenParaReserva(entrada, r) }
    : undefined;

  // ── piezas reutilizadas ─────────────────────────────────────────────
  const etiqueta = "font-mono text-[10.5px] tracking-[0.08em] uppercase text-mute";
  const campo =
    "border border-line bg-paper px-3.5 py-3 text-[15.5px] text-ink font-mono w-full max-w-[110px] focus:outline-none focus:border-accent";

  const opcion = (activo: boolean) =>
    `min-h-[44px] px-3 py-3 text-[14.5px] text-center border transition-colors cursor-pointer ${
      activo
        ? "border-accent text-accent-ink font-medium"
        : "border-line text-body hover:border-accent hover:text-accent-ink"
    }`;

  const estiloActivo = (activo: boolean) =>
    activo ? { background: "rgba(184,102,75,0.07)" } : undefined;

  return (
    <div className="border border-line bg-paper">
      {/* ── cabecera + progreso ───────────────────────────────────── */}
      <div className="border-b border-line px-5 md:px-8 py-5 md:py-6">
        <div className="flex items-baseline justify-between gap-4">
          <h3
            ref={encabezado}
            tabIndex={-1}
            className="font-serif text-[20px] md:text-[23px] text-ink leading-[1.2] focus:outline-none"
            style={{ letterSpacing: "-0.015em" }}
          >
            {paso <= ULTIMO_PASO ? TITULOS[paso - 1] : "Antes de llevarte a la reserva"}
          </h3>
          <span className={`${etiqueta} shrink-0`}>
            Paso {Math.min(paso, ULTIMO_PASO)}/{ULTIMO_PASO}
          </span>
        </div>
        <div className="flex gap-1.5 mt-4" aria-hidden>
          {[1, 2, 3, 4].map((n) => (
            <span
              key={n}
              className="h-[3px] flex-1 transition-colors"
              style={{
                background: paso >= n ? "var(--accent)" : "var(--line)",
              }}
            />
          ))}
        </div>
        <p className="sr-only" role="status" aria-live="polite">
          Paso {Math.min(paso, ULTIMO_PASO)} de {ULTIMO_PASO}:{" "}
          {paso <= ULTIMO_PASO ? TITULOS[paso - 1] : "reserva"}
        </p>
      </div>

      <div className="px-5 md:px-8 py-6 md:py-8">
        {/* ── PASO 1 · contexto ──────────────────────────────────── */}
        {paso === 1 && (
          <div className="flex flex-col gap-7">
            <fieldset className="flex flex-col gap-2.5 border-0 p-0 m-0">
              <legend className="text-[14.5px] text-ink font-medium mb-1">
                ¿En qué año fue el accidente?
              </legend>
              <div className="grid grid-cols-3 gap-2">
                {ANIOS.map((a) => (
                  <button
                    key={a}
                    type="button"
                    aria-pressed={st.anio === a}
                    onClick={() => set("anio", a)}
                    className={`${opcion(st.anio === a)} font-mono`}
                    style={estiloActivo(st.anio === a)}
                  >
                    {a}
                  </button>
                ))}
              </div>
              <p className="text-[12.5px] text-quiet leading-[1.5]">
                Determina qué tabla del baremo se aplica. Las cuantías se
                actualizan cada año.
              </p>
            </fieldset>

            <div className="flex flex-col gap-2.5">
              <label
                htmlFor={`${idPrefijo}-edad`}
                className="text-[14.5px] text-ink font-medium"
              >
                ¿Qué edad tenías?
              </label>
              <div className="flex items-center gap-4 flex-wrap">
                <input
                  id={`${idPrefijo}-edad`}
                  type="number"
                  inputMode="numeric"
                  min={0}
                  max={110}
                  placeholder="38"
                  value={st.edad}
                  onChange={(e) => set("edad", e.target.value)}
                  className={campo}
                />
                <p className="text-[12.5px] text-quiet leading-[1.5] flex-1 min-w-[200px]">
                  Edad exacta, no un tramo: el valor del punto de secuela baja
                  con la edad.
                </p>
              </div>
            </div>

            <fieldset className="flex flex-col gap-2.5 border-0 p-0 m-0">
              <legend className="text-[14.5px] text-ink font-medium mb-1">
                ¿Te han dado ya el alta médica?
              </legend>
              <div className="grid grid-cols-3 gap-2">
                {ALTAS.map((o) => (
                  <button
                    key={o.k}
                    type="button"
                    aria-pressed={st.alta === o.k}
                    onClick={() => set("alta", o.k)}
                    className={opcion(st.alta === o.k)}
                    style={estiloActivo(st.alta === o.k)}
                  >
                    {o.t}
                  </button>
                ))}
              </div>
              <p className="text-[12.5px] text-quiet leading-[1.5]">
                Sin alta no hay estabilización, y sin estabilización las
                secuelas todavía no son valorables.
              </p>
            </fieldset>
          </div>
        )}

        {/* ── PASO 2 · días ──────────────────────────────────────── */}
        {paso === 2 && (
          <div className="flex flex-col gap-6">
            <p className="text-[14px] text-mute leading-[1.6]">
              Cada día se paga a una tarifa distinta según cómo de limitado
              estuvieras. Si no recuerdas las cifras exactas, aproxima.
            </p>

            <div className="flex flex-col">
              {(
                [
                  {
                    k: "hospital" as const,
                    t: "Días ingresado en hospital",
                    g: "grave" as const,
                  },
                  {
                    k: "baja" as const,
                    t: "Días de baja médica o laboral",
                    g: "moderado" as const,
                  },
                  {
                    k: "rehabilitacion" as const,
                    t: "Días de rehabilitación ya sin baja",
                    g: "basico" as const,
                  },
                ]
              ).map((d) => (
                <div
                  key={d.k}
                  className="flex items-center gap-4 py-3.5 border-b border-line-soft flex-wrap"
                >
                  <div className="flex-1 min-w-[180px] flex flex-col gap-0.5">
                    <label
                      htmlFor={`${idPrefijo}-${d.k}`}
                      className="text-[14.5px] text-ink"
                    >
                      {d.t}
                    </label>
                    <span className="text-[12px] text-quiet font-mono">
                      {euroExacto(DIA_LESION_TEMPORAL[st.anio][d.g])} / día
                    </span>
                  </div>
                  <input
                    id={`${idPrefijo}-${d.k}`}
                    type="number"
                    inputMode="numeric"
                    min={0}
                    placeholder="0"
                    value={st[d.k]}
                    onChange={(e) => set(d.k, e.target.value)}
                    className={campo}
                  />
                </div>
              ))}

              <div className="flex items-center gap-4 py-3.5 flex-wrap">
                <div className="flex-1 min-w-[180px] flex flex-col gap-0.5">
                  <label
                    htmlFor={`${idPrefijo}-cirugias`}
                    className="text-[14.5px] text-ink"
                  >
                    Intervenciones quirúrgicas
                  </label>
                  <span className="text-[12px] text-quiet font-mono">
                    {euro(INTERVENCION_QUIRURGICA[st.anio].min)} –{" "}
                    {euro(INTERVENCION_QUIRURGICA[st.anio].max)} cada una
                  </span>
                </div>
                <input
                  id={`${idPrefijo}-cirugias`}
                  type="number"
                  inputMode="numeric"
                  min={0}
                  placeholder="0"
                  value={st.intervenciones}
                  onChange={(e) => set("intervenciones", e.target.value)}
                  className={campo}
                />
              </div>
            </div>

            <div className="bg-paper-alt border border-line px-4 py-3.5 flex justify-between items-baseline gap-4">
              <span className="text-[14px] text-mute">Llevas acumulado</span>
              <span className="font-serif text-[22px] text-ink">
                {euro(r.temporales)}
              </span>
            </div>
          </div>
        )}

        {/* ── PASO 3 · secuelas ──────────────────────────────────── */}
        {paso === 3 && (
          <div className="flex flex-col gap-5">
            <p className="text-[14px] text-mute leading-[1.6]">
              Molestias, limitaciones o cicatrices que siguen ahí después del
              alta.
            </p>

            <div className="flex items-center gap-3 border border-line bg-paper px-3.5 py-3">
              <Icon name="search" size={16} color="var(--text-quiet)" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Busca por zona del cuerpo o por nombre…"
                aria-label="Buscar secuelas"
                className="flex-1 bg-transparent border-0 outline-none text-[14.5px] text-ink"
              />
            </div>

            {elegidas.length > 0 && (
              <ul className="flex flex-wrap gap-2 m-0 p-0 list-none">
                {elegidas.map((s) => (
                  <li key={s.id}>
                    <button
                      type="button"
                      onClick={() => toggleSecuela(s.id)}
                      className="inline-flex items-center gap-2 border border-accent text-accent-ink pl-3 pr-2 py-1.5 text-[13px] min-h-[36px]"
                      style={{ background: "rgba(184,102,75,0.07)" }}
                    >
                      <span>{s.nombre}</span>
                      <span className="font-mono text-[11px] text-quiet">
                        {s.puntosMin}–{s.puntosMax}
                      </span>
                      <Icon name="close" size={13} />
                      <span className="sr-only">Quitar</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}

            <div className="max-h-[320px] overflow-y-auto -mx-1 px-1">
              {grupos.length === 0 && (
                <p className="text-[14px] text-quiet py-6 text-center">
                  Nada coincide con «{query}». Prueba con otra palabra, o
                  descríbelo en la valoración.
                </p>
              )}
              {grupos.map((g) => (
                <fieldset key={g.zona} className="border-0 p-0 m-0">
                  <legend className={`${etiqueta} pt-4 pb-1.5`}>{g.zona}</legend>
                  {g.items.map((s) => {
                    const on = st.secuelas.includes(s.id);
                    return (
                      <label
                        key={s.id}
                        className="flex items-center gap-3 py-2.5 border-b border-line-soft cursor-pointer min-h-[44px]"
                      >
                        <input
                          type="checkbox"
                          checked={on}
                          onChange={() => toggleSecuela(s.id)}
                          className="w-[17px] h-[17px] shrink-0 accent-[var(--accent)]"
                        />
                        <span className="flex-1 text-[14.5px] text-body">
                          {s.nombre}
                        </span>
                        <span className="font-mono text-[11.5px] text-quiet shrink-0">
                          {s.puntosMin}–{s.puntosMax} pts
                        </span>
                      </label>
                    );
                  })}
                </fieldset>
              ))}
            </div>

            <p className="text-[12.5px] text-quiet leading-[1.55] border-t border-line pt-4">
              Verás una <strong className="text-ink font-medium">horquilla de puntos</strong>,
              no un número. Los puntos exactos salen de explorar al lesionado,
              no de marcar una casilla.
            </p>
          </div>
        )}

        {/* ── PASO 4 · resultado ─────────────────────────────────── */}
        {paso === 4 && (
          <div className="flex flex-col gap-7">
            <div className="flex flex-col gap-3">
              <p className="text-[14.5px] text-mute leading-[1.6]">
                {r.sinEstabilizar
                  ? "Todavía no te han dado el alta, así que las secuelas aún no son valorables. Esta horquilla solo cuenta los días de recuperación:"
                  : `Según el baremo de ${st.anio}, tu indemnización estaría entre`}
              </p>
              <p className="flex items-baseline gap-3 flex-wrap font-serif text-ink">
                <span
                  className="text-[34px] md:text-[42px] leading-none"
                  style={{ letterSpacing: "-0.025em" }}
                >
                  {euro(r.total.min)}
                </span>
                <span className="text-[18px] text-quiet italic">y</span>
                <span
                  className="text-[34px] md:text-[42px] leading-none"
                  style={{ letterSpacing: "-0.025em" }}
                >
                  {euro(r.total.max)}
                </span>
              </p>
            </div>

            <div
              className="border border-dashed px-4 md:px-5 py-4 flex gap-3.5 items-start"
              style={{ borderColor: "var(--accent)" }}
            >
              <span className="shrink-0 pt-0.5">
                <Icon name="info" size={18} color="var(--accent)" />
              </span>
              <p className="text-[14px] text-body leading-[1.6]">
                <strong className="text-ink font-semibold">
                  Es una estimación, no una valoración.
                </strong>{" "}
                La horquilla es ancha porque los puntos de secuela los fija un
                médico explorándote. No tiene valor legal ni vincula a ninguna
                aseguradora.
              </p>
            </div>

            {/* bloque de conversión — el elemento con más peso de la pantalla */}
            <div className="bg-ink px-5 md:px-7 py-6 md:py-7 flex flex-col gap-5">
              <h4
                className="font-serif text-white text-[21px] md:text-[24px] leading-[1.25]"
                style={{ letterSpacing: "-0.015em" }}
              >
                ¿Quieres conocer tu valoración real?
              </h4>
              <ul className="m-0 p-0 list-none flex flex-col gap-2.5">
                {[
                  "Reviso contigo tu documentación médica",
                  "Te digo si el caso es viable, sin adornos",
                  "Y qué puntos de secuela son defendibles de verdad",
                ].map((t) => (
                  <li
                    key={t}
                    className="flex gap-3 items-start text-[14.5px] leading-[1.5]"
                    style={{ color: "#B8C0CE" }}
                  >
                    <span className="shrink-0 pt-0.5">
                      <Icon name="check" size={16} color="#E5C9BD" />
                    </span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-col gap-2.5">
                <Button
                  variant="accent"
                  size="lg"
                  full
                  href="#reservar"
                  onClick={(e) => {
                    e.preventDefault();
                    setPaso(5);
                  }}
                  icon={<Icon name="arrow" size={16} color="#fff" />}
                >
                  Reservar valoración · 50 €
                </Button>
                <p className="text-[12.5px] leading-[1.5]" style={{ color: "#9FA9BA" }}>
                  20 minutos por videollamada. Si después encargas el informe,
                  los 50 € se descuentan.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 flex-wrap">
              <button
                type="button"
                onClick={() => setPaso(1)}
                className="text-[14px] text-mute hover:text-ink min-h-[44px]"
              >
                Corregir mis respuestas
              </button>
              <button
                type="button"
                aria-expanded={verDesglose}
                onClick={() => setVerDesglose((v) => !v)}
                className="text-[14px] text-accent-ink flex items-center gap-2 min-h-[44px]"
              >
                {verDesglose ? "Ocultar el desglose" : "Ver cómo se calcula"}
                <span
                  className="transition-transform"
                  style={{ transform: verDesglose ? "rotate(180deg)" : undefined }}
                >
                  <Icon name="chevron-down" size={14} />
                </span>
              </button>
            </div>

            {verDesglose && (
              <div className="bg-paper-alt border border-line px-4 py-4 flex flex-col gap-2">
                <Fila t={`${r.diasTotales} días de recuperación`} v={euro(r.temporales)} />
                {entrada.intervenciones > 0 && (
                  <Fila
                    t={`${entrada.intervenciones} ${
                      entrada.intervenciones === 1
                        ? "intervención quirúrgica"
                        : "intervenciones quirúrgicas"
                    }`}
                    v={`${euro(r.intervenciones.min)} – ${euro(r.intervenciones.max)}`}
                  />
                )}
                {!r.sinEstabilizar && st.secuelas.length > 0 && (
                  <Fila
                    t={`Secuelas · ${r.puntos.min} a ${r.puntos.max} puntos`}
                    v={`${euro(r.secuelas.min)} – ${euro(r.secuelas.max)}`}
                  />
                )}
                <p className="text-[12.5px] text-quiet leading-[1.55] pt-2">
                  No incluye el lucro cesante —lo que dejes de ganar por la
                  secuela— ni gastos futuros de tratamiento. En casos serios esa
                  parte pesa más que todo lo anterior junto.
                </p>
              </div>
            )}
          </div>
        )}

        {/* ── PASO 5 · traspaso a la reserva ─────────────────────── */}
        {paso === 5 && (
          <div className="flex flex-col gap-6">
            <p className="text-[14.5px] text-mute leading-[1.6]">
              Una sola cosa que decidir. Después vas directo al calendario.
            </p>

            <div
              className="border border-line px-4 md:px-5 py-4 flex flex-col gap-2.5"
              style={{ background: "rgba(184,102,75,0.05)" }}
            >
              <span className={etiqueta}>Tu estimación</span>
              <span className="font-serif text-[24px] text-ink">
                {euro(r.total.min)} – {euro(r.total.max)}
              </span>
              <span className="text-[13px] text-mute leading-[1.55]">
                Accidente {st.anio} · {entrada.edad} años · {r.diasTotales} días
                {entrada.intervenciones > 0 &&
                  ` · ${entrada.intervenciones} ${
                    entrada.intervenciones === 1 ? "cirugía" : "cirugías"
                  }`}
                {st.secuelas.length > 0 &&
                  ` · ${st.secuelas.length} ${
                    st.secuelas.length === 1 ? "secuela marcada" : "secuelas marcadas"
                  }`}
              </span>
            </div>

            <label className="border border-line px-4 md:px-5 py-4 flex gap-3.5 items-start cursor-pointer">
              <input
                type="checkbox"
                checked={consiento}
                onChange={(e) => setConsiento(e.target.checked)}
                className="w-[17px] h-[17px] shrink-0 mt-0.5 accent-[var(--accent)]"
              />
              <span className="flex flex-col gap-1">
                <span className="text-[14.5px] text-ink font-medium leading-[1.45]">
                  Enviar estos datos a Clara junto con la reserva
                </span>
                <span className="text-[13px] text-mute leading-[1.55]">
                  Llegará a la cita habiéndolos leído, así que el tiempo se
                  aprovecha en valorar y no en preguntar.{" "}
                  <strong className="text-ink font-medium">
                    Puedes reservar sin marcarlo.
                  </strong>
                </span>
              </span>
            </label>

            <div className="flex flex-col gap-2.5">
              <BookingCTA
                calLink={CAL_VALORACION_LINK}
                fallbackHref={CAL_VALORACION_URL}
                prefill={prefill}
                variant="primary"
                size="lg"
                full
                icon={<Icon name="arrow" size={16} color="#fff" />}
              >
                {consiento ? "Ir a reservar con mis datos" : "Ir a reservar sin enviar datos"}
              </BookingCTA>
              <p className="text-[12.5px] text-quiet leading-[1.5] text-center">
                50 € · cancelación gratuita hasta 12 h antes
              </p>
            </div>

            <div className="flex gap-3 items-start border-t border-line pt-4">
              <span className="shrink-0 pt-0.5">
                <Icon name="lock" size={15} color="var(--text-quiet)" />
              </span>
              <p className="text-[12.5px] text-quiet leading-[1.55]">
                Los datos de salud no viajan en la dirección web. Se guardan solo
                en tu navegador y se envían al confirmar la cita, únicamente si
                has marcado la casilla.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setPaso(4)}
              className="text-[14px] text-mute hover:text-ink self-start min-h-[44px]"
            >
              Volver a la estimación
            </button>
          </div>
        )}

        {/* ── navegación ─────────────────────────────────────────── */}
        {paso < ULTIMO_PASO && (
          <div className="flex items-center justify-between gap-4 mt-7">
            {paso > 1 ? (
              <button
                type="button"
                onClick={() => setPaso((p) => p - 1)}
                className="text-[14px] text-mute hover:text-ink min-h-[44px] px-1"
              >
                Atrás
              </button>
            ) : (
              <span />
            )}
            <Button
              variant="primary"
              size="md"
              href="#"
              aria-disabled={!puedeSeguir}
              onClick={(e) => {
                e.preventDefault();
                if (!puedeSeguir) return;
                setPaso((p) => p + 1);
              }}
              className={!puedeSeguir ? "opacity-40 pointer-events-none" : ""}
              icon={<Icon name="arrow" size={15} color="#fff" />}
            >
              {paso === 3 ? "Ver mi estimación" : "Continuar"}
            </Button>
          </div>
        )}

        {paso === 1 && !puedeSeguir && (
          <p className="text-[12.5px] text-quiet mt-2.5 text-right">
            Indica tu edad para continuar.
          </p>
        )}
      </div>

      {/* ── pie legal, visible en los cuatro pasos ───────────────── */}
      <p className="border-t border-line bg-paper-alt px-5 md:px-8 py-3.5 text-[11.5px] text-quiet leading-[1.55]">
        Cálculo basado en el sistema de valoración del texto refundido de la Ley
        sobre responsabilidad civil y seguro en la circulación de vehículos a
        motor (RDL 8/2004), en la redacción dada por la{" "}
        <strong className="font-semibold">Ley 35/2015</strong> y con las
        modificaciones de la <strong className="font-semibold">Ley 5/2025</strong>,
        en vigor desde el 26 de julio de 2025. Cuantías actualizadas por
        resolución de la DGSFP para el año seleccionado. Los importes son
        orientativos: la cuantía real depende de los puntos de secuela
        reconocidos, del lucro cesante y de la responsabilidad determinada en
        cada caso. El cálculo se realiza íntegramente en tu navegador; no se
        almacena ni se transmite ningún dato.
      </p>
    </div>
  );
}

function Fila({ t, v }: { t: string; v: string }) {
  return (
    <span className="flex justify-between items-baseline gap-4 py-2 border-b border-line-soft text-[14px] last:border-0">
      <span className="text-mute">{t}</span>
      <span className="font-mono text-ink">{v}</span>
    </span>
  );
}
