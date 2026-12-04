import { Link } from "react-router-dom";
import { COPY } from "../data/editorial";

const SUBSCRIBE_ACTION = "https://buttondown.com/api/emails/embed-subscribe/casabanega";

export default function Newsletter(){
  return <section id="cartas" className="private-notes section-shell" aria-labelledby="notes-title">
    <div>
      <p className="kicker">Cartas de Casa Banega</p>
      <h2 id="notes-title">{COPY.cartasTitle}</h2>
      <p className="newsletter-dek">{COPY.cartasLead}</p>
    </div>
    <div>
      <form
        className="embeddable-buttondown-form"
        action={SUBSCRIBE_ACTION}
        method="post"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Suscripción a las cartas"
      >
        <input type="hidden" name="embed" value="1"/>
        <label htmlFor="newsletter-email">Tu correo</label>
        <div className="notes-form">
          <input id="newsletter-email" name="email" type="email" autoComplete="email" placeholder="tu@correo.com" required/>
          <button type="submit">Recibir las cartas</button>
        </div>
        <label className="newsletter-consent"><input type="checkbox" required/> Acepto recibir la carta mensual de Casa Banega. Me puedo dar de baja cuando quiera. Leí la <Link to="/privacidad/">información de privacidad</Link>.</label>
      </form>
      <p className="newsletter-alternate">o escribí a <a href="mailto:hola@casabanega.com">hola@casabanega.com</a>.</p>
    </div>
  </section>;
}
