import { PIEZAS, UNIVERSOS, COPY, PRINCIPIOS } from "../src/data/editorial.js";
import { validateContent } from "./content-validation.mjs";
import { mkdir, writeFile } from "node:fs/promises";
const production=process.env.CONTEXT!=="deploy-preview";
const report=validateContent({PIEZAS,UNIVERSOS,COPY,PRINCIPIOS},{production});
await mkdir("reports",{recursive:true});
await writeFile("reports/editorial-validation.json",JSON.stringify(report,null,2)+"\n");
for(const warning of report.warnings)console.warn("AVISO:",warning);
if(report.errors.length){for(const error of report.errors)console.error("ERROR:",error);process.exitCode=1;}
else console.log(`Contenido validado para preview: ${report.markers.length} marcadores pendientes.`);
