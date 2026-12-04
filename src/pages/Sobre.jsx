import { useDocumentMeta } from "../hooks/useDocumentMeta";
import { COPY } from "../data/editorial";
import { Pending } from "../components/Editorial";
export default function Sobre(){useDocumentMeta({title:COPY.sobreSEO,description:COPY.sobreDescription});return <section className="institutional-page section-shell"><p className="kicker">Casa Banega</p><h1>La casa</h1><div className="sobre-grid"><div className="sobre-cita-texto"><Pending value={COPY.sobre}/></div><dl className="sobre-ficha"><div><dt>Curador</dt><dd>Lucas Banega</dd></div><div><dt>Base</dt><dd>Buenos Aires, Argentina</dd></div><div><dt>Enfoque</dt><dd><Pending value={COPY.enfoque}/></dd></div><div><dt>Contacto</dt><dd><a href="mailto:hola@casabanega.com">hola@casabanega.com</a></dd></div></dl></div></section>;}
