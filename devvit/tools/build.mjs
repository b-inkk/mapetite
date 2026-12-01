// Builds the Reddit app from the website:
//   dist/client  everything the post loads (devvit.json post.dir): the site's files from
//                ../public, game.html made from ../public/index.html, the splash card, Leaflet,
//                self-hosted fonts and the dish photos from assets/
//   dist/server  the server bundle (devvit.json server.dir)
// The website stays the one source for the game itself; only the wrapping differs.
import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";
import { loadDishes, SITE } from "./dishes.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const client = join(root, "dist", "client");
const watch = process.argv.includes("--watch");

async function copyClient() {
  await rm(client, { recursive: true, force: true });
  await mkdir(client, { recursive: true });
  // The site's files. privacy.html and fonts.html are website pages, not used in the post.
  for (const f of ["app.js", "data.js", "geo.js", "ownmap.js", "map-worker.js", "style.css", "brand", "vendor", "map"]) {
    await cp(join(SITE, f), join(client, f), { recursive: true });
  }
  await cp(join(root, "node_modules", "leaflet", "dist", "leaflet.js"), join(client, "vendor", "leaflet.js"));
  await cp(join(root, "node_modules", "leaflet", "dist", "leaflet.css"), join(client, "vendor", "leaflet.css"));
  await cp(join(root, "assets", "fonts"), join(client, "fonts"), { recursive: true });
  await cp(join(root, "assets", "dishes"), join(client, "dishes"), { recursive: true });
  for (const f of ["splash.html", "splash.css", "reddit.css"]) await cp(join(root, "client", f), join(client, f));

  // Dish photos come from inside the app instead of Wikimedia.
  await writeFile(join(client, "dishes-local.js"),
    "// Made by devvit/tools/build.mjs: dish photos are served from the app itself.\n" +
    "window.DISHES.forEach(function (d) { d.image.url = \"dishes/\" + d.id + \".jpg\"; });\n");

  // game.html: the website's page with every outside address swapped for a file in the app.
  let html = await readFile(join(SITE, "index.html"), "utf8");
  const swap = (re, to, what) => { if (!re.test(html)) throw new Error("index.html changed, cannot find: " + what); html = html.replace(re, to); };
  swap(/\s*<link rel="preconnect"[^>]*>/g, "", "preconnect links");
  swap(/<link href="https:\/\/fonts\.googleapis\.com[^>]*>/, '<link rel="stylesheet" href="fonts/fonts.css">', "Google Fonts link");
  swap(/<link rel="stylesheet" href="https:\/\/unpkg\.com\/leaflet[^>]*>/, '<link rel="stylesheet" href="vendor/leaflet.css">', "Leaflet CSS");
  swap(/<link rel="stylesheet" href="style\.css">/, '<link rel="stylesheet" href="style.css">\n<link rel="stylesheet" href="reddit.css">', "style.css link");
  swap(/\s*<footer class="foot">[\s\S]*?<\/footer>/, "", "footer");
  swap(/<a href="privacy\.html">Privacy policy<\/a>\s*·\s*/, "", "privacy link in Options");
  swap(/<script src="https:\/\/unpkg\.com\/leaflet[\s\S]*?<\/body>/,
    '<script src="vendor/leaflet.js"></script>\n<script src="vendor/topojson-client.min.js"></script>\n<script type="module" src="boot.js"></script>\n</body>', "scripts");
  if (/https?:\/\/(?!www\.geonames|creativecommons)/.test(html.replace(/<a [^>]*>/g, ""))) throw new Error("game.html still loads something from outside the app");
  await writeFile(join(client, "game.html"), html);
}

// What the server needs to know about each dish (never the answer: no names or places).
async function dishList() {
  const list = loadDishes().map((d) => ({ id: d.id, course: d.course, credit: `Photo by ${d.image.author}${/^CC BY/.test(d.image.license) ? ` · ${d.image.license}` : ""}` }));
  await writeFile(join(root, "src", "server", "dishes.gen.json"), JSON.stringify(list));
}

const common = { bundle: true, logLevel: "warning", target: "es2022", minify: !watch, sourcemap: "linked" };
await dishList();
await copyClient();
const jobs = [
  { ...common, entryPoints: [join(root, "src/client/boot.js"), join(root, "src/client/splash.js")], outdir: client, format: "esm", platform: "browser" },
  { ...common, entryPoints: [join(root, "src/server/index.js")], outfile: join(root, "dist/server/index.cjs"), format: "cjs", platform: "node" }
];
for (const j of jobs) await build(j);
console.log("built dist/client and dist/server");
