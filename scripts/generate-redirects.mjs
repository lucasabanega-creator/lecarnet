import { readFile, writeFile } from "node:fs/promises";
import { redirects } from "./redirects.mjs";
const prefix=(await readFile("netlify.toml","utf8")).split("[[redirects]]")[0];
const entries=redirects.map(([from,to])=>`[[redirects]]\n  from = "${from}"\n  to = "${to}"\n  status = 301\n  force = true\n`).join("\n");
await writeFile("netlify.toml",prefix+entries+'\n[[redirects]]\n  from = "/*"\n  to = "/404.html"\n  status = 404\n');
