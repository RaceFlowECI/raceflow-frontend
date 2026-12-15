import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import LegalLinks from '../components/LegalLinks'
import { LEGAL_INFO, LEGAL_INFO_PENDING } from '../legal/info'
import './Legal.css'

function LegalPage({ title, children }: { readonly title: string; readonly children: ReactNode }) {
  return (
    <div className="legal">
      <header className="legal-top">
        <Link to="/" className="legal-home">
          <img src="/logo.png" alt="" /> Volver a RaceFlow
        </Link>
      </header>
      <main className="legal-main">
        <h1>{title}</h1>
        <p className="legal-meta">Última actualización: {LEGAL_INFO.actualizado}</p>
        {LEGAL_INFO_PENDING && (
          <p className="legal-pending" role="note">
            Faltan datos del responsable en esta página. Deben completarse antes de publicar el sitio.
          </p>
        )}
        {children}
      </main>
      <footer className="legal-foot">
        <LegalLinks className="legal-links" />
      </footer>
    </div>
  )
}

function Contacto() {
  return (
    <ul>
      <li><strong>Responsable:</strong> {LEGAL_INFO.responsable}, equipo de {LEGAL_INFO.proyecto}.</li>
      <li><strong>Institución:</strong> {LEGAL_INFO.institucion}, {LEGAL_INFO.ciudad}.</li>
      <li><strong>Correo de contacto:</strong> {LEGAL_INFO.correo}</li>
    </ul>
  )
}

