import { Link, useSearchParams } from "react-router-dom";
import { UNIVERSOS, FORMATOS, PUBLICADAS, COPY, universe, piecePath } from "../data/editorial";
import { PieceCard, Pending, Photo, Kicker, clearedPhoto } from "../components/Editorial";
import { useDocumentMeta } from "../hooks/useDocumentMeta";
import { absoluteUrl } from "../site";
export default function Collection({universo,selection=false}){
 const [params,setParams]=useSearchParams(),u=universe(universo);
 const selectedFormat=params.get("formato")||"",selectedUniverse=params.get("universo")||"";
 const base=PUBLICADAS.filter(p=>(!u||p.universo===u.slug)&&(!selection||p.formato==="curated-selections"));
 const pieces=base.filter(p=>(!selectedFormat||p.formato===selectedFormat)&&(!selectedUniverse||p.universo===selectedUniverse));
 const path=u?`/${u.slug}/`:selection?"/selecciones/":"/notas/";
 const title=u?`${u.nombre} — Casa Banega`:selection?"Selecciones — Casa Banega":"Revista — Casa Banega";
 const description=u?.metaDescription||(selection?COPY.seleccionesDescription:COPY.revistaDescription);
 useDocumentMeta({title,description,noindex:params.size>0,structuredData:{"@context":"https://schema.org","@type":"CollectionPage",name:title,description,url:absoluteUrl(path),hasPart:base.map(p=>({"@type":"Article",url:absoluteUrl(`/${p.universo}/${p.slug}/`),headline:p.titular}))}});
 function filters(label,key,options){return <fieldset className="filters"><legend className="kicker">{label}</legend>{[{slug:"",nombre:"Todos"},...options].map(o=><button key={o.slug} type="button" aria-pressed={(params.get(key)||"")===o.slug} onClick={()=>{const next=new URLSearchParams(params);o.slug?next.set(key,o.slug):next.delete(key);setParams(next);}}>{o.nombre}</button>)}</fieldset>;}
 return <section className="collection-page section-shell"><header><p className="kicker">{u?"Universo":"Casa Banega"}</p><h1 className="headline-principal">{u?.nombre||(selection?"Selecciones":"La revista")}</h1>{!u&&<Pending value={selection?COPY.seleccionesTitle:COPY.revistaTitle}/>}<p className="lead">{u?.descripcion||(selection?COPY.seleccionesLead:COPY.revistaLead)}</p>{u&&<Pending value={u.metaDescription}/>}</header>{base.length>0&&<>{!u&&filters("Universo","universo",UNIVERSOS)}{!selection&&filters("Formato","formato",FORMATOS)}{u&&pieces[0]&&<section className="universe-feature">{clearedPhoto(pieces[0])&&<Photo photo={pieces[0].fotoPrincipal}/>}<Kicker piece={pieces[0]}/><h2><Link to={piecePath(pieces[0])}>{pieces[0].titular}</Link></h2><p className="lead">{pieces[0].bajada}</p><Link className="editorial-link" to={piecePath(pieces[0])}>Leer la nota</Link></section>}<div className={u||selection?"grid-cards":"essay-list"}>{(u?pieces.slice(1):pieces).map(piece=><PieceCard key={piece.slug} piece={piece}/>)}</div></>}{u&&base.length===0&&<p className="collection-empty">{COPY.emptyUniverse}</p>}{u&&<Link className="editorial-link" to="/notas/">Ver todas en la revista</Link>}</section>;
}
