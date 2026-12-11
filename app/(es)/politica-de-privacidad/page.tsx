import type { Metadata } from "next";
import { LLM_ALTERNATE_TYPES } from "@/lib/config";
import { LegalPage } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Política de Privacidad",
  description:
    "Tratamiento de datos personales, incluidos datos de salud (art. 9 RGPD), por Dra. Clara Vidal Millet.",
  alternates: { canonical: "/politica-de-privacidad", types: LLM_ALTERNATE_TYPES },
  robots: { index: true, follow: true },
};

export default function PrivacidadPage() {
  return (
    <LegalPage
      title="Política de Privacidad"
      subtitle="Cómo tratamos los datos personales —incluidos datos de salud, categoría especial del art. 9 RGPD— y qué derechos puedes ejercer."
      updated="diciembre 2026"
    >
      <h2>1. Responsable del tratamiento</h2>
      <ul>
        <li>
          <strong>Responsable:</strong> Dra. Clara Vidal Millet
        </li>
        <li>
          <strong>NIF:</strong> 48597643T
        </li>
        <li>
          <strong>Domicilio:</strong> C/ Cirilo Amorós, 57, 46004 Valencia,
          España
        </li>
        <li>
          <strong>Correo electrónico:</strong> clara@draperito.com
        </li>
        <li>
          <strong>Delegado de Protección de Datos (DPO):</strong> no resulta
          obligatorio en este caso conforme al art. 37 RGPD y al art. 34
          LOPDGDD, dado el volumen y carácter del tratamiento. El tratamiento
          es gestionado directamente por la titular. Para cualquier cuestión
          sobre protección de datos puede dirigirse al correo electrónico
          indicado.
        </li>
      </ul>

      <h2>2. Datos que tratamos y origen</h2>
      <p>Se tratan los datos que el usuario facilita voluntariamente a través de:</p>
      <ul>
        <li>
          <strong>Reserva de cita</strong> (Cal.com): nombre, apellidos, correo
          electrónico, teléfono y motivo de la consulta.
        </li>
        <li>
          <strong>Consulta médica</strong> (videoconsulta o presencial): datos
          identificativos, datos de contacto, <strong>datos de salud</strong>{" "}
          (antecedentes, sintomatología, exploración, pruebas complementarias
          aportadas, diagnósticos, valoración funcional y secuelas), y, en su
          caso, datos relativos a procedimientos judiciales en curso.
        </li>
        <li>
          <strong>Correos electrónicos</strong> que el usuario envíe
          directamente: los datos que voluntariamente incluya.
        </li>
      </ul>

      <h2>3. Categorías especiales de datos (salud)</h2>
      <p>
        El servicio implica el tratamiento de{" "}
        <strong>datos relativos a la salud</strong>, categoría especial conforme
        al <strong>artículo 9 del RGPD</strong>. Estos datos son tratados con
        un nivel reforzado de protección y confidencialidad, conforme al
        secreto profesional médico (Ley 41/2002 y Código de Deontología
        Médica).
      </p>

      <h2>4. Calculadora de indemnización</h2>
      <p>
        Este sitio ofrece una calculadora que estima de forma orientativa la
        indemnización que podría corresponder tras un accidente de tráfico. Los
        datos que introduces en ella —días de baja, intervenciones quirúrgicas y
        secuelas— son <strong>datos relativos a la salud</strong> y reciben el
        tratamiento reforzado descrito en el apartado anterior.
      </p>
      <p>
        <strong>El cálculo se ejecuta íntegramente en tu navegador.</strong> Las
        respuestas no se envían a ningún servidor propio ni se almacenan en
        ninguna base de datos. Se conservan únicamente en el almacenamiento de
        sesión de tu dispositivo, para que no pierdas lo introducido si recargas
        la página, y se borran al cerrar la pestaña.
      </p>
      <p>
        Al final del cálculo puedes decidir, mediante una{" "}
        <strong>casilla de consentimiento explícito y desmarcable</strong>, si
        quieres que un resumen de la estimación se envíe junto con tu reserva de
        cita. Si la marcas, ese resumen se transmite a{" "}
        <strong>Cal.com, Inc.</strong> (Estados Unidos; ver apartado 8) como
        parte de los datos de la reserva, y queda incluido en el correo de
        notificación de la cita. Si no la marcas, la reserva se realiza igualmente y no se
        transmite ninguna información sobre tus lesiones. La base legal es tu{" "}
        <strong>consentimiento explícito</strong> (art. 9.2.a RGPD), revocable
        en cualquier momento.
      </p>
      <p>
        La estimación es orientativa, no constituye acto médico ni asesoramiento
        jurídico, no tiene valor legal y no vincula a ninguna entidad
        aseguradora.
      </p>

      <h2>5. Finalidades y bases legales del tratamiento</h2>
      <table>
        <thead>
          <tr>
            <th>Finalidad</th>
            <th>Base legal</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Gestionar la reserva de cita a través de Cal.com</td>
            <td>Art. 6.1.b RGPD — ejecución de medidas precontractuales</td>
          </tr>
          <tr>
            <td>
              Prestación del servicio de valoración médica y emisión de
              informes periciales
            </td>
            <td>
              Art. 6.1.b RGPD (contrato) + <strong>Art. 9.2.h RGPD</strong> —
              fines de medicina preventiva, diagnóstico médico y prestación de
              asistencia sanitaria por profesional sanitaria sujeta a secreto
              profesional
            </td>
          </tr>
          <tr>
            <td>Conservación de la historia clínica</td>
            <td>
              Art. 6.1.c RGPD — obligación legal (Ley 41/2002, de Autonomía del
              Paciente)
            </td>
          </tr>
          <tr>
            <td>Emisión de factura y obligaciones contables/fiscales</td>
            <td>
              Art. 6.1.c RGPD — obligación legal (Ley 58/2003, Código de
              Comercio)
            </td>
          </tr>
          <tr>
            <td>Atención de comunicaciones por correo electrónico</td>
            <td>Art. 6.1.a RGPD — consentimiento del interesado</td>
          </tr>
          <tr>
            <td>Ratificación judicial del informe pericial</td>
            <td>
              Art. 6.1.c RGPD (obligación procesal) y, en su caso, art. 9.2.f
              RGPD (formulación, ejercicio o defensa de reclamaciones)
            </td>
          </tr>
        </tbody>
      </table>

      <h2>6. Plazos de conservación</h2>
      <ul>
        <li>
          <strong>Historia clínica y documentación asistencial:</strong> mínimo
          5 años desde el alta de cada proceso asistencial (art. 17 Ley
          41/2002). Determinada documentación puede conservarse durante plazos
          superiores cuando exista interés sanitario, epidemiológico o
          judicial.
        </li>
        <li>
          <strong>Facturación y documentación contable:</strong> 6 años (art.
          30 Código de Comercio) y 4 años a efectos fiscales (LGT).
        </li>
        <li>
          <strong>Datos de reserva no convertidos en cita realizada:</strong>{" "}
          hasta 1 año desde la última interacción.
        </li>
        <li>
          <strong>Comunicaciones por correo:</strong> hasta que el usuario
          solicite su supresión, salvo obligación legal de conservación.
        </li>
      </ul>

      <h2>7. Destinatarios y encargados del tratamiento</h2>
      <p>
        No se cede información a terceros salvo obligación legal. Para la
        prestación del servicio, intervienen los siguientes{" "}
        <strong>encargados del tratamiento</strong>, con los que existe el
        contrato exigido por el art. 28 RGPD:
      </p>
      <ul>
        <li>
          <strong>Vercel Inc.</strong> (EE. UU.) — alojamiento del sitio web
          estático.
        </li>
        <li>
          <strong>Google Ireland Ltd. (Google Workspace)</strong> — correo
          electrónico profesional y videoconsulta (Google Meet), con datos
          alojados en infraestructura europea.
        </li>
        <li>
          <strong>Cal.com, Inc.</strong> (EE. UU.) — gestión de reservas de
          cita. Si autorizas expresamente el envío del resumen
          de la calculadora, este encargado tratará también esa información.
        </li>
      </ul>
      <p>Adicionalmente, los datos podrán comunicarse a:</p>
      <ul>
        <li>
          <strong>Juzgados, Tribunales y compañías aseguradoras</strong> cuando
          el informe pericial deba aportarse en un procedimiento, siempre con
          conocimiento y autorización del paciente como solicitante del
          peritaje.
        </li>
        <li>
          <strong>Administración tributaria</strong> en cumplimiento de
          obligaciones fiscales.
        </li>
      </ul>

      <h2>8. Transferencias internacionales</h2>
      <p>
        Dos encargados del tratamiento están en <strong>Estados Unidos</strong>:{" "}
        <strong>Vercel Inc.</strong>, que aloja el sitio web, y{" "}
        <strong>Cal.com, Inc.</strong>, que gestiona las reservas de cita
        (incluido, si lo autorizas, el resumen de la calculadora). Estas
        transferencias cuentan con las garantías adecuadas previstas en el RGPD,
        mediante la adhesión al{" "}
        <strong>Data Privacy Framework (DPF)</strong> UE-EE. UU., objeto de la
        decisión de adecuación de la Comisión Europea de 10 de julio de 2023,
        y/o Cláusulas Contractuales Tipo aprobadas por la Comisión Europea.
      </p>
      <p>
        Los datos de Google Workspace se procesan en infraestructura europea.
      </p>

      <h2>9. Derechos del interesado</h2>
      <p>El usuario puede ejercer en cualquier momento los siguientes derechos:</p>
      <ul>
        <li>
          <strong>Acceso</strong> a sus datos.
        </li>
        <li>
          <strong>Rectificación</strong> de datos inexactos.
        </li>
        <li>
          <strong>Supresión</strong> (&ldquo;derecho al olvido&rdquo;), con las
          limitaciones derivadas del deber legal de conservar la historia
          clínica.
        </li>
        <li>
          <strong>Limitación</strong> del tratamiento.
        </li>
        <li>
          <strong>Oposición</strong> al tratamiento.
        </li>
        <li>
          <strong>Portabilidad</strong> de los datos.
        </li>
        <li>
          <strong>Retirada del consentimiento</strong> en cualquier momento,
          sin efectos retroactivos.
        </li>
      </ul>
      <p>
        Para ejercerlos basta con enviar un correo a{" "}
        <strong>clara@draperito.com</strong>, indicando el derecho que se
        ejercita y adjuntando copia de un documento identificativo.
      </p>

      <h2>10. Reclamaciones ante la autoridad de control</h2>
      <p>
        Si el usuario considera que el tratamiento de sus datos no se ajusta a
        la normativa, puede presentar una reclamación ante la{" "}
        <strong>Agencia Española de Protección de Datos (AEPD)</strong>, C/
        Jorge Juan, 6, 28001 Madrid —{" "}
        <a href="https://www.aepd.es" rel="noopener noreferrer" target="_blank">
          www.aepd.es
        </a>
        .
      </p>

      <h2>11. Medidas de seguridad</h2>
      <p>
        Se aplican medidas técnicas y organizativas apropiadas al nivel de
        riesgo del tratamiento de datos de salud: cifrado en tránsito
        (HTTPS/TLS) y en reposo en los proveedores utilizados, control de
        acceso por credenciales fuertes y doble factor, y deber de secreto
        profesional médico.
      </p>
    </LegalPage>
  );
}