export function Privacidad() {
  return (
    <LegalPage title="Política de tratamiento de datos personales">
      <p>
        Esta política explica qué datos personales trata RaceFlow, para qué y cómo puedes ejercer tus
        derechos. Se expide en cumplimiento de la Ley 1581 de 2012 y del Decreto 1377 de 2013 (compilado
        en el Decreto 1074 de 2015) de la República de Colombia.
      </p>

      <h2>1. Responsable del tratamiento</h2>
      <Contacto />
      <p>
        RaceFlow es un proyecto académico, gratuito y sin fines comerciales. No es un producto de la
        institución educativa, que no actúa como responsable de los datos.
      </p>

      <h2>2. Datos que tratamos</h2>
      <ul>
        <li><strong>Cuenta:</strong> nombre, correo electrónico, deporte (opcional) y tu contraseña, que se
          guarda solo como un resumen cifrado (hash BCrypt) y nunca en texto plano.</li>
        <li><strong>Amistades:</strong> las solicitudes que envías o recibes y las amistades aceptadas.</li>
        <li><strong>Salas de entrenamiento:</strong> tu ubicación GPS y la distancia recorrida mientras
          compartes ubicación dentro de una sala, el ranking de la sala y las invitaciones a salas.</li>
        <li><strong>Métricas de uso:</strong> eventos de salas (código de la sala, correo de quien la creó
          y fecha) para medir el funcionamiento del servicio.</li>
        <li><strong>Registros técnicos:</strong> registros del servidor que pueden incluir tu correo, el
          código de sala y tu dirección IP, usados para operar el servicio y detectar abusos.</li>
      </ul>
      <p>
        El chat de voz se transmite directamente entre los navegadores de los participantes (WebRTC). El
        audio no pasa por nuestros servidores ni se graba.
      </p>
      <p>
        No solicitamos datos sensibles en los términos del artículo 5 de la Ley 1581 de 2012. Tu ubicación
        y tu micrófono solo se usan si los autorizas en el navegador, y puedes retirar ese permiso cuando
        quieras desde su configuración.
      </p>

      <h2>3. Finalidades</h2>
      <ul>
        <li>Crear y administrar tu cuenta y autenticarte.</li>
        <li>Mostrar tu posición, distancia y ranking a las personas de tu sala en tiempo real.</li>
        <li>Gestionar amistades e invitaciones a salas.</li>
        <li>Medir el rendimiento del servicio y mantener su seguridad.</li>
        <li>Fines académicos de evaluación del proyecto, usando información agregada o anonimizada.</li>
      </ul>
      <p>No vendemos tus datos ni los usamos con fines publicitarios.</p>

      <h2>4. Quién puede ver tus datos</h2>
      <p>
        Las personas de una sala ven tu nombre, tu posición y tu distancia mientras estás en ella. Al buscar
        atletas, otros usuarios pueden ver tu nombre, correo y deporte para enviarte una solicitud de amistad.
      </p>

      <h2>5. Encargados y transferencias</h2>
      <p>Para prestar el servicio usamos estos proveedores, que pueden procesar datos fuera de Colombia:</p>
      <ul>
        <li><strong>Microsoft Azure:</strong> alojamiento de la aplicación y las bases de datos.</li>
        <li><strong>OpenStreetMap:</strong> imágenes del mapa; recibe tu dirección IP y la zona del mapa que ves.</li>
        <li><strong>Google:</strong> tipografías (Google Fonts) y servidor STUN para conectar el chat de voz;
          recibe tu dirección IP.</li>
      </ul>
      <p>
        Al aceptar esta política autorizas esas transmisiones y transferencias internacionales, conforme al
        artículo 26 de la Ley 1581 de 2012.
      </p>

      <h2>6. Conservación</h2>
      <ul>
        <li>Datos de cuenta y amistades: mientras la cuenta exista.</li>
        <li>Ubicación y estado de salas: solo en memoria, mientras la sala está activa (como máximo unas
          horas después de que todos se desconectan).</li>
        <li>Ranking en caché: una hora.</li>
        <li>Métricas y registros técnicos: el tiempo necesario para operar el servicio y, como máximo, hasta
          que termine el proyecto académico.</li>
      </ul>

      <h2>7. Tus derechos</h2>
      <p>Como titular puedes:</p>
      <ul>
        <li>Conocer, actualizar y rectificar tus datos.</li>
        <li>Pedir prueba de la autorización que nos diste.</li>
        <li>Saber qué uso se ha dado a tus datos.</li>
        <li>Revocar la autorización y pedir que eliminemos tus datos, incluida tu cuenta.</li>
        <li>Acceder gratuitamente a tus datos.</li>
        <li>Presentar quejas ante la Superintendencia de Industria y Comercio, después de haber agotado el
          trámite de consulta o reclamo con nosotros.</li>
      </ul>

      <h2>8. Cómo ejercerlos</h2>
      <p>
        Escribe a {LEGAL_INFO.correo} indicando tu nombre, el correo de tu cuenta y lo que solicitas.
      </p>
      <ul>
        <li><strong>Consultas:</strong> responderemos en un máximo de 10 días hábiles, prorrogables 5 días
          hábiles más si te informamos el motivo.</li>
        <li><strong>Reclamos</strong> (corrección, actualización, supresión o revocatoria): responderemos en un
          máximo de 15 días hábiles, prorrogables 8 días hábiles más si te informamos el motivo.</li>
      </ul>

      <h2>9. Menores de edad</h2>
      <p>RaceFlow no está dirigido a menores de 18 años y no debe usarse sin autorización de su representante legal.</p>

      <h2>10. Seguridad</h2>
      <p>
        Protegemos los datos con conexiones cifradas, contraseñas cifradas con hash, tokens de sesión firmados y
        control de acceso a los servicios internos. Ningún sistema es completamente seguro; si detectamos un
        incidente que afecte tus datos, te lo informaremos.
      </p>

      <h2>11. Cambios</h2>
      <p>
        Publicaremos aquí cualquier cambio a esta política con su fecha. Si un cambio afecta las finalidades,
        te pediremos de nuevo tu autorización.
      </p>
    </LegalPage>
  )
}

