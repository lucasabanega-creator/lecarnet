import { useDocumentMeta } from "../hooks/useDocumentMeta";
import { Universes } from "../components/Editorial";
export default function NotFound(){useDocumentMeta({title:"Página no encontrada — Casa Banega",noindex:true});return <section className="institutional-page section-shell"><h1>Página no encontrada</h1><Universes descriptions={false}/></section>;}
