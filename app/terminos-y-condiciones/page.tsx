import type { Metadata } from "next";
import { LLM_ALTERNATE_TYPES } from "@/lib/config";
import { LegalPage } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Términos y Condiciones",
  description:
    "Condiciones de contratación de los servicios de valoración pericial médica de Dra. Clara Vidal Millet.",
  alternates: { canonical: "/terminos-y-condiciones", types: LLM_ALTERNATE_TYPES },
  robots: { index: true, follow: true },
};

export default function TerminosPage() {
  return (
    <LegalPage
      title="Términos y Condiciones del Servicio"
      subtitle="Cuatro fases de servicio, precios, política de cancelación y alcance del informe pericial médico."
      updated="mayo 2026"
    >
      <h2>1. Objeto</h2>
      <p>
        Los presentes Términos regulan la contratación de los servicios
        profesionales prestados por <strong>Dra. Clara Vidal Millet</strong>,
        médica especialista en Medicina Física y Rehabilitación, con
        capacitación en Valoración del Daño Corporal por el ICOM Valencia (nº
        colegiada 462875302), a través del sitio web{" "}
        <strong>https://draperito.com</strong>.
      </p>
      <p>
        La contratación de cualquiera de los servicios implica la aceptación
        plena de estos Términos y de la{" "}
        <a href="/politica-de-privacidad">Política de Privacidad</a>.
      </p>

      <h2>2. Servicios ofrecidos y precios</h2>
      <p>
        El servicio se estructura en cuatro fases, contratables de forma
        independiente o consecutiva según necesidad del paciente:
      </p>

      <h3>Fase 1 — Contacto inicial por WhatsApp (gratuito)</h3>
      <p>
        Conversación breve para orientar al paciente sobre si su caso es
        susceptible de valoración pericial y qué documentación conviene
        aportar. No constituye acto médico ni informe.
      </p>

      <h3>Fase 2 — Valoración médica por videoconsulta — 50 €</h3>
      <p>
        Consulta de aproximadamente 30–45 minutos a través de Google Meet, en
        la que la facultativa revisa la documentación clínica, explora
        funcionalmente al paciente y emite una{" "}
        <strong>opinión médica preliminar</strong> sobre la viabilidad de un
        informe pericial. No incluye informe escrito.
      </p>

      <h3>Fase 3 — Informe pericial médico — desde 450 €</h3>
      <p>
        Elaboración de informe médico-pericial escrito, conforme al baremo
        aplicable y a la metodología de valoración del daño corporal. El
        precio final puede variar en función de la complejidad del caso,
        volumen de documentación y pruebas adicionales necesarias; se confirma
        previamente al encargo. Plazo orientativo de entrega: 15–30 días
        naturales desde la recepción completa de la documentación.
      </p>

      <h3>Fase 4 — Ratificación judicial del informe — 300 €</h3>
      <p>
        Comparecencia de la facultativa en sede judicial (presencial o
        telemática) para ratificar el informe pericial. Incluye preparación,
        asistencia y, en su caso, desplazamiento dentro de la provincia de
        Valencia. Para desplazamientos fuera de la provincia se presupuestan
        aparte los gastos de traslado y, si procede, dietas.
      </p>

      <h2>3. Contratación y pago</h2>
      <p>
        La reserva de la cita se gestiona a través de la plataforma{" "}
        <strong>Cal.com</strong> (instancia europea cal.eu). En esta fase
        inicial no se procesa el pago de forma automatizada a través de la web:
        una vez confirmada la reserva, la titular contactará al cliente con las
        instrucciones de pago (transferencia bancaria o Bizum) con anterioridad
        a la celebración de la consulta.
      </p>
      <p>
        La emisión de factura conforme a normativa fiscal española se realizará
        a solicitud del cliente al correo <strong>clara@draperito.com</strong>.
      </p>

      <h2>4. Política de cancelación y reprogramación</h2>
      <ul>
        <li>
          <strong>Cancelación con más de 12 horas de antelación:</strong>{" "}
          reembolso íntegro o reprogramación sin coste, a elección del cliente.
        </li>
        <li>
          <strong>
            Cancelación con menos de 12 horas o no presentación (no-show):
          </strong>{" "}
          sin derecho a reembolso. El cliente puede solicitar la{" "}
          <strong>reprogramación</strong> de la cita en una única ocasión,
          sujeta a disponibilidad de agenda.
        </li>
        <li>
          <strong>Cancelación por parte de la facultativa:</strong> en caso de
          imposibilidad sobrevenida, se ofrecerá nueva fecha o reembolso
          íntegro a elección del cliente.
        </li>
      </ul>
      <p>
        Para los informes periciales (Fase 3) ya iniciados, si el cliente
        desiste tras la entrega de documentación pero antes de la entrega del
        borrador, se reembolsará el 50 % del importe; una vez entregado el
        informe, no procede reembolso.
      </p>

      <h2>5. Obligaciones del cliente</h2>
      <p>El cliente se compromete a:</p>
      <ul>
        <li>Aportar información veraz, completa y actualizada.</li>
        <li>
          Entregar la documentación clínica y procesal pertinente con
          antelación suficiente.
        </li>
        <li>
          Disponer de los medios técnicos básicos para la videoconsulta
          (conexión a internet estable, cámara y micrófono).
        </li>
        <li>
          No grabar la videoconsulta sin consentimiento expreso de la
          facultativa.
        </li>
      </ul>

      <h2>6. Alcance del informe pericial — naturaleza médica, no jurídica</h2>
      <p>
        El informe pericial emitido es un <strong>dictamen médico</strong>{" "}
        sobre el estado de salud, secuelas, perjuicio personal particular y, en
        su caso, perjuicio patrimonial sanitario del paciente, de acuerdo con
        la lex artis y, cuando proceda, el baremo de la Ley 35/2015.
      </p>
      <p>
        El informe <strong>no constituye asesoramiento jurídico</strong> ni
        valoración cuantitativa final de la indemnización, que corresponde al
        letrado del cliente y, en última instancia, al órgano judicial. La
        facultativa no representa procesalmente al cliente.
      </p>

      <h2>7. Confidencialidad y secreto profesional</h2>
      <p>
        Toda la información clínica y los datos del cliente están amparados
        por el <strong>secreto profesional médico</strong> (Ley 41/2002 y
        Código de Deontología Médica) y por la normativa de protección de
        datos. La facultativa solo revelará información a terceros (juzgados,
        aseguradoras, letrados del cliente) por instrucción expresa del propio
        cliente o por requerimiento legal.
      </p>

      <h2>8. Responsabilidad</h2>
      <p>
        La facultativa cuenta con la cobertura de responsabilidad civil
        profesional exigida por la colegiación médica. Responde por los actos
        profesionales prestados conforme a la lex artis ad hoc. No se
        responsabiliza de:
      </p>
      <ul>
        <li>
          Decisiones judiciales basadas total o parcialmente en el informe.
        </li>
        <li>
          Errores derivados de información incompleta o inexacta aportada por
          el cliente.
        </li>
        <li>
          Incidencias técnicas de las plataformas de terceros (Cal.com, Google
          Meet).
        </li>
      </ul>

      <h2>9. Propiedad intelectual del informe</h2>
      <p>
        El informe pericial entregado podrá ser utilizado por el cliente para
        los fines para los que fue solicitado (procedimiento judicial,
        reclamación a aseguradora, mediación). Queda prohibida su reproducción
        parcial, alteración o uso comercial sin autorización escrita de la
        facultativa.
      </p>

      <h2>10. Modificación de los Términos</h2>
      <p>
        La facultativa podrá actualizar los presentes Términos. La versión
        aplicable a cada contratación es la publicada en el sitio en el
        momento de formalizar la reserva.
      </p>

      <h2>11. Legislación aplicable y jurisdicción</h2>
      <p>
        Los presentes Términos se rigen por la legislación española. Para
        cualquier controversia, las partes se someten a los{" "}
        <strong>Juzgados y Tribunales de Valencia (España)</strong>, salvo que
        la normativa de consumidores establezca otro fuero obligatorio para el
        cliente.
      </p>
      <p>
        El cliente consumidor podrá acudir a la plataforma europea de
        Resolución de Litigios en Línea:{" "}
        <a
          href="https://ec.europa.eu/consumers/odr"
          target="_blank"
          rel="noopener noreferrer"
        >
          ec.europa.eu/consumers/odr
        </a>
        .
      </p>
    </LegalPage>
  );
}
