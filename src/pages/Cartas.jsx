import Newsletter from "../components/Newsletter";
import { useDocumentMeta } from "../hooks/useDocumentMeta";
import { COPY } from "../data/editorial";
export default function Cartas(){useDocumentMeta({title:"Cartas — Casa Banega",description:COPY.cartasDescription});return <div className="letters-page"><h1 className="sr-only">Cartas de Casa Banega</h1><Newsletter/></div>;}
