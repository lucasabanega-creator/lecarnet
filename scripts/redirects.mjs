import { PUBLICADAS } from "../src/data/editorial.js";
const paired=(from,to)=>["","/"].map(end=>[from+end,to]);
export const redirects=[
 ...PUBLICADAS.filter(p=>p.cat).flatMap(p=>paired(`/${p.cat}/${p.slugAnterior}`,`/${p.universo}/${p.slug}/`)),
 ...PUBLICADAS.filter(p=>p.slugAnterior!==p.slug).flatMap(p=>paired(`/${p.universo}/${p.slugAnterior}`,`/${p.universo}/${p.slug}/`)),
 ...paired("/experiencias","/selecciones/"),...paired("/gastronomia","/gastronomy-art-of-living/"),...paired("/perfumes","/fashion-beauty/"),
 ...paired("/notas/richemont-crecer-y-conservar-margen","/fashion-beauty/"),
 ...PUBLICADAS.filter(p=>!p.cat).flatMap(p=>paired(`/notas/${p.slugAnterior}`,`/${p.universo}/${p.slug}/`))
];
export function redirectedPath(path){return redirects.find(([from])=>from===path)?.[1]||null;}
