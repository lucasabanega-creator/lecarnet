import test from "node:test";
import assert from "node:assert/strict";
import { readFile, readdir, stat, access } from "node:fs/promises";
import { join } from "node:path";
import { execFileSync } from "node:child_process";
import { validateContent } from "./content-validation.mjs";
import { redirectedPath } from "./redirects.mjs";
import { PIEZAS, PUBLICADAS, UNIVERSOS, FORMATOS, COPY, PRINCIPIOS, MANIFIESTO } from "../src/data/editorial.js";
async function collect(dir){const out=[];for(const e of await readdir(dir,{withFileTypes:true})){const p=join(dir,e.name);if(e.isDirectory())out.push(...await collect(p));else if(p.endsWith(".html"))out.push(p);}return out;}
const pages=await collect("dist");
test("Every route has prerendered content, a canonical URL and valid local links",async()=>{
 const titles=new Set();
 for(const file of pages){
  const html=await readFile(file,"utf8");
  assert.match(html,/<h1[\s>]/,file);assert.match(html,/<html lang="es-AR">/);
  const title=html.match(/<title>(.*?)<\/title>/)?.[1];assert.ok(title,file);assert.ok(!titles.has(title),title);titles.add(title);
  assert.match(html,/rel="canonical" href="https:\/\/casabanega.com\/(?:[^"]*\/)?"/);
  for(const [,url] of html.matchAll(/(?:src|href)="([^"]+)"/g)){
   if(!url.startsWith("/")||url.startsWith("//"))continue;
   const target=join("dist",new URL(url,"https://casabanega.com").pathname);
   try{const info=await stat(target);if(info.isDirectory())await access(join(target,"index.html"));}catch{assert.fail(file+": missing "+url);}
  }
  for(const [,json] of html.matchAll(/<script type="application\/ld\+json" data-page-schema="true">(.*?)<\/script>/g))JSON.parse(json);
 }
});
test("Richemont is archived, absent from pages and client JS, and redirects directly",async()=>{
 const archive=JSON.parse(await readFile("archive/richemont-crecer-y-conservar-margen.json","utf8"));assert.equal(archive.estado,"oculta");assert.ok(archive.cuerpo.length);
 for(const file of pages)assert.doesNotMatch(await readFile(file,"utf8"),/richemont-crecer-y-conservar-margen|Crecer y conservar el margen/);
 for(const name of await readdir("dist/assets"))if(name.endsWith(".js"))assert.doesNotMatch(await readFile("dist/assets/"+name,"utf8"),/Richemont|30,5%/);
 assert.equal(redirectedPath("/notas/richemont-crecer-y-conservar-margen/"),"/fashion-beauty/");
 assert.equal(redirectedPath("/notas/richemont-crecer-y-conservar-margen"),"/fashion-beauty/");
 assert.equal(redirectedPath("/gastronomia/casa-cavia"),"/gastronomy-art-of-living/casa-cavia/");
 assert.equal(redirectedPath("/gastronomia/casa-cavia.jpg"),null);
 assert.equal(redirectedPath("/perfumes/bvlgari-the-imperial-banner.jpg"),null);
});
test("Sitemap matches published routes and includes lastmod",async()=>{
 const xml=await readFile("dist/sitemap.xml","utf8"),urls=[...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
 assert.equal(urls.length,pages.length-1);assert.equal((xml.match(/<lastmod>/g)||[]).length,urls.length);
 assert.doesNotMatch(xml,/richemont|formato=|\/404/);for(const url of urls)await access(join("dist",new URL(url).pathname,"index.html"));
});
test("Manifesto appears in full only on philosophy; selection pages contain no visit actions",async()=>{
 const home=await readFile("dist/index.html","utf8"),philosophy=await readFile("dist/filosofia/index.html","utf8");
 for(const paragraph of MANIFIESTO){assert.ok(philosophy.includes(paragraph));assert.ok(!home.includes(paragraph));}
 for(const p of PUBLICADAS){const html=await readFile(`dist/${p.universo}/${p.slug}/index.html`,"utf8");assert.doesNotMatch(html,/Antes de ir|Consultar reservas|Ver el menú|Ver ubicación en el mapa/);assert.match(html,/Créditos/);assert.match(html,/Fuentes y lectura/);}
 assert.doesNotMatch(home,/<video|hero-wash|manifesto/);
});
test("Completed editorial content passes production and missing copy still blocks publication",()=>{
 const content={PIEZAS,UNIVERSOS,COPY,PRINCIPIOS};
 assert.equal(validateContent(content,{production:true}).errors.length,0);
 assert.equal(validateContent(content).markers.length,0);
 const incomplete={...content,COPY:{...COPY,homeTitle:"[PENDIENTE — Redactor: prueba]"}};
 assert.ok(validateContent(incomplete,{production:true}).errors.length);
 assert.ok(validateContent({...content,COPY:{...COPY,homeTitle:""}},{production:true}).errors.length);
 assert.doesNotThrow(()=>execFileSync(process.execPath,["scripts/validate-content.mjs"],{env:{...process.env,CONTEXT:"production"},stdio:"pipe"}));
});
test("Invalid taxonomy, duplicate slugs and unlabeled generated images fail validation",()=>{
 const p=PUBLICADAS[0],content={PIEZAS:[{...p,universo:"invalid"}],UNIVERSOS,COPY,PRINCIPIOS};assert.ok(validateContent(content).errors.some(e=>e.includes("universo inválido")));
 assert.ok(validateContent({...content,PIEZAS:[p,p]}).errors.some(e=>e.includes("duplicado")));
 assert.ok(validateContent({...content,PIEZAS:[{...p,fotoPrincipal:{src:"/test.jpg",alt:"fixture",generada:true}}]}).errors.some(e=>e.includes("generada")));
});
test("All eight formats render with structural fixtures",async()=>{
 const React=await import("react"),{renderToStaticMarkup}=await import("react-dom/server"),{StaticRouter}=await import("react-router-dom/server.js");
 const { ArticleTemplate }=await import("../.prerender/entry-server.js");
 for(const f of FORMATOS){
  const p={...PUBLICADAS[0],formato:f.slug,cuerpo:[{titulo:"Fixture",pregunta:"Fixture",respuesta:"Fixture",cita:"Fixture",autor:"Fixture"}],perfil:{Fixture:"Fixture"},items:[{titular:"Fixture",texto:"Fixture"}],imagenes:[],referencias:["Fixture"]};
  const html=renderToStaticMarkup(React.createElement(StaticRouter,{location:"/fixture"},React.createElement(ArticleTemplate,{piece:p})));
  assert.ok(html.includes("format-"+f.slug));assert.match(html,/Créditos/);assert.match(html,/Fuentes y lectura/);
 }
});
test("Newsletter form, consent and six-month retention are explicit",async()=>{
 const html=await readFile("dist/cartas/index.html","utf8");
 assert.match(html,/https:\/\/buttondown.com\/api\/emails\/embed-subscribe\/casabanega/);
 assert.match(html,/name="email"/);
 assert.match(html,/name="embed"/);
 assert.match(html,/Recibir las cartas/);
 assert.match(html,/Acepto recibir la carta mensual de Casa Banega/);
 assert.match(html,/o escribí a/);
 assert.match(html,/mailto:hola@casabanega.com/);
 assert.doesNotMatch(html,/data-netlify|netlify-honeypot|form-name|Una selección mensual/);
 const home=await readFile("dist/index.html","utf8");
 assert.match(home,/https:\/\/buttondown.com\/api\/emails\/embed-subscribe\/casabanega/);
 assert.doesNotMatch(home,/data-netlify|netlify-honeypot|VITE_NEWSLETTER_ENABLED/);
 const config=await readFile("netlify.toml","utf8");assert.match(config,/context.deploy-preview.environment/);
 const privacy=await readFile("dist/privacidad/index.html","utf8");
 assert.match(privacy,/Buttondown/);
 assert.match(privacy,/sin seguimiento de lectura/);
 assert.match(privacy,/hasta que te des de baja/);
 assert.match(privacy,/seis meses/);
 const cartasMeta=await readFile("dist/cartas/index.html","utf8");
 assert.match(cartasMeta,/Se reciben dejando tu correo/);
 assert.doesNotMatch(cartasMeta,/Se piden por correo a hola@casabanega.com/);
});

 test("Public copy contains no pending text, arrows or emoji",async()=>{
  for(const file of pages){const html=await readFile(file,"utf8");assert.doesNotMatch(html,/PENDIENTE|A VERIFICAR|[\u2190-\u21ff]|\p{Emoji_Presentation}|\uFE0F/u,file);}
  const privacy=await readFile("dist/privacidad/index.html","utf8");assert.match(privacy,/seis meses/);
 });
 test("Every approved slug and legacy URL resolves directly without touching image URLs",()=>{
  for(const p of PUBLICADAS){
   const expected=`/${p.universo}/${p.slug}/`;
   if(p.cat)assert.equal(redirectedPath(`/${p.cat}/${p.slugAnterior}`),expected);
   else assert.equal(redirectedPath(`/notas/${p.slugAnterior}`),expected);
   if(p.slug!==p.slugAnterior)assert.equal(redirectedPath(`/${p.universo}/${p.slugAnterior}/`),expected);
   assert.equal(redirectedPath(expected),null);
  }
 });
