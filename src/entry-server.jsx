import React from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server.js";
import App from "./App";
import { MetadataContext, resolveMeta } from "./hooks/useDocumentMeta";
import { UNIVERSOS, PUBLICADAS, PIEZAS, COPY, PRINCIPIOS, piecePath } from "./data/editorial";
import { SITE } from "./site";
export const origin=SITE.url;
export const content={UNIVERSOS,PIEZAS,COPY,PRINCIPIOS};
export const routes=["/","/notas","/selecciones","/sobre","/filosofia","/cartas","/privacidad",...UNIVERSOS.map(u=>`/${u.slug}`),...PUBLICADAS.map(p=>piecePath(p).replace(/\/$/,""))];
export const lastModified=Object.fromEntries(PUBLICADAS.map(p=>[piecePath(p).replace(/\/$/,""),p.fechaRevision||p.fechaISO]));
export function render(pathname){const metadata={};const html=renderToString(<MetadataContext.Provider value={metadata}><StaticRouter location={pathname}><App/></StaticRouter></MetadataContext.Provider>);return {html,meta:resolveMeta(metadata,pathname)};}


export { ArticleTemplate } from "./pages/Piece";
