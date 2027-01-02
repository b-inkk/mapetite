// Builds public/map/places-fill.json: the smaller towns that are named on the zoomed-out map
// where a country is empty, so that outback Australia or northern Canada isn't a blank with one city.
// It only reads the files build-map.mjs wrote, so run it straight after that one.
// usage: node tools/build-fill.mjs public/map
//
// The rule is the same everywhere and knows nothing about dishes: a town is named from the zoom
// at which fewer than KEEP bigger towns lie within REACH px of it on screen.
// Output: { core: [zoom per town of places-core.json], towns: [[name, lat, lng, pop, flag, zoom], ...] }
import fs from "fs";
import { createRequire } from "module";
const topojson = createRequire(import.meta.url)("../public/vendor/topojson-client.min.js");
const OUT = process.argv[2];
const REACH = 60, KEEP = 3; // the same as FILL_REACH and FILL_KEEP in ownmap.js
const MIN_POP = 200;  // leave out places with no real population figure
const FIRST_ZOOM = 4, LAST_ZOOM = 7; // from zoom 8 ownmap.js applies the same rule itself, to the full town files
const readJ = (f) => JSON.parse(fs.readFileSync(`${OUT}/${f}`, "utf8"));

const labels = readJ("labels.json"), core = readJ("places-core.json");
const rest = labels.cells.flatMap((k) => readJ(`places/${k}.json`)).filter((p) => p[4] !== 3 && p[3] >= MIN_POP);
// Capitals count as three times their size, as in ownmap.js.
const eff = (p) => p[3] * (p[4] === 1 ? 3 : 1);
const rad = Math.PI / 180;
const mx = (p) => (p[2] + 180) / 360;
const my = (p) => { const s = Math.sin(p[1] * rad); return 0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI); };

/* ---------- First zoom of every town ---------- */
const all = core.map((p, i) => ({ p, core: i })).concat(rest.map((p) => ({ p, core: -1 })));
all.sort((a, b) => eff(b.p) - eff(a.p) || a.p[1] - b.p[1]);
all.forEach((t) => { t.x = mx(t.p); t.y = my(t.p); t.zoom = 99; });
for (let z = FIRST_ZOOM; z <= LAST_ZOOM; z++) {
  const r = REACH / (256 * 2 ** z), grid = new Map();
  for (const t of all) {
    const gx = Math.floor(t.x / r), gy = Math.floor(t.y / r);
    let n = 0;
    for (let a = gx - 1; a <= gx + 1; a++) for (let b = gy - 1; b <= gy + 1; b++) for (const q of grid.get(a + "," + b) || []) if ((q.x - t.x) ** 2 + (q.y - t.y) ** 2 < r * r) n++;
    if (n < KEEP) t.zoom = Math.min(t.zoom, z);
    const k = gx + "," + gy;
    if (!grid.has(k)) grid.set(k, []);
    grid.get(k).push(t);
  }
}

/* ---------- Country of the smaller towns ----------
   Their files don't say, and a country's towns must wait for its own zoom (labels.focus). */
const topo = readJ("countries-50m.json");
const shapes = topojson.feature(topo, topo.objects.countries).features.map((f) => {
  const polys = (f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates).map((rings) => {
    const xs = rings[0].map((q) => q[0]), ys = rings[0].map((q) => q[1]), m = (fn, a) => a.reduce((u, v) => fn(u, v));
    return { rings, box: [m(Math.min, xs), m(Math.min, ys), m(Math.max, xs), m(Math.max, ys)] };
  });
  return { polys, votes: {} };
});
const inRing = (x, y, r) => { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) if (r[i][1] > y !== r[j][1] > y && x < ((r[j][0] - r[i][0]) * (y - r[i][1])) / (r[j][1] - r[i][1]) + r[i][0]) c = !c; return c; };
const shapeAt = (lng, lat) => shapes.find((s) => s.polys.some(({ rings, box }) => lng >= box[0] && lng <= box[2] && lat >= box[1] && lat <= box[3] && inRing(lng, lat, rings[0]) && !rings.slice(1).some((h) => inRing(lng, lat, h))));
for (const p of core) { const s = shapeAt(p[2], p[1]); if (s) s.votes[p[5]] = (s.votes[p[5]] || 0) + 1; }
for (const s of shapes) s.cc = (Object.entries(s.votes).sort((a, b) => b[1] - a[1])[0] || [""])[0];
const ccOf = (p) => {
  const s = shapeAt(p[2], p[1]);
  if (s && s.cc) return s.cc;
  let best = Infinity, cc = ""; // just off a simplified coast: take the nearest listed town's
  const k = Math.cos(p[1] * rad);
  for (const q of core) { const d = (q[1] - p[1]) ** 2 + ((q[2] - p[2]) * k) ** 2; if (d < best) { best = d; cc = q[5]; } }
  return cc;
};

const r2 = (n) => Math.round(n * 100) / 100; // half a pixel at zoom 7
const coreZoom = core.map(() => 99), towns = [];
for (const t of all) {
  if (t.core >= 0) coreZoom[t.core] = t.zoom;
  else if (t.zoom <= LAST_ZOOM) towns.push([t.p[0], r2(t.p[1]), r2(t.p[2]), +t.p[3].toPrecision(2), t.p[4], Math.max(t.zoom, labels.focus[ccOf(t.p)] || 5)]);
}
const text = JSON.stringify({ core: coreZoom, towns });
fs.writeFileSync(`${OUT}/places-fill.json`, text);
const per = {}; towns.forEach((t) => (per[t[5]] = (per[t[5]] || 0) + 1));
console.log("places-fill.json", text.length, "bytes,", towns.length, "towns; by zoom", JSON.stringify(per));
