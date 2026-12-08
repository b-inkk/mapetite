// Local preview of the built post without Reddit: serves dist/client and answers /api with
// stand-in data (logged out, no crowd numbers). For real testing use `npm run dev` (devvit playtest).
//   node tools/local.mjs   then open http://localhost:8788/splash.html or /game.html
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { dirname, extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "dist", "client");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".woff2": "font/woff2", ".map": "application/json" };
const day = Math.floor((Date.now() - Date.UTC(2026, 9, 26)) / 864e5);

createServer(async (req, res) => {
  const path = new URL(req.url, "http://x").pathname;
  const json = (b) => { res.writeHead(200, { "content-type": "application/json" }); res.end(JSON.stringify(b)); };
  if (path === "/api/init") return json({ day, postDish: null, loggedIn: false, state: null });
  if (path === "/api/splash") return json({ no: day + 1, today: true, date: "today", id: "x", course: "Pastry · Baked", photo: "dishes/pastel-de-nata.jpg", credit: "Photo by someone", plays: 12, solved: 9, faces: [], mine: null });
  if (path.startsWith("/api/")) { res.writeHead(401); return res.end("{}"); }
  try {
    const file = normalize(join(root, path === "/" ? "game.html" : path));
    if (!file.startsWith(root)) throw new Error();
    const body = await readFile(file);
    res.writeHead(200, { "content-type": TYPES[extname(file)] || "application/octet-stream", "cache-control": "no-store" });
    res.end(body);
  } catch { res.writeHead(404); res.end("not found"); }
}).listen(8788, () => console.log("http://localhost:8788/game.html"));
