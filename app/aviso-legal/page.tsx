import type { Metadata } from "next";
import { LLM_ALTERNATE_TYPES } from "@/lib/config";
import { LegalPage } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Aviso Legal",
  description:
    "Información legal del sitio web de Dra. Clara Vidal Millet — perito médico en Valencia.",
  alternates: { canonical: "/aviso-legal", types: LLM_ALTERNATE_TYPES },
  robots: { index: true, follow: true },
};

export default function AvisoLegalPage() {
  return (
    <LegalPage
      title="Aviso Legal"
      subtitle="En cumplimiento del artículo 10 de la Ley 34/2002 (LSSI-CE), se publican los datos identificativos de la titular de este sitio web."
      updated="mayo 2026"
    >
      <h2>1. Información general</h2>
      <p>
        Se informa a los usuarios de los siguientes datos identificativos del
        titular de este sitio web:
      </p>
      <ul>
        <li>
          <strong>Titular:</strong> Dra. Clara Vidal Millet (persona física,
          profesional autónoma)
        </li>
        <li>
          <strong>Profesión:</strong> Médica especialista en Medicina Física y
          Rehabilitación
        </li>
        <li>
          <strong>Capacitación específica:</strong> Valoración del Daño Corporal,
          acreditada por el Ilustre Colegio Oficial de Médicos de Valencia (ICOM
          Valencia)
        </li>
        <li>
          <strong>Nº de colegiada:</strong> 462875302
        </li>
        <li>
          <strong>NIF:</strong> 48597643T
        </li>
        <li>
          <strong>Domicilio profesional:</strong> C/ Cirilo Amorós, 57, 46004
          Valencia, España
        </li>
        <li>
          <strong>Correo electrónico:</strong> clara@draperito.com
        </li>
        <li>
          <strong>Sitio web:</strong> https://draperito.com
        </li>
        <li>
          <strong>Sociedades científicas:</strong> SERMEF, SED, SERI
        </li>
      </ul>

      <h2>2. Objeto y ámbito</h2>
      <p>
        El presente sitio web tiene una finalidad meramente informativa y de
        presentación de los servicios profesionales que la titular ofrece como
        médica perito en valoración del daño corporal. A través de la
        plataforma de reservas integrada (Cal.com) el usuario puede solicitar y
        agendar una valoración médica.
      </p>
      <p>
        El acceso y la navegación por el sitio no implican el inicio de
        relación profesional alguna entre la titular y el usuario. La relación
        profesional médico-paciente solo se entenderá iniciada en el momento en
        que el usuario contrate y abone uno de los servicios de valoración,
        momento en el que se generará la correspondiente historia clínica.
      </p>

      <h2>3. Condiciones de uso</h2>
      <p>
        El usuario se compromete a hacer un uso diligente y lícito del sitio,
        absteniéndose de:
      </p>
      <ul>
        <li>
          Utilizar el sitio con fines contrarios a la ley, a la moral o al
          orden público.
        </li>
        <li>
          Reproducir, copiar, distribuir o transformar los contenidos sin
          autorización.
        </li>
        <li>
          Introducir virus, software malicioso o realizar acciones que puedan
          dañar el funcionamiento del sitio.
        </li>
      </ul>
      <p>
        El acceso al sitio es libre y gratuito. La contratación de los
        servicios profesionales se rige por los{" "}
        <a href="/terminos-y-condiciones">Términos y Condiciones</a>{" "}
        publicados.
      </p>

      <h2>4. Propiedad intelectual e industrial</h2>
      <p>
        Todos los contenidos del sitio (textos, imágenes, marca, diseño, código
        y estructura) son titularidad de Dra. Clara Vidal Millet o se utilizan
        con la correspondiente licencia. Queda prohibida su reproducción,
        distribución, comunicación pública o transformación sin autorización
        expresa y por escrito de la titular, salvo los usos permitidos por la
        ley.
      </p>

      <h2>5. Exclusión de responsabilidad</h2>
      <p>
        La titular hace sus mejores esfuerzos para que la información del sitio
        sea exacta y esté actualizada, pero no garantiza la ausencia total de
        errores ni la disponibilidad ininterrumpida del servicio. La
        información publicada tiene carácter divulgativo y no constituye, en
        ningún caso, diagnóstico médico, prescripción ni asesoramiento
        jurídico.
      </p>
      <p>
        La titular no se hace responsable de los daños derivados de fallos
        técnicos, interrupciones del servicio, ni del contenido de sitios de
        terceros enlazados desde este sitio.
      </p>

      <h2>6. Enlaces a terceros</h2>
      <p>
        El sitio puede contener enlaces a páginas externas (por ejemplo, a la
        plataforma de reservas Cal.com). La titular no controla ni asume
        responsabilidad sobre los contenidos, políticas o prácticas de dichos
        sitios.
      </p>

      <h2>7. Legislación aplicable y jurisdicción</h2>
      <p>
        El presente Aviso Legal se rige por la legislación española. Para la
        resolución de cualquier controversia, las partes se someten, con
        renuncia a cualquier otro fuero que pudiera corresponderles, a los
        Juzgados y Tribunales de Valencia (España), salvo que la normativa de
        consumidores y usuarios establezca otro fuero obligatorio.
      </p>
    </LegalPage>
  );
}
