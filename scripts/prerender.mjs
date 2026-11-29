import { readdir, readFile, rm, writeFile } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const htmlPath = `${root}dist/index.html`;
const ssrDir = `${root}dist-ssr`;

const { render } = await import(pathToFileURL(`${ssrDir}/entry-server.js`).href);
const template = await readFile(htmlPath, "utf8");

if (!template.includes("<!--app-html-->")) {
  throw new Error("dist/index.html has no <!--app-html--> placeholder");
}

const assets = await readdir(`${root}dist/assets`);
const font = assets.find((name) => /latin-wght-normal.*\.woff2$/.test(name) && !name.includes("latin-ext"));
const preload = font
  ? `<link rel="preload" href="/assets/${font}" as="font" type="font/woff2" crossorigin />\n  </head>`
  : "</head>";

const html = template.replace("</head>", preload).replace("<!--app-html-->", render());
await writeFile(htmlPath, html);
await rm(ssrDir, { recursive: true, force: true });
console.log(`Prerendered dist/index.html${font ? ` (preloading ${font})` : ""}`);
