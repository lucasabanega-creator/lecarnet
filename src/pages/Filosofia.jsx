import { useDocumentMeta } from "../hooks/useDocumentMeta";
import { COPY, MANIFIESTO, PRINCIPIOS } from "../data/editorial";
export default function Filosofia(){
 useDocumentMeta({title:"Criterio editorial — Casa Banega",description:COPY.filosofiaDescription});
 return <section className="institutional-page section-shell"><p className="kicker">Casa Banega</p><h1>Criterio editorial</h1>
  <div className="editorial-manifesto">{MANIFIESTO.map(p=><p key={p}>{p}</p>)}</div>
  <div className="article-body">{PRINCIPIOS.map(p=><section key={p.nombre}><h2>{p.nombre}</h2>{p.parrafos.map(text=><p className="item-texto" key={text}>{text}</p>)}</section>)}
   <section><h2>Perspectiva</h2>{COPY.perspectiva.split("\n\n").map(p=><p className="item-texto" key={p}>{p}</p>)}</section>
   <section><h2>Verificación y correcciones</h2><p className="item-texto">{COPY.verificacion}</p><a href="mailto:hola@casabanega.com">hola@casabanega.com</a></section>
  </div>
 </section>;
}
