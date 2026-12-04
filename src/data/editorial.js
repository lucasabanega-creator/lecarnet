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
].map(([slug,nombre,descripcion])=>({slug,nombre,descripcion,metaDescription:pending(`U-02 ${slug} meta descripción`)}));
export const FORMATOS = ['Editorial Notes','Stories','In Conversation','Portraits','Essays','Perspectives','Curated Selections','Visual Diaries'].map(nombre=>({nombre,slug:nombre.toLowerCase().replaceAll(' ','-')}));
export const universe = slug => UNIVERSOS.find(u=>u.slug===slug);
export const format = slug => FORMATOS.find(f=>f.slug===slug);
export const piecePath = p => `/${p.universo}/${p.slug}/`;
const photo=(src,alt,credito)=>src?{src,alt,ancho:images[src]?.width||0,alto:images[src]?.height||0,variants:images[src]?.variants||[],credito:credito?{...credito,derechos:credito.derechos||'pendiente'}:null,derechos:credito?.derechos||'pendiente'}:null;
const seo=slug=>({slugEditorial:pending(`N-01 ${slug} slug definitivo`),seoTitle:pending(`T-03 ${slug} título SEO`),metaDescription:pending(`T-03 ${slug} meta descripción`)});
// Preserve existing routes provisionally until Redactor supplies approved slugs.
export const PIEZAS = [
 ...NOTAS.map(n=>({...n,...seo(n.slug),universo:n.slug.startsWith('richemont-')?null:'fashion-beauty',formato:n.slug.startsWith('richemont-')?null:'editorial-notes',estado:n.slug.startsWith('richemont-')?'oculta':'publicada',titular:n.titulo,autoria:'Lucas Banega',fotoPrincipal:photo(n.imagen,n.titulo,n.creditoImagen),imagenes:[],creditos:{colaboradores:[],fotografias:[]},procedencia:pending(`T-02 ${n.slug} procedencia`)})),
 ...OBJETOS.map(i=>({...i,creditoImagen:i.creditoImagen?{...i.creditoImagen,derechos:'pendiente'}:null,...seo(i.slug),universo:i.cat==='perfumes'?'fashion-beauty':'gastronomy-art-of-living',formato:'curated-selections',estado:'publicada',titular:i.nombre,bajada:i.desc,autoria:i.curador,fechaISO:i.publicadoISO||i.verificadoISO,fechaRevision:i.verificadoISO,cuerpo:[i.historia,i.porQueElegido].filter(Boolean),fotoPrincipal:i.slug==='nano-cafe'?{...photo(i.imagenBanner||i.imagen,i.imagenAlt||i.nombre,i.creditoImagen),ancho:310,alto:552}:photo(i.imagenBanner||i.imagen,i.imagenAlt||i.nombre,i.creditoImagen),imagenes:(i.galeria||[]).map(src=>photo(src,i.nombre,null)),creditos:{colaboradores:[],fotografias:i.creditoImagen?[i.creditoImagen.nombre]:[]},fuentes:i.fuente||[],procedencia:pending(`T-02 ${i.slug} procedencia`)}))
];
export const PUBLICADAS=PIEZAS.filter(p=>p.estado==='publicada');
export const COPY=Object.fromEntries(Object.entries({homeTitle:'H-02 lema de la portada',homeLead:'H-02 bajada de la portada',homeSEO:'O-01 título SEO',homeDescription:'O-01 meta descripción',socialCard:'O-01 bajada social-card.png',sobre:'S-01 contenido completo de La casa',enfoque:'S-02 Enfoque',sobreSEO:'S-03 título SEO',sobreDescription:'S-03 meta descripción',filosofiaDescription:'P-02 meta descripción',perspectiva:'P-01 perspectiva',verificacion:'P-01 verificación',cartasTitle:'C-01 H2 Cartas',cartasLead:'C-01 bajada Cartas',cartasDescription:'C-01 meta descripción Cartas',privacidad:'V-01 texto de privacidad',revistaTitle:'L-01 H1 Revista',revistaLead:'L-03 intro Revista',revistaDescription:'L-03 meta descripción Revista',seleccionesTitle:'F-01 H1 Selecciones',seleccionesLead:'F-01 bajada Selecciones'}).map(([k,v])=>[k,pending(v)]));
export const PRINCIPIOS=['Independencia','Profundidad','Sensibilidad','Permanencia','Rigor','Originalidad'].map(nombre=>({nombre,texto:pending(`P-01 ${nombre}`)}));
export const MANIFIESTO=[
 'Casa Banega nace del interés por comprender aquello que confiere carácter y significado a nuestra vida cotidiana.',
 'A través del periodismo, la fotografía y la reflexión, exploramos las relaciones entre la cultura, la artesanía, la estética, el pensamiento y la actividad empresarial.',
 'Nos interesan las personas que crean, los lugares que conservan una identidad, los objetos concebidos para perdurar y las ideas capaces de atravesar generaciones.',
 'Valoramos el conocimiento que precede a cada obra, la sensibilidad que orienta cada decisión y el trabajo que da forma a aquello que admiramos.',
 'Nuestra mirada es independiente, curiosa y abierta al mundo. Encontramos en la historia una manera de comprender el presente y en la belleza una razón para observar con mayor atención.',
 'Casa Banega es un espacio para las historias que merecen tiempo, conocimiento y una lectura detenida.'
];
