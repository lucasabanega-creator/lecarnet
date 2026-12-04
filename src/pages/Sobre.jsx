import { Link } from "react-router-dom";
import { useDocumentMeta } from "../hooks/useDocumentMeta";
import { COPY, SOBRE_SECTIONS, PUBLICADAS, universe, piecePath } from "../data/editorial";
import { Universes } from "../components/Editorial";
export default function Sobre(){
 useDocumentMeta({title:COPY.sobreSEO,description:COPY.sobreDescription});
 return <section className="institutional-page section-shell">
  <p className="kicker">Casa Banega</p><h1>La casa</h1>
  <div className="sobre-grid"><div className="sobre-cita-texto">{COPY.sobre}</div>
   <dl className="sobre-ficha"><div><dt>Curador</dt><dd>Lucas Banega</dd></div><div><dt>Base</dt><dd>Buenos Aires, Argentina</dd></div><div><dt>Enfoque</dt><dd>{COPY.enfoque}</dd></div><div><dt>Contacto</dt><dd><a href="mailto:hola@casabanega.com">hola@casabanega.com</a><br/><a href="https://instagram.com/casabanega" target="_blank" rel="noreferrer">@casabanega</a></dd></div></dl>
  </div>
  <div className="article-body">{SOBRE_SECTIONS.map(s=><section key={s.titulo}><h2>{s.titulo}</h2>{s.parrafos.map(p=><p className="item-texto" key={p}>{p}</p>)}</section>)}</div>
  <section className="about-universes"><h2>Universos editoriales</h2><Universes/></section>
  <section className="archive-revisions article-body"><h2>Revisiones del archivo</h2><ul>{[...PUBLICADAS].sort((a,b)=>(b.fechaRevision||b.fechaISO).localeCompare(a.fechaRevision||a.fechaISO)).slice(0,5).map(p=><li key={p.slug}><time dateTime={p.fechaRevision||p.fechaISO}>{p.fechaRevision||p.fechaISO}</time><Link to={piecePath(p)}>{p.titular}</Link><span>{universe(p.universo).nombre}</span></li>)}</ul></section>
 </section>;
}
