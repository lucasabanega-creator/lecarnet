import { useState } from "react";
import { Link } from "react-router-dom";
import { UNIVERSOS, universe, format, piecePath } from "../data/editorial";
export function Pending({value}){return <span className="editorial-pending">{value}</span>;}
export function Universes({descriptions=true}){return <div className="universe-list">{UNIVERSOS.map(u=><Link className="universe-row" key={u.slug} to={`/${u.slug}/`}><span className="name">{u.nombre}</span>{descriptions&&<span className="description">{u.descripcion}</span>}<span className="arrow" aria-hidden="true">→</span></Link>)}</div>;}
export function Kicker({piece}){return <p className="kicker"><Link to={`/${piece.universo}/`}>{universe(piece.universo)?.nombre}</Link> · {format(piece.formato)?.nombre}</p>;}
export const clearedPhoto=p=>p?.fotoPrincipal?.credito&&["propia","licencia","permiso","dominio-publico","cc"].includes(p.fotoPrincipal.derechos);
export function Photo({photo,kind="principal",eager=false}){
 const [fallback,setFallback]=useState(false);
 if(!photo)return null;
 if(photo.ancho<960&&kind==="principal")return <p className="editorial-pending">[PENDIENTE — imagen de resolución suficiente]</p>;
 const c=photo.credito;
 const variants=import.meta.env.VITE_IMAGE_CDN==="true"&&!fallback?(photo.variants||[]):[]; const sizes=kind==="card"?"(max-width:760px) 88vw, (max-width:1100px) 44vw, 30vw":"(max-width:760px) 88vw, (max-width:1440px) 88vw, 1200px";
 const srcset=ext=>variants.map(v=>`${v[ext]} ${v.width}w`).join(", ");
 return <figure className={`editorial-photo photo-${kind}`} style={{"--focus":photo.focus||"center","--ratio":photo.ratio||undefined}}><picture>{variants.length>0&&<source type="image/webp" srcSet={srcset("webp")} sizes={sizes}/>}<img src={photo.src} srcSet={srcset("jpg")||undefined} sizes={variants.length?sizes:undefined} alt={photo.alt} width={photo.ancho} height={photo.alto} loading={eager?"eager":"lazy"} fetchpriority={eager?"high":undefined} onError={()=>setFallback(true)} decoding="async"/></picture><figcaption className="image-credit">{photo.generada?"Imagen generada.":c?<>{c.tipo==="propia"?"Foto:":c.tipo==="archivo"?"Archivo:":"Fuente de imagen:"} {c.url?<a href={c.url} rel="noreferrer" target="_blank">{c.nombre} ↗</a>:c.nombre}</>:<span className="editorial-pending">Fuente de imagen: [PENDIENTE — crédito de imagen]</span>}</figcaption></figure>;
}
export function PieceCard({piece,image=true}){return <article className="card-chica">{image&&clearedPhoto(piece)&&<Photo photo={piece.fotoPrincipal} kind="card"/>}<Kicker piece={piece}/>{piece.lugar&&<p className="byline">{piece.lugar}</p>}<h3><Link to={piecePath(piece)}>{piece.titular}</Link></h3><p>{piece.bajada}</p><Link className="editorial-link" to={piecePath(piece)}>Leer la nota →</Link></article>;}
