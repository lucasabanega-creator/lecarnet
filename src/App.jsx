import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Gateway from "./pages/Gateway";
import Sobre from "./pages/Sobre";
import Filosofia from "./pages/Filosofia";
import Cartas from "./pages/Cartas";
import Privacidad from "./pages/Privacidad";
import NotFound from "./pages/NotFound";
import Collection from "./pages/Collection";
import Piece from "./pages/Piece";
import { UNIVERSOS } from "./data/editorial";
import "./casa-banega.css";
function Reveal(){
 const {pathname}=useLocation();
 useEffect(()=>{
  document.documentElement.classList.add("js");
  const date=new Intl.DateTimeFormat("en-CA",{timeZone:"America/Argentina/Buenos_Aires",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date());
  const part=t=>date.find(p=>p.type===t)?.value;
  const day=part("year")+"-"+part("month")+"-"+part("day");
  document.querySelector(".cb-root")?.classList.toggle("festive-expired",day>="2027-01-07"||day<"2026-12-14");
  if(window.matchMedia("(prefers-reduced-motion: reduce)").matches || !window.IntersectionObserver)return;
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.remove("reveal-pending");observer.unobserve(entry.target);}}),{threshold:.08});
  document.querySelectorAll(".editorial-photo,.house-intro h2,.private-notes h2,.universe-row,.essay-list article").forEach(el=>{if(el.getBoundingClientRect().top>window.innerHeight){el.classList.add("reveal-pending");observer.observe(el);}});
  return()=>observer.disconnect();
 },[pathname]);return null;
}
function ScrollToTop(){const {pathname}=useLocation();useEffect(()=>{window.scrollTo(0,0);},[pathname]);return null;}
export default function App(){return <div className="cb-root"><ScrollToTop/><Reveal/><Header/><main id="contenido" tabIndex={-1}><Routes><Route path="/" element={<Gateway/>}/><Route path="/notas" element={<Collection/>}/><Route path="/selecciones" element={<Collection selection/>}/>{UNIVERSOS.map(u=><Route key={u.slug} path={`/${u.slug}`} element={<Collection universo={u.slug}/>}/>)}<Route path="/:universo/:slug" element={<Piece/>}/><Route path="/sobre" element={<Sobre/>}/><Route path="/filosofia" element={<Filosofia/>}/><Route path="/cartas" element={<Cartas/>}/><Route path="/privacidad" element={<Privacidad/>}/><Route path="*" element={<NotFound/>}/></Routes></main><Footer/></div>;}
