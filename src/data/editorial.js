import approved from './approved-copy.js';
import { OBJETOS } from './items.js';
import { NOTAS } from './notas.js';
import images from './images.js';
export const pending = id => `[PENDIENTE — Redactor: ${id}]`;
export const UNIVERSOS = [
 ['fashion-beauty','Fashion & Beauty','Moda, perfumería, marroquinería, sastrería, relojería, joyería, materiales, diseñadores, artesanos y procesos creativos.'],
 ['places-spaces','Places & Spaces','Arquitectura, interiores, ciudades, hoteles, residencias, jardines, destinos y espacios con identidad.'],
 ['gastronomy-art-of-living','Gastronomy & Art of Living','Gastronomía, cafés, restaurantes, vinos, productores, hospitalidad, tradiciones culinarias y rituales cotidianos.'],
 ['art-culture','Art & Culture','Arte, literatura, filosofía, diseño, historia, exposiciones, coleccionismo y manifestaciones culturales.'],
 ['sport-heritage','Sport & Heritage','Polo, equitación, tenis, automovilismo y disciplinas deportivas con una dimensión histórica, cultural, técnica o artesanal relevante.']
].map(([slug,nombre,descripcion],i)=>({slug,nombre,descripcion,metaDescription:approved.universos[i]}));
export const FORMATOS = ['Editorial Notes','Stories','In Conversation','Portraits','Essays','Perspectives','Curated Selections','Visual Diaries'].map(nombre=>({nombre,slug:nombre.toLowerCase().replaceAll(' ','-')}));
export const universe = slug => UNIVERSOS.find(u=>u.slug===slug);
export const format = slug => FORMATOS.find(f=>f.slug===slug);
export const piecePath = p => `/${p.universo}/${p.slug}/`;
const photo=(src,alt,credito)=>src?{src,alt,ancho:images[src]?.width||0,alto:images[src]?.height||0,variants:images[src]?.variants||[],credito:credito?{...credito,derechos:credito.derechos||'pendiente'}:null,derechos:credito?.derechos||'pendiente'}:null;
const seo=oldSlug=>({...approved.piezas[oldSlug],slugAnterior:oldSlug,slugEditorial:approved.piezas[oldSlug].slug});
// Slugs and copy from Redactor; source slugs are retained for direct redirects.
export const PIEZAS = [
 ...NOTAS.map(n=>({...n,...seo(n.slug),universo:n.slug.startsWith('richemont-')?null:'fashion-beauty',formato:n.slug.startsWith('richemont-')?null:'editorial-notes',estado:n.slug.startsWith('richemont-')?'oculta':'publicada',titular:n.titulo,autoria:'Lucas Banega',fotoPrincipal:photo(n.imagen,n.titulo,n.creditoImagen),imagenes:[],creditos:{colaboradores:[],fotografias:[]},procedencia:approved.procedencia})),
 ...OBJETOS.map(i=>({...i,creditoImagen:i.creditoImagen?{...i.creditoImagen,derechos:'pendiente'}:null,...seo(i.slug),universo:i.cat==='perfumes'?'fashion-beauty':'gastronomy-art-of-living',formato:'curated-selections',estado:'publicada',datosTecnicos:i.datosTecnicos?.map(d=>i.slug==="presencia-gran-cafe"&&d.label==="Dirección"?{...d,valor:"Av. Alvear y Montevideo"}:d),titular:i.nombre,bajada:approved.piezas[i.slug].bajada,autoria:i.curador,fechaISO:i.publicadoISO||i.verificadoISO,fechaRevision:"2026-12-04",cuerpo:[i.historia,i.porQueElegido].filter(Boolean).map(text=>i.slug==="presencia-gran-cafe"?text.replace("Av. Alvear 1600, esquina Montevideo","Av. Alvear y Montevideo"):text),fotoPrincipal:i.slug==='nano-cafe'?{...photo(i.imagenBanner||i.imagen,i.imagenAlt||i.nombre,i.creditoImagen),ancho:310,alto:552}:photo(i.imagenBanner||i.imagen,i.imagenAlt||i.nombre,i.creditoImagen),imagenes:(i.galeria||[]).map(src=>photo(src,i.nombre,null)),creditos:{colaboradores:[],fotografias:i.creditoImagen?[i.creditoImagen.nombre]:[]},fuentes:i.fuente||[],procedencia:approved.procedencia}))
];
export const PUBLICADAS=PIEZAS.filter(p=>p.estado==='publicada');
export const COPY=approved.COPY;
export const SOBRE_SECTIONS=approved.sobreSections;
export const PRINCIPIOS=approved.principios;
export const MANIFIESTO=[
 'Casa Banega nace del interés por comprender aquello que confiere carácter y significado a nuestra vida cotidiana.',
 'A través del periodismo, la fotografía y la reflexión, exploramos las relaciones entre la cultura, la artesanía, la estética, el pensamiento y la actividad empresarial.',
 'Nos interesan las personas que crean, los lugares que conservan una identidad, los objetos concebidos para perdurar y las ideas capaces de atravesar generaciones.',
 'Valoramos el conocimiento que precede a cada obra, la sensibilidad que orienta cada decisión y el trabajo que da forma a aquello que admiramos.',
 'Nuestra mirada es independiente, curiosa y abierta al mundo. Encontramos en la historia una manera de comprender el presente y en la belleza una razón para observar con mayor atención.',
 'Casa Banega es un espacio para las historias que merecen tiempo, conocimiento y una lectura detenida.'
];
