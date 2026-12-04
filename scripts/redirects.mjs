export const redirects=[
 ["/experiencias","/selecciones/"],["/experiencias/","/selecciones/"],
 ["/gastronomia","/gastronomy-art-of-living/"],["/gastronomia/","/gastronomy-art-of-living/"],
 ["/perfumes","/fashion-beauty/"],["/perfumes/","/fashion-beauty/"],
 ...["richemont-crecer-y-conservar-margen","hermes-vitrina-como-relato","bvlgari-del-hotel-al-objeto"].flatMap(slug=>["","/"].map(end=>[`/notas/${slug}${end}`,slug.startsWith("richemont")?"/fashion-beauty/":`/fashion-beauty/${slug}/`]))
];
export function redirectedPath(path){
 const exact=redirects.find(([from])=>from===path);if(exact)return exact[1];
 const match=path.match(/^\/(gastronomia|perfumes)\/([^/]+)\/?$/);
 return match?`/${match[1]==="perfumes"?"fashion-beauty":"gastronomy-art-of-living"}/${match[2]}/`:null;
}
