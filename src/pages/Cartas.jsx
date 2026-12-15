import Newsletter from "../components/Newsletter";
import { useDocumentMeta } from "../hooks/useDocumentMeta";
import { COPY } from "../data/editorial";
export default function Cartas(){useDocumentMeta({title:"Cartas — Casa Banega",description:COPY.cartasDescription});return <div className="letters-page"><h1 className="sr-only">Cartas de Casa Banega</h1><section className="festive-letter section-shell" data-festive=""><p className="kicker">Correspondencia · Diciembre 2026</p><h2>Hay palabras que merecen ser escritas.</h2><p>En estas fiestas, recuperamos el gesto de escribir y de recordar a quienes forman parte de nuestra vida.</p></section><Newsletter/></div>;}
