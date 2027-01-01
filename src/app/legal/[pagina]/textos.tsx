import type { ReactNode } from "react";
import { CambiarCookies } from "@/components/cambiar-cookies";
import { PRECIOS, SITIO, TITULAR, eur } from "@/lib/sitio";

/*
 * Textos legales base. Están redactados para este servicio, pero deben revisarlos
 * un profesional antes de publicar y completarse los datos del titular (TITULAR en sitio.ts).
 */

export type TextoLegal = { titulo: string; descripcion: string; contenido: ReactNode };

const Titular = () => (
  <ul>
    <li>Titular: {TITULAR.nombre}</li>
    <li>Identificación fiscal: {TITULAR.nif}</li>
    <li>Domicilio: {TITULAR.domicilio}</li>
    <li>Correo: {TITULAR.email}</li>
    <li>Datos registrales: {TITULAR.registro}</li>
  </ul>
);

export const TEXTOS: Record<string, TextoLegal> = {
  "aviso-legal": {
    titulo: "Aviso legal",
    descripcion:
      "Titular, condiciones de uso y propiedad intelectual de Oposiciones Claras. Plataforma privada de test para oposiciones, no oficial.",
    contenido: (
      <>
        <h2>Quién está detrás de {SITIO.nombre}</h2>
        <p>
          En cumplimiento del artículo 10 de la Ley 34/2002, de servicios de la sociedad de la información y de comercio
          electrónico (LSSI), te informamos de los datos del titular de esta web:
        </p>
        <Titular />
        <h2 id="quienes-somos">Quiénes somos y metodología</h2>
        <p>
          {SITIO.nombre} es un proyecto de {TITULAR.nombre}. El responsable y autor del contenido es José Carlos Gullón
          Vides.
        </p>
        <h3>Cómo hacemos las preguntas</h3>
        <p>
          Escribimos cada pregunta a partir del texto consolidado del BOE y de la normativa oficial que corresponde al
          temario. Cada respuesta cita el artículo o la norma en la que se apoya.
        </p>
        <p>
          Revisamos las preguntas antes de publicarlas. Si una ley cambia, actualizamos la pregunta. Si ves un error,
          escríbenos a {TITULAR.email}, indica la pregunta y el artículo, y lo revisamos.
        </p>
        <p>No somos una web oficial. El examen lo pone la Administración. Si hay diferencia, manda el texto oficial.</p>
        <h2>No somos una web oficial</h2>
        <p>
          {SITIO.nombre} es una plataforma privada de preparación de oposiciones. {SITIO.avisoNoOficial} La información
          oficial sobre convocatorias, plazos y resultados está en el BOE y en la web del INAP.
        </p>
        <h2>Contenido</h2>
        <p>
          Las preguntas se elaboran a partir de los textos consolidados publicados en el BOE y de la documentación oficial
          de Microsoft. Revisamos cada pregunta, pero pueden contener errores o quedar desfasadas por reformas legales. Si
          detectas un error, escríbenos a {TITULAR.email}. El texto oficial de la ley prevalece siempre.
        </p>
        <h2>Propiedad intelectual</h2>
        <p>
          Las preguntas, explicaciones, el diseño y el código de la web pertenecen al titular. No se pueden copiar,
          distribuir ni reutilizar sin autorización. Los textos legales citados son de dominio público.
        </p>
        <h2>Uso de la web</h2>
        <p>
          Te comprometes a usar la web de forma lícita y a no extraer de forma masiva su contenido ni compartir tu cuenta
          con otras personas.
        </p>
        <h2>Ley aplicable</h2>
        <p>Estas condiciones se rigen por la ley española.</p>
      </>
    ),
  },

  privacidad: {
    titulo: "Política de privacidad",
    descripcion:
      "Qué datos trata Oposiciones Claras, para qué los usa y cuáles son tus derechos de acceso, rectificación, oposición y baja.",
    contenido: (
      <>
        <h2>Responsable</h2>
        <Titular />
        <p>
          {TITULAR.nombre} está establecida en Estados Unidos. Como ofrecemos el servicio a personas que están en la
          Unión Europea, tratamos tus datos conforme al Reglamento General de Protección de Datos (artículo 3.2 del
          RGPD) y a la normativa española.
        </p>
        <h2>Qué datos tratamos y para qué</h2>
        <ul>
          <li>
            <strong>Tu cuenta:</strong> correo electrónico y, si entras con Google, tu nombre. Sirven para identificarte.
            Base legal: ejecución del contrato.
          </li>
          <li>
            <strong>Tu estudio:</strong> test realizados, respuestas, tiempos y aciertos. Sirven para corregir, mostrarte
            tu progreso y repasar tus fallos. Base legal: ejecución del contrato.
          </li>
          <li>
            <strong>Tu actividad en la app:</strong> las acciones que haces (por ejemplo, registrarte, hacer un test,
            ver los precios o abrir el pago), el tiempo de uso y el origen de la visita (fuente, medio, campaña o clic
            de anuncio, y la página de entrada). Sirven para atenderte, mejorar el estudio y medir el recorrido. No
            guardamos tu IP, el texto de tus respuestas en ese registro ni los datos de la tarjeta. Base legal: ejecución
            del contrato e interés legítimo en operar y mejorar el servicio.
          </li>
          <li>
            <strong>Medición y publicidad, solo si aceptas:</strong> si aceptas, Google Analytics 4 mide el uso de la
            web (incluido un registro o una compra, sin tu correo) y Google Ads registra si llegaste desde un anuncio.
            El píxel de X mide la compra para las campañas de X Ads; si ya hay un correo en la sesión de pago o en la
            cuenta, se lo envía a X. Base legal: tu consentimiento, que puedes retirar cuando quieras en la política de cookies.
          </li>
          <li>
            <strong>Pagos y facturas:</strong> nombre, dirección de facturación, NIF si lo indicas y datos de la
            suscripción. Los datos de la tarjeta los trata Stripe; nosotros no los vemos. Base legal: ejecución del
            contrato y obligaciones fiscales.
          </li>
          <li>
            <strong>Correos sobre tu estudio:</strong> la bienvenida, el recordatorio de racha, el aviso si llevas días
            sin entrar, el de quien se registró y aún no ha hecho un test, el aviso al llegar a las 30 preguntas gratis
            y el resumen semanal. Sirven para ayudarte a seguir y contarte cómo va la semana. El de Premium no se envía
            si ya estás suscrito. Como mucho, un correo de estos al día. Base legal: interés legítimo en prestarte el
            servicio. Puedes apagarlos con el enlace de cada correo, sin entrar, o con la casilla «Recordatorio por
            correo» de tu cuenta.
          </li>
        </ul>
        <h2>Cuánto tiempo los guardamos</h2>
        <p>
          Mientras tengas la cuenta. El registro de acciones y el tiempo de uso se borran a los 24 meses, aunque sigas
          con la cuenta. Si borras la cuenta, eliminamos tu estudio, ese registro, el tiempo de uso, las notas internas
          de soporte y tus preferencias de correo: dejas de recibir avisos. Los datos de facturación se conservan el
          tiempo que exige la normativa fiscal y mercantil.
        </p>
        <h2>Con quién los compartimos</h2>
        <p>Solo con los proveedores que necesitamos para dar el servicio, con contrato de encargo de tratamiento:</p>
        <ul>
          <li>Supabase (base de datos y acceso).</li>
          <li>Stripe (pagos y facturación).</li>
          <li>Vercel (alojamiento de la web y estadísticas de visitas sin cookies).</li>
          <li>Google (Google Ireland Limited), solo si aceptas las cookies de medición (GA4) y de Google Ads.</li>
          <li>X (Twitter International Unlimited Company), solo si aceptas las cookies de publicidad y hay que medir una compra.</li>
          <li>Resend (envío del código de acceso y de los avisos de estudio).</li>
        </ul>
        <p>
          Algunos de estos proveedores pueden tratar datos fuera del Espacio Económico Europeo. Lo hacen con las garantías
          del RGPD, como las cláusulas contractuales tipo de la Comisión Europea o el Marco de Privacidad de Datos UE-EE. UU.
        </p>
        <p>
          No vendemos tus datos ni los cedemos para que otros te escriban. Los avisos los mandamos nosotros, y puedes
          apagarlos. Google Analytics, Google Ads y el píxel de X solo se cargan si las aceptas.
        </p>
        <h2>Tus derechos</h2>
        <p>
          Puedes acceder, rectificar, suprimir, oponerte, limitar el tratamiento y pedir la portabilidad de tus datos
          escribiendo a {TITULAR.email}. Si crees que no hemos atendido bien tu petición, puedes reclamar ante la Agencia
          Española de Protección de Datos (aepd.es).
        </p>
      </>
    ),
  },

  cookies: {
    titulo: "Política de cookies",
    descripcion:
      "Qué cookies usa Oposiciones Claras, para qué sirven y cómo puedes cambiar tu elección cuando quieras desde el aviso de la web.",
    contenido: (
      <>
        <h2>Qué usamos</h2>
        <p>
          {SITIO.nombre} usa cookies y almacenamiento local de dos tipos:
        </p>
        <ul>
          <li>
            <strong>Técnicas:</strong> imprescindibles para que la web funcione (tu sesión, tus preferencias). No
            necesitan tu consentimiento (artículo 22.2 de la LSSI), pero te informamos de ellas.
          </li>
          <li>
            <strong>De medición (Google Analytics 4) y de publicidad (Google Ads y X Ads):</strong> sirven para medir el uso de
            la web y, si aceptas, saber si llegaste desde un anuncio. Solo se activan si pulsas «Aceptar». Si rechazas o
            no eliges, no se cargan.
          </li>
        </ul>
        <p>
          Google Analytics 4 mide visitas y acciones, como un registro, una compra, un test o la calculadora de nota.
          No se carga sin tu consentimiento. Google Ads y el píxel de X tampoco.
        </p>
        <p>
          Para contar visitas usamos Vercel Web Analytics, que no usa cookies ni identifica a la persona. Si en el
          servidor está configurada también Plausible, funciona igual, sin cookies.
        </p>

        <h2>Tu elección</h2>
        <p>Puedes aceptar o retirar el consentimiento cuando quieras. Retirarlo es tan fácil como darlo:</p>
        <CambiarCookies />

        <h2>Cookies técnicas</h2>
        <table>
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Para qué</th>
              <th>Duración</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>sb-*-auth-token</td>
              <td>Mantener tu sesión iniciada (Supabase)</td>
              <td>Hasta que cierras sesión</td>
            </tr>
            <tr>
              <td>tema (almacenamiento local)</td>
              <td>Recordar si prefieres el modo claro u oscuro</td>
              <td>Hasta que lo borras</td>
            </tr>
            <tr>
              <td>sonido (almacenamiento local)</td>
              <td>Recordar si has silenciado los sonidos</td>
              <td>Hasta que lo borras</td>
            </tr>
            <tr>
              <td>oc-respuestas-publicas (almacenamiento local)</td>
              <td>Guardar las respuestas del test de prueba para pasarlas a tu cuenta al registrarte</td>
              <td>Hasta que te registras o lo borras</td>
            </tr>
            <tr>
              <td>reto-relampago (almacenamiento local)</td>
              <td>Recordar tus récords del Reto relámpago</td>
              <td>Hasta que lo borras</td>
            </tr>
            <tr>
              <td>instalar-cerrado (almacenamiento local)</td>
              <td>No volver a sugerirte instalar la app si lo cerraste</td>
              <td>Hasta que lo borras</td>
            </tr>
            <tr>
              <td>consentimiento-cookies (almacenamiento local)</td>
              <td>Recordar si aceptaste o rechazaste las cookies de medición y publicidad</td>
              <td>Hasta que lo borras o cambias tu elección</td>
            </tr>
            <tr>
              <td>oc_origen_alta</td>
              <td>
                Al crear la cuenta, pasar la campaña del enlace al registro. Si no aceptaste la publicidad, solo guarda
                esos parámetros del enlace, no la página ni el sitio del que venías
              </td>
              <td>7 días</td>
            </tr>
          </tbody>
        </table>

        <h2>Google Analytics 4 (GA4)</h2>
        <p>
          GA4 usa cookies de Google para distinguir visitas y medir eventos de la web, como un test gratis, un registro
          o una compra. Solo se carga si aceptas. No enviamos tu correo ni otros datos personales en esos eventos.
        </p>
        <table>
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Para qué</th>
              <th>Duración</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>_ga</td>
              <td>Distinguir visitas en Google Analytics 4</td>
              <td>Hasta 2 años</td>
            </tr>
            <tr>
              <td>_ga_HKDESYFHEB</td>
              <td>Mantener el estado de la sesión de medición G-HKDESYFHEB</td>
              <td>Hasta 2 años</td>
            </tr>
          </tbody>
        </table>
        <p>
          Estas cookies las gestiona Google (Google Ireland Limited). Más información en la política de privacidad de
          Google (policies.google.com/privacy).
        </p>

        <h2>Cookies de publicidad (solo si aceptas)</h2>
        <table>
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Para qué</th>
              <th>Duración</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>oc_origen</td>
              <td>
                Recordar la campaña de tu primera visita (fuente, medio, página de entrada). No incluye tu IP. Solo se
                guarda si aceptas
              </td>
              <td>90 días</td>
            </tr>
            <tr>
              <td>_gcl_au (de Google, en esta web)</td>
              <td>Relacionar tu visita con el anuncio de Google desde el que llegaste</td>
              <td>3 meses</td>
            </tr>
            <tr>
              <td>Cookies de Google en sus dominios (por ejemplo, IDE en doubleclick.net)</td>
              <td>Medir las conversiones de los anuncios de Google</td>
              <td>Hasta 13 meses</td>
            </tr>
            <tr>
              <td>Cookies de X (static.ads-twitter.com y dominios de X)</td>
              <td>Medir una compra atribuida a un anuncio de X. Solo se piden si aceptas</td>
              <td>Según la política de X</td>
            </tr>
          </tbody>
        </table>
        <p>
          Las cookies de Google las gestiona Google (Google Ireland Limited), que puede tratar datos fuera del Espacio
          Económico Europeo con las garantías del RGPD. Más información en la política de privacidad de Google
          (policies.google.com/technologies/ads). El píxel de X lo gestiona X; más información en su política de
          privacidad (x.com/privacy).
        </p>

        <h2>Otras cookies</h2>
        <p>
          Al pagar, Stripe usa sus propias cookies en su página de pago para prevenir el fraude. Puedes consultarlas en
          la política de cookies de Stripe.
        </p>
        <p>
          También puedes borrar las cookies desde la configuración de tu navegador. Si borras la de sesión, tendrás que
          volver a entrar.
        </p>
      </>
    ),
  },

  condiciones: {
    titulo: "Condiciones de suscripción",
    descripcion:
      "Precio, renovación, cancelación y desistimiento de Premium en Oposiciones Claras. Sin permanencia: cancelas cuando quieras.",
    contenido: (
      <>
        <h2>Qué incluye</h2>
        <p>
          Con suscripción activa: test sin el límite diario, test personalizado, simulacros y el panel de progreso.
          Sin suscripción puedes hacer el test de prueba, los test públicos por ley y por tema, y —con cuenta— 10
          preguntas al día de un tema más el repaso de esos fallos.
        </p>
        <h2>Precio y pago</h2>
        <ul>
          <li>Plan mensual: {eur.format(PRECIOS.mensual)} al mes.</li>
          <li>Plan anual: {eur.format(PRECIOS.anual)} al año.</li>
        </ul>
        <p>
          Los precios incluyen el IVA. El pago se hace con tarjeta a través de Stripe y recibes la factura en tu correo.
        </p>
        <h2>Renovación y cancelación</h2>
        <p>
          La suscripción se renueva automáticamente al final de cada periodo. Puedes cancelarla cuando quieras desde «Tu
          cuenta» → «Gestionar suscripción». Si cancelas, mantienes el acceso hasta el final del periodo ya pagado y no se
          te vuelve a cobrar. No hay permanencia.
        </p>
        <h2>Derecho de desistimiento</h2>
        <p>
          Como consumidor, tienes 14 días naturales desde la contratación para desistir sin dar explicaciones, escribiendo
          a {TITULAR.email}. Al tratarse de contenido digital que empiezas a usar de inmediato, al contratar te pedimos tu
          consentimiento expreso para empezar ya y que aceptes que, una vez empezado, pierdes el derecho de desistimiento
          (artículo 103.m del texto refundido de la Ley General para la Defensa de los Consumidores y Usuarios).
        </p>
        <h2>Cambios de precio</h2>
        <p>
          Si cambiamos el precio, te avisaremos por correo al menos 30 días antes de la siguiente renovación. Si no estás de
          acuerdo, puedes cancelar antes de esa fecha.
        </p>
        <h2>Sin garantía de aprobado</h2>
        <p>
          {SITIO.nombre} es una herramienta de estudio. No garantiza aprobar la oposición. {SITIO.avisoNoOficial}
        </p>
        <h2>Contacto</h2>
        <p>Para cualquier duda sobre tu suscripción, escríbenos a {TITULAR.email}.</p>
      </>
    ),
  },
};
