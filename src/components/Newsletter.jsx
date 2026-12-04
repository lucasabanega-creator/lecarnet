import { useState } from "react";
import { Link } from "react-router-dom";
import { COPY } from "../data/editorial";
export default function Newsletter(){
  const [status,setStatus]=useState("idle");
  const enabled=import.meta.env.VITE_NEWSLETTER_ENABLED==="true" && import.meta.env.VITE_DEPLOY_PREVIEW==="true";
  async function submit(event){
    event.preventDefault();if(status==="sending")return;
    if(!enabled || import.meta.env.DEV){setStatus("unavailable");return;}
    const data=new FormData(event.currentTarget);setStatus("sending");
    try{const response=await fetch("/",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:new URLSearchParams(data).toString()});if(!response.ok)throw new Error("subscription");setStatus("success");}catch{setStatus("error");}
  }
  return <section id="cartas" className="private-notes section-shell" aria-labelledby="notes-title"><div><p className="kicker">Cartas de Casa Banega</p><h2 id="notes-title">{COPY.cartasTitle}</h2><p className="newsletter-dek">{COPY.cartasLead}</p></div><div>{enabled ? <form name="cartas" method="POST" onSubmit={submit} aria-label="Suscripción a las cartas"><input type="hidden" name="form-name" value="cartas"/><p hidden><label>No completar <input name="bot-field" tabIndex={-1} autoComplete="off"/></label></p><label htmlFor="newsletter-email">Correo electrónico</label><div className="notes-form"><input aria-describedby="newsletter-status" aria-invalid={status==="error"} id="newsletter-email" name="email" type="email" autoComplete="email" placeholder="tu@correo.com" required disabled={status==="success"}/><button type="submit" disabled={status==="sending" || status==="success"}>{status==="sending" ? "Enviando…" : status==="success" ? "Recibido" : "Suscribirme"}</button></div><label className="newsletter-consent"><input type="checkbox" name="consentimiento" value="si" required/> Autorizo a Casa Banega a guardar mi correo para registrar el pedido de las cartas, y leí la <Link to="/privacidad/">información de privacidad</Link>.</label></form> : <div className="newsletter-contact"><p>Para pedir las cartas, escribí a la casa.</p><a className="editorial-link" href="mailto:hola@casabanega.com?subject=Cartas%20de%20Casa%20Banega">Pedir las cartas por correo</a></div>}<p role="status" aria-live="polite" id="newsletter-status" className={`form-status ${status==="error"?"is-error":""}`}>{status==="success" ? "Recibimos tu solicitud para las cartas. Podés pedir la baja escribiendo a hola@casabanega.com." : status==="error" ? "No pudimos registrar tu solicitud. Intentá nuevamente o escribí a hola@casabanega.com." : status==="unavailable" ? "El registro no está disponible en esta vista. Escribí a hola@casabanega.com para pedir las cartas." : ""}</p></div></section>;
}
