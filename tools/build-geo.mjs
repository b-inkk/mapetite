// Builds public/geo.js: each country's continent and its land neighbours, used by the
// "Right continent" / "Very close: a neighbouring country" feedback. Built only from public-domain
// data so it needs no credit:
//   - continents from Natural Earth (public domain):
//     https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_50m_admin_0_countries.geojson
//   - neighbours from shared borders in public/map/countries-50m.json (Natural Earth shapes), the
//     same file the game uses to tell which country a pin landed in.
// The few entries below in CONTINENT and BORDERS keep the answers exactly as they were before
// this file was rebuilt (Nov 2026).
// usage: node tools/build-geo.mjs <ne_50m_admin_0_countries.geojson> [out = public/geo.js]
import fs from "fs";
import path from "path";
import { createRequire } from "module";
import { fileURLToPath } from "url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const topojson = createRequire(import.meta.url)(path.join(ROOT, "public/vendor/topojson-client.min.js"));
const [NE, OUT = path.join(ROOT, "public/geo.js")] = process.argv.slice(2);
if (!NE) { console.error("usage: node tools/build-geo.mjs <ne_50m_admin_0_countries.geojson> [out]"); process.exit(1); }

// Natural Earth puts small island countries in "Seven seas (open ocean)"; the game files them
// under the nearest continent, and the far-south islands with Antarctica. Cyprus counts as Europe.
const CONTINENT = {
  "086": "Africa", // British Indian Ocean Territory
  "196": "Europe", // Cyprus
  "239": "Antarctic", // South Georgia and the South Sandwich Islands
  "260": "Antarctic", // French Southern and Antarctic Lands
  "334": "Antarctic", // Heard Island and McDonald Islands
  "462": "Asia", // Maldives
  "480": "Africa", // Mauritius
  "654": "Africa", // Saint Helena
  "690": "Africa", // Seychelles
};
const RENAME = { Antarctica: "Antarctic" };

// Neighbour pairs added or removed on top of the shared borders in the map file.
const BORDERS = {
  add: [
    ["724", "504"], // Spain – Morocco (Ceuta and Melilla)
    ["894", "072"], // Zambia – Botswana (Kazungula; too short to survive the map's simplification)
    ["706", "262"], // Somalia – Djibouti (lost in the map's simplification)
  ],
  // One way only: Sri Lanka's dishes count India as a neighbour (across Adam's Bridge), but
  // India's dishes don't count Sri Lanka.
  oneWay: [["144", "356"]],
  remove: [
    ["250", "076"], // France – Brazil (French Guiana counts as its own place, not France)
    ["250", "740"], // France – Suriname (likewise)
  ],
};

const topo = JSON.parse(fs.readFileSync(path.join(ROOT, "public/map/countries-50m.json"), "utf8"));
const geoms = topo.objects.countries.geometries;
const touching = topojson.neighbors(geoms);

const neByIso = {};
for (const f of JSON.parse(fs.readFileSync(NE, "utf8")).features) {
  const n = +f.properties.ISO_N3_EH;
  if (n > 0) neByIso[String(n).padStart(3, "0")] = f.properties;
}

const geo = {};
geoms.forEach((g, i) => {
  if (!g.id) return;
  const ne = neByIso[g.id];
  const c = CONTINENT[g.id] || (ne && (RENAME[ne.CONTINENT] || ne.CONTINENT));
  if (!c) throw new Error(`no continent for ${g.id} ${g.properties.name}`);
  geo[g.id] = { c, n: new Set(touching[i].map((j) => geoms[j].id).filter((id) => id && id !== g.id)) };
});
for (const [a, b] of BORDERS.add) { geo[a].n.add(b); geo[b].n.add(a); }
for (const [a, b] of BORDERS.oneWay) geo[a].n.add(b);
for (const [a, b] of BORDERS.remove) { geo[a].n.delete(b); geo[b].n.delete(a); }

const out = {};
for (const id of Object.keys(geo).sort()) out[id] = { c: geo[id].c, n: [...geo[id].n].sort() };
fs.writeFileSync(OUT, `/* Continent and land neighbours per country (ISO numeric code). Built by tools/build-geo.mjs
   from Natural Earth (public domain). */
window.GEO = ${JSON.stringify(out)};
`);
console.log(`wrote ${Object.keys(out).length} countries to ${OUT}`);
