import { useDocumentMeta } from "../hooks/useDocumentMeta";
import { COPY } from "../data/editorial";
export default function Privacidad(){
 const enabled=import.meta.env.VITE_NEWSLETTER_ENABLED==="true" && import.meta.env.VITE_DEPLOY_PREVIEW==="true";
 useDocumentMeta({title:"Privacidad — Casa Banega",description:COPY.privacidadDescription});
 return <section className="institutional-page section-shell"><p className="kicker">La casa</p><h1>Privacidad</h1><div className="legal-copy">
  <p>{COPY.privacidad}</p>
  <h2>Qué datos se reciben</h2>
  <p>Quien quiere pedir las cartas o escribir a la casa puede hacerlo por correo a hola@casabanega.com. En ese caso Casa Banega recibe la dirección de correo de origen y el contenido del mensaje.</p>
  {enabled ? <p>En esta vista de revisión está disponible el formulario de las cartas. Se solicitan la dirección de correo electrónico y el consentimiento. Los pedidos se guardan en Netlify Forms. El formulario incluye un campo oculto contra el envío automático de mensajes.</p> : <p>El formulario de las cartas está desactivado. El sitio no pide registro ni cuenta y no muestra publicidad.</p>}
  <h2>Para qué se usan</h2>
  <p>El correo y el mensaje se usan para responder y, cuando alguien pide las cartas, para registrar ese pedido. Hoy no existe una plataforma de envío de correos. El registro de un pedido no supone un envío automático ni una frecuencia de publicación.</p>
  <h2>Conservación</h2>
  <p>Los pedidos de las cartas se conservan durante seis meses desde su recepción, o hasta que la persona solicite la baja o la eliminación de sus datos, si ocurre antes. El contacto para ejercer esos derechos es hola@casabanega.com.</p>
  <h2>Alojamiento y servicios de terceros</h2>
  <p>El sitio está alojado en Netlify, que procesa datos técnicos de las visitas para entregar las páginas y proteger el servicio. Cuando se usa el formulario, Netlify Forms almacena el pedido.</p>
  <p>Las tipografías se cargan desde Adobe Fonts y Google Fonts. Al abrir una página, esos servicios reciben la dirección IP y datos técnicos del navegador. El código del sitio no instala cookies propias ni incorpora herramientas de analítica o publicidad.</p>
  <p>Podés consultar las políticas de <a href="https://www.netlify.com/privacy/" target="_blank" rel="noreferrer">Netlify</a>, <a href="https://www.adobe.com/privacy/policies/adobe-fonts.html" target="_blank" rel="noreferrer">Adobe Fonts</a> y <a href="https://developers.google.com/fonts/faq/privacy" target="_blank" rel="noreferrer">Google Fonts</a>.</p>
  {enabled && <p>En las vistas de revisión, Netlify puede añadir herramientas de colaboración, medición y diagnóstico que se rigen por su política de privacidad.</p>}
  <h2>Enlaces externos</h2><p>Los enlaces a Instagram, a los sitios oficiales de los lugares y a las fuentes de cada pieza llevan a páginas con sus propias condiciones de privacidad.</p>
  <h2>Derechos y baja</h2><p>Quien envió datos puede pedir acceso, corrección o eliminación, y dejar de recibir comunicaciones, escribiendo a hola@casabanega.com.</p>
  <p>La Agencia de Acceso a la Información Pública atiende consultas y reclamos sobre protección de datos personales. <a href="https://www.argentina.gob.ar/aaip/datospersonales/derechos" target="_blank" rel="noreferrer">Información sobre tus derechos</a>.</p>
  <p>Última actualización: 4 de diciembre de 2026.</p>
 </div></section>;
}