export function Terminos() {
  return (
    <LegalPage title="Términos y condiciones de uso">
      <h2>1. Qué es RaceFlow</h2>
      <p>
        RaceFlow es un proyecto académico de la {LEGAL_INFO.institucion} que permite crear salas de
        entrenamiento para compartir ubicación, distancia, ranking y chat de voz en tiempo real. Al crear una
        cuenta aceptas estos términos y la <Link to="/privacidad">política de tratamiento de datos</Link>.
      </p>

      <h2>2. Servicio gratuito y sin garantías</h2>
      <p>
        El servicio es gratuito: no hay pagos, suscripciones ni compras, y por tanto tampoco reembolsos. Al ser
        un proyecto académico puede tener fallos, interrupciones o dejar de estar disponible sin previo aviso.
        La distancia, la posición y el ranking son aproximados y no deben usarse para competencias oficiales ni
        para decisiones de salud o seguridad.
      </p>

      <h2>3. Tu cuenta</h2>
      <ul>
        <li>Debes ser mayor de 18 años y dar datos verdaderos.</li>
        <li>Eres responsable de mantener tu contraseña en secreto y de la actividad de tu cuenta.</li>
        <li>Puedes pedir la eliminación de tu cuenta en cualquier momento escribiendo a {LEGAL_INFO.correo}.</li>
      </ul>

      <h2>4. Uso aceptable</h2>
      <p>No está permitido:</p>
      <ul>
        <li>Acosar, amenazar o suplantar a otras personas, en las salas o en el chat de voz.</li>
        <li>Compartir la ubicación o los datos de otras personas sin su consentimiento.</li>
        <li>Intentar acceder a cuentas o salas ajenas, saturar el servicio o eludir sus límites y controles.</li>
        <li>Usar el servicio con fines comerciales o ilícitos.</li>
      </ul>
      <p>Podemos suspender o eliminar cuentas que incumplan estas reglas.</p>

      <h2>5. Entrena con seguridad</h2>
      <p>
        No mires ni manipules el teléfono mientras te desplazas por la vía. Respeta las normas de tránsito y
        entrena según tu condición física. El uso del servicio durante la actividad física es bajo tu propia
        responsabilidad.
      </p>

      <h2>6. Propiedad intelectual</h2>
      <p>
        El código, el diseño y la marca RaceFlow pertenecen a sus autores. Los mapas son © colaboradores de{' '}
        <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a>,
        disponibles bajo la licencia ODbL.
      </p>

      <h2>7. Responsabilidad</h2>
      <p>
        En la medida que lo permita la ley colombiana, los responsables del proyecto no responden por daños
        derivados de interrupciones del servicio, de la inexactitud de los datos de ubicación o del
        comportamiento de otros usuarios. Nada en estos términos limita los derechos que te reconoce la ley.
      </p>

      <h2>8. Ley aplicable y cambios</h2>
      <p>
        Estos términos se rigen por las leyes de la República de Colombia. Publicaremos aquí cualquier cambio
        con su fecha; si sigues usando el servicio después de un cambio, se entiende que lo aceptas.
      </p>

      <h2>9. Contacto</h2>
      <Contacto />
    </LegalPage>
  )
}

export function Cookies() {
  return (
    <LegalPage title="Política de cookies">
      <h2>1. ¿Usamos cookies?</h2>
      <p>
        RaceFlow no instala cookies propias, ni de analítica ni de publicidad, y no usa herramientas de
        seguimiento.
      </p>

      <h2>2. Almacenamiento local necesario</h2>
      <p>
        Cuando inicias sesión guardamos en el almacenamiento local de tu navegador (<code>localStorage</code>)
        un único dato:
      </p>
      <ul>
        <li>
          <strong><code>raceflow_token</code></strong>: el token que mantiene tu sesión iniciada. Es
          estrictamente necesario para usar el servicio y deja de ser válido a las 24 horas. Permanece en tu
          navegador hasta que lo borres (ver el punto 4).
        </li>
      </ul>
      <p>
        Como solo usamos almacenamiento estrictamente necesario para prestar el servicio que pides, no
        mostramos un aviso para aceptar cookies. Si en el futuro añadimos analítica u otro almacenamiento no
        esencial, pediremos tu consentimiento antes de activarlo.
      </p>

      <h2>3. Servicios de terceros</h2>
      <p>
        Para mostrar el sitio, tu navegador se conecta a Google Fonts (tipografías), OpenStreetMap (mapas) y a un
        servidor STUN de Google (chat de voz). Estas conexiones les envían tu dirección IP; RaceFlow no les
        pide instalar cookies. Puedes consultar sus políticas de privacidad en sus sitios web.
      </p>

      <h2>4. Cómo borrar estos datos</h2>
      <p>
        Puedes borrar el almacenamiento local en la configuración de privacidad de tu navegador. Si lo haces,
        se cerrará tu sesión.
      </p>
    </LegalPage>
  )
}
