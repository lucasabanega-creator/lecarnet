export const marker=/\[PENDIENTE — Redactor:[^\]]*\]/g;
const rights=["propia","licencia","permiso","dominio-publico","cc","pendiente"];
export function validateContent(content,{production=false}={}){
 const errors=[],warnings=[],slugs=new Set(content.UNIVERSOS.map(u=>u.slug));
 const universes=new Set(content.UNIVERSOS.map(u=>u.slug));
 const formats=new Set(["editorial-notes","stories","in-conversation","portraits","essays","perspectives","curated-selections","visual-diaries"]);
 for(const p of content.PIEZAS){
  if(slugs.has(p.slug))errors.push(`Slug duplicado: ${p.slug}`);slugs.add(p.slug);
  if(!["borrador","publicada","oculta"].includes(p.estado))errors.push(`Estado inválido: ${p.slug}`);
  if(p.estado==="oculta")continue;
  if(!p.universo)warnings.push(`${p.slug}: falta universo`);else if(!universes.has(p.universo))errors.push(`${p.slug}: universo inválido`);
  if(!p.formato)warnings.push(`${p.slug}: falta formato`);else if(!formats.has(p.formato))errors.push(`${p.slug}: formato inválido`);
  if(p.estado==="publicada"&&!p.titular?.trim())errors.push(`${p.slug}: titular obligatorio`);
  const words=p.bajada?.trim().split(/\s+/).length||0;
  if(words<25||words>50)warnings.push(`${p.slug}: bajada de ${words} palabras (orientación: 25–50)`);
  for(const key of ["seoTitle","metaDescription"])if(!p[key]||String(p[key]).startsWith("[PENDIENTE"))warnings.push(`${p.slug}: falta ${key}`);
  for(const photo of [p.fotoPrincipal,...(p.imagenes||[])].filter(Boolean)){
   if(!photo.credito)warnings.push(`${p.slug}: sin crédito: ${photo.src}`);
   if(!photo.derechos||photo.derechos==="pendiente")warnings.push(`${p.slug}: derechos pendientes: ${photo.src}`);
   if(photo.derechos&&!rights.includes(photo.derechos))errors.push(`${p.slug}: derechos inválidos`);
   if(photo.ancho<960)warnings.push(`${p.slug}: imagen menor de 960px: ${photo.src}`);
   if(photo.generada&&(!photo.alt.startsWith("Imagen generada:")||photo.credito?.nombre!=="Imagen generada."))errors.push(`${p.slug}: imagen generada sin identificar en alt/crédito`);
  }
  if(production&&p.estado==="publicada")for(const key of ["titular","bajada","autoria","fechaISO","slug","universo","formato","seoTitle","metaDescription","slugEditorial"])if(!p[key]?.trim())errors.push(`${p.slug}: campo requerido vacío: ${key}`);
 }
 const visible={...content,PIEZAS:content.PIEZAS.filter(p=>p.estado!=="oculta")};
 const markers=[...new Set(JSON.stringify(visible).match(marker)||[])].sort();
 if(production&&markers.length)errors.push(`Textos pendientes de Redactor: ${markers.length}`);
 if(production)for(const [key,value] of Object.entries(content.COPY))if(typeof value!=="string"||!value.trim())errors.push(`Texto requerido vacío: ${key}`);
 return {errors,warnings,markers};
}
