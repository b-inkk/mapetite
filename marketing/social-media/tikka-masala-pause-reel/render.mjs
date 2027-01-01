// node render.mjs <out dir> [frame,frame,...]   Paints every frame (or just the ones named) as PNG.
import http from "http"; import fs from "fs"; import path from "path"; import { createRequire } from "module"; import { fileURLToPath } from "url";
const { chromium } = createRequire(import.meta.url)("playwright");
const here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, "../../.."), out = process.argv[2];
const list = process.argv[3] ? process.argv[3].split(",").map(Number) : Array.from({ length: 360 }, (_, i) => i);
const T = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".jpg": "image/jpeg", ".woff2": "font/woff2" };
const srv = http.createServer((q, r) => { const f = path.join(root, path.normalize(decodeURIComponent(q.url.split("?")[0]))); fs.readFile(f, (e, b) => { r.writeHead(e ? 404 : 200, { "content-type": T[path.extname(f)] || "application/octet-stream" }); r.end(b); }); });
await new Promise((ok) => srv.listen(0, "127.0.0.1", ok));
fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch(), url = `http://127.0.0.1:${srv.address().port}/${path.relative(root, here)}/index.html`;
let n = 0;
await Promise.all(Array.from({ length: Math.min(4, list.length) }, async (_, k) => {
  const p = await b.newPage(); p.on("pageerror", (e) => console.error(e.message)); await p.goto(url); await p.evaluate(() => window.ready);
  if (!k) fs.writeFileSync(`${out}/states.json`, JSON.stringify(await p.evaluate(() => window.states())));
  while (n < list.length) { const f = list[n++]; const d = await p.evaluate((i) => { draw(i); return document.getElementById("c").toDataURL("image/png"); }, f); fs.writeFileSync(`${out}/${String(f).padStart(3, "0")}.png`, Buffer.from(d.split(",")[1], "base64")); }
}));
await b.close(); srv.close();
