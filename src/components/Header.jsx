import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { UNIVERSOS } from "../data/editorial";
export const SECONDARY=[["/notas/","Revista"],["/selecciones/","Selecciones"],["/sobre/","La casa"],["/cartas/","Cartas"]];
export default function Header(){
 const {pathname}=useLocation(),[open,setOpen]=useState(false),[hidden,setHidden]=useState(false);
 const menu=useRef(null),toggle=useRef(null);
 useEffect(()=>{setOpen(false);setHidden(false);},[pathname]);
 useEffect(()=>{let last=window.scrollY;const scroll=()=>{const y=window.scrollY;setHidden(y>160&&y>last);last=y;};window.addEventListener("scroll",scroll,{passive:true});return()=>window.removeEventListener("scroll",scroll);},[]);
 useEffect(()=>{
  if(!open)return;
  const previous=document.body.style.overflow;document.body.style.overflow="hidden";
  const surfaces=[document.querySelector("main"),document.querySelector("footer")].filter(Boolean);
  surfaces.forEach(el=>el.inert=true);menu.current?.querySelector("a")?.focus();
  const close=()=>{setOpen(false);toggle.current?.focus();};
  const key=e=>{
   if(e.key==="Escape"){e.preventDefault();close();}
   if(e.key!=="Tab")return;
   const els=[toggle.current,...menu.current.querySelectorAll("a")],first=els[0],last=els.at(-1);
   if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
   else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
  };
  const resize=()=>{if(window.innerWidth>1100)close();};
  document.addEventListener("keydown",key);window.addEventListener("resize",resize);
  return()=>{document.body.style.overflow=previous;surfaces.forEach(el=>el.inert=false);document.removeEventListener("keydown",key);window.removeEventListener("resize",resize);};
 },[open]);
 return <header className={`site-header ${hidden&&!open?"header-hidden":""} ${open?"menu-open":""}`}><a className="skip-link" href="#contenido">Ir al contenido</a><div className="header-top section-shell"><Link className="wordmark" to="/">Casa Banega</Link><nav className="desktop-nav" aria-label="Navegación principal">{SECONDARY.map(([to,label])=><NavLink key={to} to={to}>{label}</NavLink>)}</nav><button className="menu-toggle" ref={toggle} aria-expanded={open} aria-controls="mobile-menu" onClick={()=>setOpen(v=>!v)}>{open?"Cerrar":"Menú"}</button></div><nav className="universe-nav" aria-label="Universos editoriales"><div className="section-shell">{UNIVERSOS.map(u=><NavLink key={u.slug} to={`/${u.slug}/`}>{u.nombre}</NavLink>)}</div></nav><nav ref={menu} id="mobile-menu" className="mobile-nav" aria-label="Navegación móvil" hidden={!open}>{UNIVERSOS.map(u=><NavLink className="universe" key={u.slug} to={`/${u.slug}/`}>{u.nombre}</NavLink>)}<div className="mobile-secondary">{SECONDARY.map(([to,label])=><NavLink className="secondary" key={to} to={to}>{label}</NavLink>)}</div><p>Buenos Aires / Argentina</p></nav></header>;
}
