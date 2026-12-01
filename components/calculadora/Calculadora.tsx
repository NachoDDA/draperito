"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { BookingCTA } from "@/components/shared/BookingCTA";
import { Button } from "@/components/shared/Button";
import { Icon } from "@/components/shared/Icon";
import {
  CAL_CAMPO_RESUMEN,
  CAL_VALORACION_LINK,
  CAL_VALORACION_URL,
} from "@/lib/config";
import {
  ANIOS,
  DIA_LESION_TEMPORAL,
  INTERVENCION_QUIRURGICA,
  NOMBRE_ZONA,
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
import type { Lang } from "@/lib/i18n";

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

const COPY = {
  es: {
    titulos: [
      "Empecemos por lo básico",
      "¿Cuánto duró la recuperación?",
      "¿Te ha quedado alguna secuela?",
      "Tu estimación",
    ],
    tituloReserva: "Antes de llevarte a la reserva",
    paso: "Paso",
    pasoDe: "de",
    reserva: "reserva",
    // paso 1
    anioPregunta: "¿En qué año fue el accidente?",
    anioAyuda: "Determina qué tabla del baremo se aplica. Las cuantías se actualizan cada año.",
    edadPregunta: "¿Qué edad tenías?",
    edadAyuda: "Edad exacta, no un tramo: el valor del punto de secuela baja con la edad.",
    edadFalta: "Indica tu edad para continuar.",
    altaPregunta: "¿Te han dado ya el alta médica?",
    altaAyuda: "Sin alta no hay estabilización, y sin estabilización las secuelas todavía no son valorables.",
    altas: [
      { k: "si" as Alta, t: "Sí" },
      { k: "no" as Alta, t: "Todavía no" },
      { k: "ns" as Alta, t: "No lo sé" },
    ],
    // paso 2
    diasIntro: "Cada día se paga a una tarifa distinta según cómo de limitado estuvieras. Si no recuerdas las cifras exactas, aproxima.",
    diaHospital: "Días ingresado en hospital",
    diaBaja: "Días de baja médica o laboral",
    diaRehab: "Días de rehabilitación ya sin baja",
    cirugias: "Intervenciones quirúrgicas",
    porDia: "/ día",
    cadaUna: "cada una",
    acumulado: "Llevas acumulado",
    // paso 3
    secuelasIntro: "Molestias, limitaciones o cicatrices que siguen ahí después del alta.",
    buscar: "Busca por zona del cuerpo o por nombre…",
    buscarLabel: "Buscar secuelas",
    quitar: "Quitar",
    pts: "pts",
    sinResultados: (q: string) => `Nada coincide con «${q}». Prueba con otra palabra, o descríbelo en la valoración.`,
    notaPuntos: ["Verás una ", "horquilla de puntos", ", no un número. Los puntos exactos salen de explorar al lesionado, no de marcar una casilla."],
    // paso 4
    preludio: (a: number) => `Según el baremo de ${a}, tu indemnización estaría entre`,
    preludioSinAlta: "Todavía no te han dado el alta, así que las secuelas aún no son valorables. Esta horquilla solo cuenta los días de recuperación:",
    y: "y",
    avisoFuerte: "Es una estimación, no una valoración.",
    avisoResto: " La horquilla es ancha porque los puntos de secuela los fija un médico explorándote. No tiene valor legal ni vincula a ninguna aseguradora.",
    ctaTitulo: "¿Quieres conocer tu valoración real?",
    promesas: [
      "Reviso contigo tu documentación médica",
      "Te digo si el caso es viable, sin adornos",
      "Y qué puntos de secuela son defendibles de verdad",
    ],
    ctaBoton: "Reservar valoración · 50 €",
    ctaNota: "20 minutos por videollamada. Si después encargas el informe, los 50 € se descuentan.",
    corregir: "Corregir mis respuestas",
    verDesglose: "Ver cómo se calcula",
    ocultarDesglose: "Ocultar el desglose",
    diasRecuperacion: (n: number) => `${n} días de recuperación`,
    intervencionesN: (n: number) => `${n} ${n === 1 ? "intervención quirúrgica" : "intervenciones quirúrgicas"}`,
    secuelasN: (a: number, b: number) => `Secuelas · ${a} a ${b} puntos`,
    noIncluye: "No incluye el lucro cesante —lo que dejes de ganar por la secuela— ni gastos futuros de tratamiento. En casos serios esa parte pesa más que todo lo anterior junto.",
    privacidadCalc: "El cálculo se ha hecho en tu navegador. No hemos guardado ni enviado nada.",
    // paso 5
    traspasoIntro: "Una sola cosa que decidir. Después vas directo al calendario.",
    tuEstimacion: "Tu estimación",
    resumen: (anio: number, edad: number, dias: number, cir: number, sec: number) => {
      const p = [`Accidente ${anio}`, `${edad} años`, `${dias} días`];
      if (cir > 0) p.push(`${cir} ${cir === 1 ? "cirugía" : "cirugías"}`);
      if (sec > 0) p.push(`${sec} ${sec === 1 ? "secuela marcada" : "secuelas marcadas"}`);
      return p.join(" · ");
    },
    consentTitulo: "Enviar estos datos a Clara junto con la reserva",
    consentTexto: "Llegará a la cita habiéndolos leído, así que el tiempo se aprovecha en valorar y no en preguntar. ",
    consentFuerte: "Puedes reservar sin marcarlo.",
    irConDatos: "Ir a reservar con mis datos",
    irSinDatos: "Ir a reservar sin enviar datos",
    reservaNota: "50 € · cancelación gratuita hasta 12 h antes",
    privacidadTraspaso: "Los datos de salud no viajan en la dirección web. Se guardan solo en tu navegador y se envían al confirmar la cita, únicamente si has marcado la casilla.",
    volver: "Volver a la estimación",
    // navegación
    atras: "Atrás",
    continuar: "Continuar",
    verEstimacion: "Ver mi estimación",
    // pie
    pie: ["Cálculo basado en el sistema de valoración del texto refundido de la Ley sobre responsabilidad civil y seguro en la circulación de vehículos a motor (RDL 8/2004), en la redacción dada por la ", "Ley 35/2015", " y con las modificaciones de la ", "Ley 5/2025", ", en vigor desde el 26 de julio de 2025. Cuantías actualizadas por resolución de la DGSFP para el año seleccionado. Los importes son orientativos: la cuantía real depende de los puntos de secuela reconocidos, del lucro cesante y de la responsabilidad determinada en cada caso. El cálculo se realiza íntegramente en tu navegador; no se almacena ni se transmite ningún dato."],
  },
  en: {
    titulos: [
      "Let's start with the basics",
      "How long did recovery take?",
      "Have you been left with any sequelae?",
      "Your estimate",
    ],
    tituloReserva: "Before I take you to the booking page",
    paso: "Step",
    pasoDe: "of",
    reserva: "booking",
    anioPregunta: "What year was the accident?",
    anioAyuda: "This decides which table of the scale applies. The amounts are updated every year.",
    edadPregunta: "How old were you?",
    edadAyuda: "Your exact age, not a bracket: the value of each sequela point falls with age.",
    edadFalta: "Enter your age to continue.",
    altaPregunta: "Have you been medically discharged yet?",
    altaAyuda: "Without discharge there is no stabilisation, and without stabilisation sequelae cannot yet be assessed.",
    altas: [
      { k: "si" as Alta, t: "Yes" },
      { k: "no" as Alta, t: "Not yet" },
      { k: "ns" as Alta, t: "I don't know" },
    ],
    diasIntro: "Each day is paid at a different rate depending on how limited you were. If you don't remember the exact figures, approximate.",
    diaHospital: "Days admitted to hospital",
    diaBaja: "Days signed off work or on medical leave",
    diaRehab: "Days of rehabilitation once back at work",
    cirugias: "Surgical procedures",
    porDia: "/ day",
    cadaUna: "each",
    acumulado: "Running total",
    secuelasIntro: "Pain, limitations or scars that are still there after your discharge.",
    buscar: "Search by body area or by name…",
    buscarLabel: "Search sequelae",
    quitar: "Remove",
    pts: "pts",
    sinResultados: (q: string) => `Nothing matches "${q}". Try another word, or describe it during the assessment.`,
    notaPuntos: ["You'll see a ", "range of points", ", not a single number. The exact points come from examining the injured person, not from ticking a box."],
    preludio: (a: number) => `Under the ${a} scale, your compensation would be between`,
    preludioSinAlta: "You haven't been discharged yet, so the sequelae can't be assessed. This range only counts the days of recovery:",
    y: "and",
    avisoFuerte: "This is an estimate, not an assessment.",
    avisoResto: " The range is wide because sequela points are set by a doctor examining you. It has no legal force and does not bind any insurer.",
    ctaTitulo: "Want to know what your case is really worth?",
    promesas: [
      "I go through your medical records with you",
      "I tell you straight whether the case holds up",
      "And which sequela points are genuinely defensible",
    ],
    ctaBoton: "Book assessment · €50",
    ctaNota: "20 minutes by video call. If you go on to commission the report, the €50 are deducted.",
    corregir: "Change my answers",
    verDesglose: "See how it's calculated",
    ocultarDesglose: "Hide the breakdown",
    diasRecuperacion: (n: number) => `${n} days of recovery`,
    intervencionesN: (n: number) => `${n} surgical ${n === 1 ? "procedure" : "procedures"}`,
    secuelasN: (a: number, b: number) => `Sequelae · ${a} to ${b} points`,
    noIncluye: "This does not include loss of earnings — the income you lose because of the sequela — or future treatment costs. In serious cases that part weighs more than everything above combined.",
    privacidadCalc: "The calculation ran in your browser. Nothing has been stored or sent.",
    traspasoIntro: "One thing to decide. Then you go straight to the calendar.",
    tuEstimacion: "Your estimate",
    resumen: (anio: number, edad: number, dias: number, cir: number, sec: number) => {
      const p = [`${anio} accident`, `age ${edad}`, `${dias} days`];
      if (cir > 0) p.push(`${cir} ${cir === 1 ? "surgery" : "surgeries"}`);
      if (sec > 0) p.push(`${sec} ${sec === 1 ? "sequela" : "sequelae"} selected`);
      return p.join(" · ");
    },
    consentTitulo: "Send this to Clara along with the booking",
    consentTexto: "She'll arrive at the appointment having read it, so the time goes on assessing rather than asking. ",
    consentFuerte: "You can book without ticking this.",
    irConDatos: "Book with my details",
    irSinDatos: "Book without sending details",
    reservaNota: "€50 · free cancellation up to 12 h before",
    privacidadTraspaso: "Health data never travels in the web address. It stays in your browser and is sent when you confirm the appointment, and only if you ticked the box.",
    volver: "Back to the estimate",
    atras: "Back",
    continuar: "Continue",
    verEstimacion: "See my estimate",
    pie: ["Calculated under the valuation system of the consolidated Spanish Motor Vehicle Civil Liability and Insurance Act (RDL 8/2004), as worded by ", "Ley 35/2015", " and amended by ", "Ley 5/2025", ", in force since 26 July 2025. Amounts updated by DGSFP resolution for the year selected. The figures are indicative: the real amount depends on the sequela points recognised, on loss of earnings and on how liability is apportioned in each case. The calculation runs entirely in your browser; no data is stored or transmitted."],
  },
} satisfies Record<Lang, unknown>;

/** Entero acotado; cualquier basura cuenta como 0. */
function num(s: string, max = 3000): number {
  const n = Number.parseInt(s, 10);
  if (!Number.isFinite(n) || n < 0) return 0;
  return Math.min(n, max);
}

export function Calculadora({
  idPrefijo = "calc",
  lang = "es",
}: {
  idPrefijo?: string;
  lang?: Lang;
}) {
  const c = COPY[lang];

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
      s.nombre[lang].toLowerCase().includes(q) ||
      NOMBRE_ZONA[lang][s.zona].toLowerCase().includes(q) ||
      (s.alias?.[lang].toLowerCase().includes(q) ?? false);

    return ORDEN_ZONAS.map((zona) => ({
      zona,
      titulo: NOMBRE_ZONA[lang][zona],
      items: SECUELAS.filter((s) => s.zona === zona && coincide(s)),
    })).filter((g) => g.items.length > 0);
  }, [query, lang]);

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
    ? { [CAL_CAMPO_RESUMEN]: resumenParaReserva(entrada, r, lang) }
    : undefined;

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

  const filasDias = [
    { k: "hospital" as const, t: c.diaHospital, g: "grave" as const },
    { k: "baja" as const, t: c.diaBaja, g: "moderado" as const },
    { k: "rehabilitacion" as const, t: c.diaRehab, g: "basico" as const },
  ];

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
            {paso <= ULTIMO_PASO ? c.titulos[paso - 1] : c.tituloReserva}
          </h3>
          <span className={`${etiqueta} shrink-0`}>
            {c.paso} {Math.min(paso, ULTIMO_PASO)}/{ULTIMO_PASO}
          </span>
        </div>
        <div className="flex gap-1.5 mt-4" aria-hidden>
          {[1, 2, 3, 4].map((n) => (
            <span
              key={n}
              className="h-[3px] flex-1 transition-colors"
              style={{ background: paso >= n ? "var(--accent)" : "var(--line)" }}
            />
          ))}
        </div>
        <p className="sr-only" role="status" aria-live="polite">
          {c.paso} {Math.min(paso, ULTIMO_PASO)} {c.pasoDe} {ULTIMO_PASO}:{" "}
          {paso <= ULTIMO_PASO ? c.titulos[paso - 1] : c.reserva}
        </p>
      </div>

      <div className="px-5 md:px-8 py-6 md:py-8">
        {/* ── PASO 1 · contexto ──────────────────────────────────── */}
        {paso === 1 && (
          <div className="flex flex-col gap-7">
            <fieldset className="flex flex-col gap-2.5 border-0 p-0 m-0">
              <legend className="text-[14.5px] text-ink font-medium mb-1">
                {c.anioPregunta}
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
              <p className="text-[12.5px] text-quiet leading-[1.5]">{c.anioAyuda}</p>
            </fieldset>

            <div className="flex flex-col gap-2.5">
              <label
                htmlFor={`${idPrefijo}-edad`}
                className="text-[14.5px] text-ink font-medium"
              >
                {c.edadPregunta}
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
                  {c.edadAyuda}
                </p>
              </div>
            </div>

            <fieldset className="flex flex-col gap-2.5 border-0 p-0 m-0">
              <legend className="text-[14.5px] text-ink font-medium mb-1">
                {c.altaPregunta}
              </legend>
              <div className="grid grid-cols-3 gap-2">
                {c.altas.map((o) => (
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
              <p className="text-[12.5px] text-quiet leading-[1.5]">{c.altaAyuda}</p>
            </fieldset>
          </div>
        )}

        {/* ── PASO 2 · días ──────────────────────────────────────── */}
        {paso === 2 && (
          <div className="flex flex-col gap-6">
            <p className="text-[14px] text-mute leading-[1.6]">{c.diasIntro}</p>

            <div className="flex flex-col">
              {filasDias.map((d) => (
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
                      {euroExacto(DIA_LESION_TEMPORAL[st.anio][d.g])} {c.porDia}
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
                    {c.cirugias}
                  </label>
                  <span className="text-[12px] text-quiet font-mono">
                    {euro(INTERVENCION_QUIRURGICA[st.anio].min)} –{" "}
                    {euro(INTERVENCION_QUIRURGICA[st.anio].max)} {c.cadaUna}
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
              <span className="text-[14px] text-mute">{c.acumulado}</span>
              <span className="font-serif text-[22px] text-ink">
                {euro(r.temporales)}
              </span>
            </div>
          </div>
        )}

        {/* ── PASO 3 · secuelas ──────────────────────────────────── */}
        {paso === 3 && (
          <div className="flex flex-col gap-5">
            <p className="text-[14px] text-mute leading-[1.6]">{c.secuelasIntro}</p>

            <div className="flex items-center gap-3 border border-line bg-paper px-3.5 py-3">
              <Icon name="search" size={16} color="var(--text-quiet)" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={c.buscar}
                aria-label={c.buscarLabel}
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
                      <span>{s.nombre[lang]}</span>
                      <span className="font-mono text-[11px] text-quiet">
                        {s.puntosMin}–{s.puntosMax}
                      </span>
                      <Icon name="close" size={13} />
                      <span className="sr-only">{c.quitar}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}

            <div className="max-h-[320px] overflow-y-auto -mx-1 px-1">
              {grupos.length === 0 && (
                <p className="text-[14px] text-quiet py-6 text-center">
                  {c.sinResultados(query)}
                </p>
              )}
              {grupos.map((g) => (
                <fieldset key={g.zona} className="border-0 p-0 m-0">
                  <legend className={`${etiqueta} pt-4 pb-1.5`}>{g.titulo}</legend>
                  {g.items.map((s) => (
                    <label
                      key={s.id}
                      className="flex items-center gap-3 py-2.5 border-b border-line-soft cursor-pointer min-h-[44px]"
                    >
                      <input
                        type="checkbox"
                        checked={st.secuelas.includes(s.id)}
                        onChange={() => toggleSecuela(s.id)}
                        className="w-[17px] h-[17px] shrink-0 accent-[var(--accent)]"
                      />
                      <span className="flex-1 text-[14.5px] text-body">
                        {s.nombre[lang]}
                      </span>
                      <span className="font-mono text-[11.5px] text-quiet shrink-0">
                        {s.puntosMin}–{s.puntosMax} {c.pts}
                      </span>
                    </label>
                  ))}
                </fieldset>
              ))}
            </div>

            <p className="text-[12.5px] text-quiet leading-[1.55] border-t border-line pt-4">
              {c.notaPuntos[0]}
              <strong className="text-ink font-medium">{c.notaPuntos[1]}</strong>
              {c.notaPuntos[2]}
            </p>
          </div>
        )}

        {/* ── PASO 4 · resultado ─────────────────────────────────── */}
        {paso === 4 && (
          <div className="flex flex-col gap-7">
            <div className="flex flex-col gap-3">
              <p className="text-[14.5px] text-mute leading-[1.6]">
                {r.sinEstabilizar ? c.preludioSinAlta : c.preludio(st.anio)}
              </p>
              <p className="flex items-baseline gap-3 flex-wrap font-serif text-ink">
                <span
                  className="text-[34px] md:text-[42px] leading-none"
                  style={{ letterSpacing: "-0.025em" }}
                >
                  {euro(r.total.min)}
                </span>
                <span className="text-[18px] text-quiet italic">{c.y}</span>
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
                <strong className="text-ink font-semibold">{c.avisoFuerte}</strong>
                {c.avisoResto}
              </p>
            </div>

            {/* bloque de conversión — el elemento con más peso de la pantalla */}
            <div className="bg-ink px-5 md:px-7 py-6 md:py-7 flex flex-col gap-5">
              <h4
                className="font-serif text-white text-[21px] md:text-[24px] leading-[1.25]"
                style={{ letterSpacing: "-0.015em" }}
              >
                {c.ctaTitulo}
              </h4>
              <ul className="m-0 p-0 list-none flex flex-col gap-2.5">
                {c.promesas.map((t) => (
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
                  {c.ctaBoton}
                </Button>
                <p className="text-[12.5px] leading-[1.5]" style={{ color: "#9FA9BA" }}>
                  {c.ctaNota}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 flex-wrap">
              <button
                type="button"
                onClick={() => setPaso(1)}
                className="text-[14px] text-mute hover:text-ink min-h-[44px]"
              >
                {c.corregir}
              </button>
              <button
                type="button"
                aria-expanded={verDesglose}
                onClick={() => setVerDesglose((v) => !v)}
                className="text-[14px] text-accent-ink flex items-center gap-2 min-h-[44px]"
              >
                {verDesglose ? c.ocultarDesglose : c.verDesglose}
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
                <Fila t={c.diasRecuperacion(r.diasTotales)} v={euro(r.temporales)} />
                {entrada.intervenciones > 0 && (
                  <Fila
                    t={c.intervencionesN(entrada.intervenciones)}
                    v={`${euro(r.intervenciones.min)} – ${euro(r.intervenciones.max)}`}
                  />
                )}
                {!r.sinEstabilizar && st.secuelas.length > 0 && (
                  <Fila
                    t={c.secuelasN(r.puntos.min, r.puntos.max)}
                    v={`${euro(r.secuelas.min)} – ${euro(r.secuelas.max)}`}
                  />
                )}
                <p className="text-[12.5px] text-quiet leading-[1.55] pt-2">
                  {c.noIncluye}
                </p>
              </div>
            )}

            <div className="flex gap-3 items-start border-t border-line pt-4">
              <span className="shrink-0 pt-0.5">
                <Icon name="lock" size={15} color="var(--text-quiet)" />
              </span>
              <p className="text-[12.5px] text-quiet leading-[1.55]">
                {c.privacidadCalc}
              </p>
            </div>
          </div>
        )}

        {/* ── PASO 5 · traspaso a la reserva existente ───────────── */}
        {paso === 5 && (
          <div className="flex flex-col gap-6">
            <p className="text-[14.5px] text-mute leading-[1.6]">{c.traspasoIntro}</p>

            <div
              className="border border-line px-4 md:px-5 py-4 flex flex-col gap-2.5"
              style={{ background: "rgba(184,102,75,0.05)" }}
            >
              <span className={etiqueta}>{c.tuEstimacion}</span>
              <span className="font-serif text-[24px] text-ink">
                {euro(r.total.min)} – {euro(r.total.max)}
              </span>
              <span className="text-[13px] text-mute leading-[1.55]">
                {c.resumen(
                  st.anio,
                  entrada.edad,
                  r.diasTotales,
                  entrada.intervenciones,
                  st.secuelas.length,
                )}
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
                  {c.consentTitulo}
                </span>
                <span className="text-[13px] text-mute leading-[1.55]">
                  {c.consentTexto}
                  <strong className="text-ink font-medium">{c.consentFuerte}</strong>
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
                {consiento ? c.irConDatos : c.irSinDatos}
              </BookingCTA>
              <p className="text-[12.5px] text-quiet leading-[1.5] text-center">
                {c.reservaNota}
              </p>
            </div>

            <div className="flex gap-3 items-start border-t border-line pt-4">
              <span className="shrink-0 pt-0.5">
                <Icon name="lock" size={15} color="var(--text-quiet)" />
              </span>
              <p className="text-[12.5px] text-quiet leading-[1.55]">
                {c.privacidadTraspaso}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setPaso(4)}
              className="text-[14px] text-mute hover:text-ink self-start min-h-[44px]"
            >
              {c.volver}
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
                {c.atras}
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
              {paso === 3 ? c.verEstimacion : c.continuar}
            </Button>
          </div>
        )}

        {paso === 1 && !puedeSeguir && (
          <p className="text-[12.5px] text-quiet mt-2.5 text-right">{c.edadFalta}</p>
        )}
      </div>

      {/* ── pie legal, visible en los cuatro pasos ───────────────── */}
      <p className="border-t border-line bg-paper-alt px-5 md:px-8 py-3.5 text-[11.5px] text-quiet leading-[1.55]">
        {c.pie[0]}
        <strong className="font-semibold">{c.pie[1]}</strong>
        {c.pie[2]}
        <strong className="font-semibold">{c.pie[3]}</strong>
        {c.pie[4]}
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
