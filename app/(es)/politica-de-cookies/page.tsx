import type { Metadata } from "next";
import { LLM_ALTERNATE_TYPES } from "@/lib/config";
import { LegalPage } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Política de Cookies",
  description:
    "Esta web no usa cookies propias de seguimiento. Cal.com puede instalar sus propias cookies al reservar.",
  alternates: { canonical: "/politica-de-cookies", types: LLM_ALTERNATE_TYPES },
  robots: { index: true, follow: true },
};

export default function CookiesPage() {
  return (
    <LegalPage
      title="Política de Cookies"
      subtitle="Esta web no instala cookies propias de seguimiento ni utiliza analítica. Cal.com puede instalar cookies propias cuando reservas una cita."
      updated="diciembre 2026"
    >
      <h2>1. Información general</h2>
      <p>
        Esta Política de Cookies explica cómo se utilizan dispositivos de
        almacenamiento en el navegador del usuario al visitar{" "}
        <strong>https://draperito.com</strong>, en cumplimiento del artículo
        22.2 de la Ley 34/2002 (LSSI-CE) y de las directrices de la Agencia
        Española de Protección de Datos.
      </p>

      <h2>2. ¿Qué son las cookies?</h2>
      <p>
        Las cookies son pequeños archivos de texto que un sitio web almacena en
        el navegador del usuario para recordar información sobre su visita.
        Junto a las cookies, los sitios pueden utilizar otras tecnologías de
        almacenamiento local como <code>localStorage</code> o{" "}
        <code>sessionStorage</code>.
      </p>

      <h2>3. Cookies que utiliza este sitio web</h2>
      <p>
        <strong>
          Este sitio web no instala cookies propias de seguimiento, analítica
          ni publicidad.
        </strong>{" "}
        No se utiliza Google Analytics, Meta Pixel ni ninguna herramienta de
        medición de audiencias o marketing.
      </p>

      <h3>3.1 Almacenamiento local (localStorage) — banner de cookies</h3>
      <p>
        El sitio utiliza una entrada de <code>localStorage</code> denominada{" "}
        <code>cookie-banner-dismissed</code> con la <strong>única finalidad</strong>{" "}
        de recordar que el usuario ha cerrado el aviso de cookies, para no
        mostrarlo en cada visita. Técnicamente no se trata de una cookie, pero
        se informa por transparencia. Esta entrada:
      </p>
      <ul>
        <li>No identifica al usuario.</li>
        <li>No se transmite a ningún servidor.</li>
        <li>
          Puede borrarse en cualquier momento desde las herramientas del
          navegador.
        </li>
      </ul>


      <h3>3.2 Almacenamiento de sesión (sessionStorage) — calculadora</h3>
      <p>
        La calculadora de indemnización guarda tus respuestas en una entrada de{" "}
        <code>sessionStorage</code> denominada <code>cvm-calculadora-v1</code>,
        con la <strong>única finalidad</strong> de que no pierdas lo introducido
        si recargas la página o navegas a otra sección. Esta entrada:
      </p>
      <ul>
        <li>No identifica al usuario.</li>
        <li>No se transmite a ningún servidor.</li>
        <li>Se borra automáticamente al cerrar la pestaña.</li>
      </ul>
      <p>
        Al tratarse de almacenamiento{" "}
        <strong>estrictamente necesario</strong> para prestar un servicio
        expresamente solicitado por el usuario, está exento del deber de
        consentimiento previo conforme al art. 22.2 de la LSSI y a las
        directrices de la AEPD. El envío de la estimación junto con una reserva
        de cita es una acción distinta y sí requiere consentimiento explícito,
        tal y como se detalla en la{" "}
        <a href="/politica-de-privacidad">política de privacidad</a>.
      </p>

      <h2>4. Cookies de terceros — herramienta de reservas (Cal.com)</h2>
      <p>
        Cuando el usuario abre el modal de reserva de cita, se carga contenido
        del dominio <strong>cal.com</strong> (Cal.com, Inc., Estados Unidos).
        Cal.com instala sus propias cookies en su dominio,{" "}
        <strong>necesarias para el funcionamiento del proceso de reserva</strong>{" "}
        (mantener la sesión, recordar la zona horaria, prevenir fraude). Son,
        desde la perspectiva del usuario, cookies de terceros de carácter
        técnico y funcional.
      </p>
      <p>
        La titular de este sitio no tiene control sobre estas cookies. Para más
        información puede consultarse la política de cookies de Cal.com:{" "}
        <a
          href="https://cal.com/cookie-policy"
          target="_blank"
          rel="noopener noreferrer"
        >
          cal.com/cookie-policy
        </a>
        .
      </p>
      <p>
        Si el usuario no desea que Cal.com instale cookies, puede evitar abrir
        el módulo de reserva y contactar por correo a{" "}
        <strong>clara@draperito.com</strong>.
      </p>

      <h2>5. Cómo gestionar o eliminar cookies</h2>
      <p>
        El usuario puede configurar su navegador para aceptar, rechazar o
        eliminar cookies en cualquier momento:
      </p>
      <ul>
        <li>
          <a
            href="https://support.google.com/chrome/answer/95647"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google Chrome
          </a>
        </li>
        <li>
          <a
            href="https://support.mozilla.org/es/kb/Borrar%20cookies"
            target="_blank"
            rel="noopener noreferrer"
          >
            Mozilla Firefox
          </a>
        </li>
        <li>
          <a
            href="https://support.apple.com/es-es/guide/safari/sfri11471/mac"
            target="_blank"
            rel="noopener noreferrer"
          >
            Safari
          </a>
        </li>
        <li>
          <a
            href="https://support.microsoft.com/es-es/microsoft-edge"
            target="_blank"
            rel="noopener noreferrer"
          >
            Microsoft Edge
          </a>
        </li>
      </ul>
      <p>
        El bloqueo de cookies de Cal.com puede impedir la reserva de cita desde
        el sitio.
      </p>

      <h2>6. Actualizaciones</h2>
      <p>
        Esta política podrá actualizarse cuando lo requieran cambios normativos
        o de los servicios utilizados. La versión vigente es siempre la
        publicada en este sitio.
      </p>
    </LegalPage>
  );
}
