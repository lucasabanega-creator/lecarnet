import { PUBLICADAS } from "../src/data/editorial.js";
export const redirects=[
 ...PUBLICADAS.filter(p=>p.cat).flatMap(p=>["","/"].map(end=>[`/${p.cat}/${p.slug}${end}`,`/${p.universo}/${p.slug}/`])),
 ["/experiencias","/selecciones/"],["/experiencias/","/selecciones/"],
 ["/gastronomia","/gastronomy-art-of-living/"],["/gastronomia/","/gastronomy-art-of-living/"],
 ["/perfumes","/fashion-beauty/"],["/perfumes/","/fashion-beauty/"],
 ...["richemont-crecer-y-conservar-margen","hermes-vitrina-como-relato","bvlgari-del-hotel-al-objeto"].flatMap(slug=>["","/"].map(end=>[`/notas/${slug}${end}`,slug.startsWith("richemont")?"/fashion-beauty/":`/fashion-beauty/${slug}/`]))
];
export function redirectedPath(path){
 const exact=redirects.find(([from])=>from===path);if(exact)return exact[1];
 return null;
}
