// Builds the compact data files in public/map/ for Mapetite's own map.
// Download these into one folder first:
//   https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-10m.json and countries-50m.json
//   https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/<name>.geojson for
//     ne_50m_admin_0_countries, ne_10m_admin_1_states_provinces, ne_10m_admin_1_states_provinces_lines,
//     ne_10m_rivers_lake_centerlines, ne_10m_lakes, ne_10m_populated_places_simple
//   https://download.geonames.org/export/dump/cities1000.zip (unzipped to cities1000.txt)
// usage: node build.mjs <download dir> <public/map dir> [data.js to check dish hometowns against]
// Afterwards run build-fill.mjs, which picks the smaller towns for the empty parts of the map.
import fs from "fs";
const [D, OUT] = process.argv.slice(2);
const readJ = (f) => JSON.parse(fs.readFileSync(`${D}/${f}`, "utf8"));
const r3 = (n) => Math.round(n * 1000) / 1000;
fs.mkdirSync(`${OUT}/places`, { recursive: true });
const write = (f, o) => { const s = JSON.stringify(o); fs.writeFileSync(`${OUT}/${f}`, s); return s.length; };

/* ---------- Douglas-Peucker ---------- */
function simplify(pts, tol) {
  if (pts.length < 3) return pts;
  const keep = new Uint8Array(pts.length); keep[0] = keep[pts.length - 1] = 1;
  const stack = [[0, pts.length - 1]], t2 = tol * tol;
  while (stack.length) {
    const [a, b] = stack.pop();
    let max = 0, idx = -1;
    const ax = pts[a][0], ay = pts[a][1], dx = pts[b][0] - ax, dy = pts[b][1] - ay, len = dx * dx + dy * dy;
    for (let i = a + 1; i < b; i++) {
      let px = pts[i][0] - ax, py = pts[i][1] - ay, d;
      if (len === 0) d = px * px + py * py;
      else { const t = Math.max(0, Math.min(1, (px * dx + py * dy) / len)); px -= t * dx; py -= t * dy; d = px * px + py * py; }
      if (d > max) { max = d; idx = i; }
    }
    if (max > t2) { keep[idx] = 1; stack.push([a, idx], [idx, b]); }
  }
  return pts.filter((_, i) => keep[i]);
}
const round = (line) => { const out = []; for (const p of line) { const q = [r3(p[0]), r3(p[1])]; const l = out[out.length - 1]; if (!l || l[0] !== q[0] || l[1] !== q[1]) out.push(q); } return out; };
const lines = (g) => !g ? [] : g.type === "LineString" ? [g.coordinates] : g.coordinates;
const clampZ = (z, lo, hi) => Math.max(lo, Math.min(hi, Math.ceil(z)));

/* ---------- Countries: copy world-atlas files, adding a map colour per country ---------- */
const ne0feats = readJ("ne_50m_admin_0_countries.geojson").features;
const ne0 = ne0feats.map((f) => f.properties);

/* ---------- Zoom at which each country's towns appear ----------
   Towns stay hidden on the zoomed-out world map and appear once the view is roughly filled
   by their country: the zoom at which the country's mainland fits a ~560x400 px map. */
const mercY = (lat) => { const sn = Math.sin((Math.max(-85, Math.min(85, lat)) * Math.PI) / 180); return 0.5 - Math.log((1 + sn) / (1 - sn)) / (4 * Math.PI); };
const focus = {};
for (const ft of ne0feats) {
  const iso = ft.properties.ISO_A2_EH !== "-99" ? ft.properties.ISO_A2_EH : ft.properties.ISO_A2;
  if (!iso || iso === "-99" || !ft.geometry) continue;
  const polys = ft.geometry.type === "Polygon" ? [ft.geometry.coordinates] : ft.geometry.coordinates;
  // The main islands: every part at least a quarter the size of the largest (so Indonesia and
  // Japan count their big islands, but France leaves out French Guiana and the US leaves out Alaska).
  const area = (r) => { let a = 0; for (let i = 0, j = r.length - 1; i < r.length; j = i++) a += (r[j][0] - r[i][0]) * (r[j][1] + r[i][1]); return Math.abs(a); };
  const rings = polys.map((p) => [p[0], area(p[0])]).sort((p, q) => q[1] - p[1]);
  const main = rings.filter(([, a]) => a >= rings[0][1] * 0.25).map(([r]) => r);
  let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
  for (const r of main) for (const [x, y] of r) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, mercY(y)); y1 = Math.max(y1, mercY(y)); }
  const dx = Math.max((x1 - x0) / 360, 1e-4), dy = Math.max(y1 - y0, 1e-4);
  const fit = Math.min(Math.log2(560 / (256 * dx)), Math.log2(400 / (256 * dy)));
  const z = Math.max(3, Math.min(6, Math.floor(fit)));
  focus[iso] = focus[iso] == null ? z : Math.min(focus[iso], z);
}
console.log("town zoom by country (sample):", ["US","RU","CN","FR","JP","IT","PT","BE","MX","IN","ZA","UY","CA","ES","ID"].map((k) => k + focus[k]).join(" "));
const colorByName = new Map(), colorById = new Map();
ne0.forEach((p) => { colorByName.set(p.NAME, p.MAPCOLOR7); if (p.ISO_N3 && p.ISO_N3 !== "-99") colorById.set(p.ISO_N3, p.MAPCOLOR7); });
const hash = (s) => { let h = 0; for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return (h % 7) + 1; };
for (const f of ["countries-50m.json", "countries-10m.json"]) {
  const topo = readJ(f); const miss = [];
  topo.objects.countries.geometries.forEach((g) => {
    const name = g.properties.name;
    let c = colorByName.get(name) ?? colorById.get(String(g.id));
    if (c == null) { miss.push(name); c = hash(name || "x"); }
    g.properties = { name, c: name === "Antarctica" ? 0 : c };
  });
  delete topo.objects.land;
  console.log(f, write(f, topo), "bytes; colour guessed for:", miss.join(", ") || "none");
}

/* ---------- Detail lines: state borders, rivers, lakes ---------- */
const groups = new Map();
const enc = (line) => { const o = []; let px = 0, py = 0; for (const [x, y] of line) { const X = Math.round(x * 1000), Y = Math.round(y * 1000); o.push(X - px, Y - py); px = X; py = Y; } return o; };
const grp = (k, z, w) => { const key = k + z + "_" + w; return groups.get(key) || groups.set(key, { k, z, w, g: [] }).get(key); };
let n = 0;
for (const f of readJ("ne_10m_admin_1_states_provinces_lines.geojson").features) {
  const z = clampZ(f.properties.MIN_ZOOM ?? 7, 4, 9);
  for (const l of lines(f.geometry)) { const s = round(simplify(l, z <= 5 ? 0.008 : 0.005)); if (s.length > 1) { grp("a", z, 0).g.push(enc(s)); n += s.length; } }
}
console.log("state lines points", n); n = 0;
for (const f of readJ("ne_10m_rivers_lake_centerlines.geojson").features) {
  if (!f.geometry) continue;
  const z = clampZ(f.properties.min_zoom ?? 6, 3, 8);
  for (const l of lines(f.geometry)) { const s = round(simplify(l, 0.004)); if (s.length > 1) { grp("r", z, f.properties.scalerank <= 3 ? 2 : f.properties.scalerank <= 6 ? 1 : 0).g.push(enc(s)); n += s.length; } }
}
console.log("river points", n); n = 0;
const lakeLabels = [];
for (const f of readJ("ne_10m_lakes.geojson").features) {
  if (!f.geometry) continue;
  const z = clampZ(f.properties.min_zoom ?? 6, 2, 8);
  const polys = f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates;
  const out = polys.map((p) => p.map((ring) => round(simplify(ring, 0.004))).filter((ring) => ring.length >= 4)).filter((p) => p.length);
  if (!out.length) continue;
  out.forEach((p) => p.forEach((r) => (n += r.length)));
  out.forEach((p) => grp("l", z, 0).g.push(p.map(enc)));
  const nm = f.properties.name_en || f.properties.name;
  if (nm && f.properties.scalerank <= 2) {
    let big = out[0][0]; out.forEach((p) => { if (p[0].length > big.length) big = p[0]; });
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; big.forEach(([x, y]) => { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); });
    lakeLabels.push([/^(Lake|Lago|Lac) |Sea$| Lake$/i.test(nm) ? nm : "Lake " + nm, r3((x0 + x1) / 2), r3((y0 + y1) / 2), f.properties.scalerank <= 0 ? 4 : f.properties.scalerank <= 1 ? 5 : 6, 2]);
  }
}
console.log("lake points", n);
console.log("detail.json", write("detail.json", [...groups.values()]), "bytes,", [...groups.values()].map((g) => g.k + g.z + ":" + g.g.length).join(" "));

/* ---------- Labels ---------- */
const LONG = { "United States of America": "United States", "Dem. Rep. Congo": "DR Congo", "Central African Rep.": "Central African Republic", "Eq. Guinea": "Equatorial Guinea", "Dominican Rep.": "Dominican Republic", "S. Sudan": "South Sudan", "W. Sahara": "Western Sahara", "Bosnia and Herz.": "Bosnia and Herzegovina", "N. Cyprus": "Northern Cyprus", "St. Vin. and Gren.": "St. Vincent and the Grenadines", "Antigua and Barb.": "Antigua and Barbuda", "Fr. Polynesia": "French Polynesia", "Fr. S. Antarctic Lands": "French Southern Lands", "Br. Indian Ocean Ter.": "British Indian Ocean Territory", "U.S. Virgin Is.": "U.S. Virgin Islands", "British Virgin Is.": "British Virgin Islands", "S. Geo. and the Is.": "South Georgia", "Heard I. and McDonald Is.": "Heard Island", "N. Mariana Is.": "Northern Mariana Islands", "Wallis and Futuna Is.": "Wallis and Futuna", "São Tomé and Principe": "São Tomé and Príncipe", "Côte d'Ivoire": "Ivory Coast", "eSwatini": "Eswatini", "Timor-Leste": "East Timor", "Indian Ocean Ter.": "Indian Ocean Territories" };
const fixName = (s) => LONG[s] || s.replace(/ Is\.$/, " Islands").replace(/ I\.$/, " Island");
// Area of a (multi)polygon in km², on the sphere. Label sizes follow it: bigger places, bigger names.
const ringKm2 = (r) => { let s = 0; for (let i = 0, j = r.length - 1; i < r.length; j = i++) s += ((r[i][0] - r[j][0]) * Math.PI / 180) * (Math.sin(r[j][1] * Math.PI / 180) + Math.sin(r[i][1] * Math.PI / 180)); return Math.abs(s) / 2 * 6371 * 6371; };
const geomKm2 = (g) => !g ? 0 : (g.type === "Polygon" ? [g.coordinates] : g.coordinates).reduce((t, p) => t + ringKm2(p[0]) - p.slice(1).reduce((h, r) => h + ringKm2(r), 0), 0);
const countryArea = new Map(ne0feats.map((f) => [f.properties.NAME, Math.round(geomKm2(f.geometry))]));
const countryLabels = ne0.filter((p) => p.LABEL_X != null && p.NAME)
  .sort((a, b) => a.LABELRANK - b.LABELRANK || b.POP_EST - a.POP_EST)
  .map((p) => [fixName(p.NAME), r3(p.LABEL_X), r3(p.LABEL_Y), p.MIN_LABEL, p.MAX_LABEL, p.LABELRANK, countryArea.get(p.NAME) || 0]);
console.log("country names still abbreviated:", countryLabels.map((c) => c[0]).filter((s) => /\./.test(s)).join(" | "));
// Every state, province, parish and region, largest first: [name, lng, lat, min zoom, area km²].
const stateLabels = readJ("ne_10m_admin_1_states_provinces.geojson").features
  .filter((f) => (f.properties.name_en || f.properties.name) && f.properties.latitude != null)
  .map((f) => { const p = f.properties; return [(p.name_en || p.name).replace(/ (Province|Prefecture|Oblast|Region|Department|Governorate|County|District|Voivodeship|Krai)$/i, ""), r3(p.longitude), r3(p.latitude), Math.round((p.min_label ?? 10) * 10) / 10, Math.round(geomKm2(f.geometry))]; })
  // Regions below the state level that some dish hometowns are named after. Quebec's are all
  // listed, so the one that is an answer doesn't stand out on its own.
  .concat([
    ["Bas-Saint-Laurent", -68.6, 48.2, 7, 22185], ["Saguenay–Lac-Saint-Jean", -71.7, 49.9, 6, 95893], ["Capitale-Nationale", -71.2, 47.5, 7, 18639],
    ["Mauricie", -73.4, 47.6, 7, 35452], ["Estrie", -71.8, 45.4, 7, 10195], ["Outaouais", -76.2, 46.6, 7, 30504], ["Abitibi-Témiscamingue", -78.0, 47.9, 6, 57349],
    ["Côte-Nord", -66.5, 51.0, 6, 236700], ["Nord-du-Québec", -75.0, 53.5, 5, 707000], ["Gaspésie–Îles-de-la-Madeleine", -65.8, 48.75, 7, 20272],
    ["Chaudière-Appalaches", -70.7, 46.3, 7, 15071], ["Lanaudière", -73.7, 46.4, 7, 12313], ["Laurentides", -74.8, 46.6, 7, 20560],
    ["Montérégie", -73.1, 45.35, 7, 11111], ["Centre-du-Québec", -72.25, 46.05, 7, 6920]
  ])
  .sort((a, b) => b[4] - a[4]);
// name, lng, lat, min zoom, size class (0 ocean, 1 sea, 2 small)
const SEAS = [
  ["North Pacific Ocean", -155, 32, 2, 0], ["South Pacific Ocean", -130, -30, 2, 0], ["North Atlantic Ocean", -40, 32, 2, 0], ["South Atlantic Ocean", -15, -28, 2, 0], ["Indian Ocean", 78, -22, 2, 0], ["Arctic Ocean", -150, 77, 2, 0], ["Southern Ocean", 60, -62, 2, 0], ["Pacific Ocean", 172, 6, 3, 0],
  ["Mediterranean Sea", 18, 34.5, 3, 1], ["Caribbean Sea", -75, 15, 3, 1], ["Gulf of Mexico", -91, 25, 3, 1], ["Hudson Bay", -85.5, 59.5, 3, 1], ["Bering Sea", -178, 58, 3, 1], ["Gulf of Alaska", -145, 57, 4, 1], ["Labrador Sea", -55, 58, 4, 1], ["Norwegian Sea", 3, 68, 4, 1], ["North Sea", 3, 56, 4, 1], ["Baltic Sea", 19.5, 56.5, 5, 1], ["Barents Sea", 40, 74, 4, 1], ["Black Sea", 34, 43.3, 4, 1], ["Caspian Sea", 50.7, 41.5, 4, 1], ["Red Sea", 38.5, 20, 4, 1], ["Arabian Sea", 64, 16, 3, 1], ["Bay of Bengal", 89, 14, 3, 1], ["South China Sea", 114, 13, 3, 1], ["East China Sea", 125, 29.5, 4, 1], ["Sea of Japan", 135, 40, 4, 1], ["Philippine Sea", 133, 18, 3, 1], ["Coral Sea", 155, -17, 3, 1], ["Tasman Sea", 160, -38, 3, 1], ["Sea of Okhotsk", 149, 54, 3, 1], ["Gulf of Guinea", 2, 2, 4, 1], ["Mozambique Channel", 41, -19, 4, 1], ["Great Australian Bight", 131, -35, 4, 1], ["Baffin Bay", -68, 73, 4, 1], ["Greenland Sea", -5, 75, 4, 1], ["Beaufort Sea", -140, 72.5, 4, 1], ["Kara Sea", 70, 75, 4, 1], ["Laptev Sea", 125, 75.5, 4, 1], ["East Siberian Sea", 160, 73, 4, 1], ["Weddell Sea", -45, -70, 4, 1], ["Ross Sea", -175, -74, 4, 1],
  ["Java Sea", 112, -5, 5, 2], ["Persian Gulf", 51.5, 27, 5, 2], ["Andaman Sea", 96, 11, 5, 2], ["Bay of Biscay", -4.5, 45.3, 5, 2], ["Gulf of Aden", 48, 12.5, 5, 2], ["Gulf of Thailand", 101.5, 9.5, 5, 2], ["Yellow Sea", 123, 36, 5, 2], ["Timor Sea", 127, -12, 5, 2], ["Arafura Sea", 135, -9.5, 5, 2], ["Gulf of Carpentaria", 139, -14, 5, 2], ["Banda Sea", 127, -6, 5, 2], ["Celebes Sea", 122, 3.5, 5, 2], ["Davis Strait", -58, 66, 5, 2], ["Chukchi Sea", -170, 70, 5, 2], ["Gulf of California", -112, 27.5, 5, 2], ["Sargasso Sea", -62, 28, 5, 2], ["Scotia Sea", -50, -57, 5, 2], ["Gulf of St. Lawrence", -61.5, 48, 5, 2], ["Laccadive Sea", 75, 8, 5, 2], ["Drake Passage", -65, -58.5, 5, 2], ["Denmark Strait", -27, 67, 5, 2],
  ["Celtic Sea", -8, 50, 6, 2], ["Adriatic Sea", 15.5, 42.8, 6, 2], ["Aegean Sea", 25, 38.5, 6, 2], ["Tyrrhenian Sea", 12.3, 39.8, 6, 2], ["Ionian Sea", 18.5, 37.5, 6, 2], ["Sulu Sea", 120, 8.5, 6, 2], ["English Channel", -1.5, 50.1, 6, 2], ["Gulf of Bothnia", 20, 62, 6, 2], ["Strait of Malacca", 99.5, 4, 6, 2], ["Bass Strait", 146, -39.8, 6, 2], ["Gulf of Oman", 58.5, 24.7, 6, 2], ["Bismarck Sea", 148, -4, 6, 2], ["Solomon Sea", 153, -8, 6, 2], ["Gulf of Tonkin", 107.7, 19.5, 6, 2],
  ["Irish Sea", -4.8, 53.7, 7, 2], ["Sea of Azov", 36.5, 46, 7, 2], ["Bohai Sea", 120, 38.7, 7, 2], ["Ligurian Sea", 9, 43.5, 7, 2], ["Alboran Sea", -3.5, 36, 7, 2], ["Río de la Plata", -56.8, -35.2, 7, 2], ["Sea of Marmara", 28, 40.7, 8, 2]
];

/* ---------- Places ---------- */
const latin = (s) => !/[^\u0000-ɏḀ-ỿ‘’]/.test(s);
const norm = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const SKIP = new Set(["PPLQ", "PPLW", "PPLH", "PPLCH"]);
// flag: 1 capital, 2 regional capital, 3 district of a city (PPLX), 0 any other town
let places = [];
for (const row of fs.readFileSync(`${D}/cities1000.txt`, "utf8").split("\n")) {
  const c = row.split("\t"); if (c.length < 15) continue;
  if (SKIP.has(c[7])) continue;
  let name = latin(c[1]) ? c[1] : c[2]; if (!name) continue;
  if (c[8] === "KR") name = name.replace(/-si$/, ""); // Uijeongbu-si -> Uijeongbu
  places.push({ name, ascii: c[2], alt: c[3], lat: +c[4], lng: +c[5], pop: +c[14] || 0, flag: c[7] === "PPLC" ? 1 : c[7] === "PPLA" ? 2 : c[7] === "PPLX" ? 3 : 0, cc: c[8] });
}
// Districts and villages some dish hometowns are named after that GeoNames doesn't list.
for (const [name, lat, lng, cc, flag] of [
  ["Daryaganj", 28.6448, 77.24, "IN", 3], ["Dadar", 19.0178, 72.8478, "IN", 3], ["Nanxiang", 31.297, 121.313, "CN", 3],
  ["South Philadelphia", 39.9334, -75.1592, "US", 3], ["Boston Bay", 18.17, -76.333, "JM", 0], ["Chorrillos", -12.1686, -77.0252, "PE", 3]
]) places.push({ name, ascii: name, alt: "", lat, lng, pop: 0, flag, cc });
console.log("geonames places", places.length);
const km = (a, b) => { const R = 6371, r = Math.PI / 180, dLat = (b.lat - a.lat) * r, dLng = (b.lng - a.lng) * r; const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLng / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(h)); };
const grid = new Map(), gk = (lat, lng) => Math.floor(lat * 2) + "," + Math.floor(lng * 2);
const gadd = (p) => { const k = gk(p.lat, p.lng); (grid.get(k) || grid.set(k, []).get(k)).push(p); };
const near = (lat, lng, radKm) => { const out = [], dLat = radKm / 111, dLng = radKm / (111 * Math.max(0.15, Math.cos(lat * Math.PI / 180))); for (let a = Math.floor((lat - dLat) * 2); a <= Math.floor((lat + dLat) * 2); a++) for (let b = Math.floor((lng - dLng) * 2); b <= Math.floor((lng + dLng) * 2); b++) for (const p of grid.get(a + "," + b) || []) if (!p.dead && km(p, { lat, lng }) <= radKm) out.push(p); return out; };
// Drop near-duplicates (same name within 4 km), keeping the more populous.
places.sort((a, b) => b.pop - a.pop || b.flag - a.flag);
for (const p of places) { if (near(p.lat, p.lng, 4).some((q) => norm(q.name) === norm(p.name))) { p.dead = true; continue; } gadd(p); }
places = places.filter((p) => !p.dead);
// Natural Earth gives the common English name for ~7,000 major cities.
let renamed = 0, added = 0, matched = 0; const renames = [];
for (const f of readJ("ne_10m_populated_places_simple.geojson").features) {
  const q = f.properties, lat = q.latitude, lng = q.longitude, names = new Set([norm(q.name), norm(q.nameascii || q.name)]);
  const cands = near(lat, lng, 40).filter((p) => p.flag !== 3 && (names.has(norm(p.name)) || names.has(norm(p.ascii)) || p.alt.split(",").some((a) => names.has(norm(a)))));
  const exact = (p) => (names.has(norm(p.name)) || names.has(norm(p.ascii)) ? 1 : 0);
  cands.sort((a, b) => exact(b) - exact(a) || b.pop - a.pop);
  const hit = cands[0];
  if (hit) { matched++; if (false) { if (norm(hit.name) !== norm(q.name)) renames.push(`${hit.name}>${q.name}`); hit.name = q.name; renamed++; } hit.pop = Math.max(hit.pop, Math.min(q.pop_max || 0, hit.pop * 6 || q.pop_max || 0)); hit.ne = true; if (q.adm0cap) hit.flag = 1; }
  else if (!near(lat, lng, 6).length && latin(q.name)) { const p = { name: q.name, ascii: q.nameascii, alt: "", lat, lng, pop: q.pop_max || 0, flag: q.adm0cap ? 1 : 0, ne: true, cc: q.iso_a2 }; places.push(p); gadd(p); added++; }
}
console.log("NE matched", matched, "renamed", renamed, "added", added, "total", places.length);
console.log("sample renames:", renames.slice(0, 60).join(" | "));
for (const p of places) if (p.cc === "JP") p.name = p.name.replace(/ō/g, "o").replace(/ū/g, "u").replace(/Ō/g, "O").replace(/Ū/g, "U");
const EXONYM = { "København": "Copenhagen", "Nürnberg": "Nuremberg", "Köln": "Cologne", "München": "Munich", "Wien": "Vienna", "Praha": "Prague", "Warszawa": "Warsaw", "Roma": "Rome", "Firenze": "Florence", "Venezia": "Venice", "Napoli": "Naples", "Milano": "Milan", "Torino": "Turin", "Lisboa": "Lisbon", "Sevilla": "Seville", "Moskva": "Moscow", "Bruxelles": "Brussels", "Antwerpen": "Antwerp", "Genève": "Geneva", "București": "Bucharest", "Beograd": "Belgrade", "Göteborg": "Gothenburg", "Genova": "Genoa", "Kraków": "Krakow", "Den Haag": "The Hague", "Hannover": "Hanover", "Frankfurt am Main": "Frankfurt", "Padova": "Padua", "Gent": "Ghent", "Brugge": "Bruges", "Luzern": "Lucerne", "Donostia / San Sebastián": "San Sebastián", "Marrakech": "Marrakesh", "Ciudad de México": "Mexico City", "Zürich": "Zurich", "Thessaloníki": "Thessaloniki", "Athína": "Athens", "Sankt-Peterburg": "Saint Petersburg", "Kyiv": "Kyiv", "Kiev": "Kyiv", "Odessa": "Odesa", "Reykjavík": "Reykjavik", "Pyongyang": "Pyongyang", "Vilnius": "Vilnius", "Mantova": "Mantua", "Siracusa": "Syracuse", "Bolzano": "Bolzano", "Córdoba": "Córdoba", "A Coruña": "A Coruña", "Lisbon": "Lisbon", "Ulan Bator": "Ulaanbaatar", "Makkah": "Mecca", "Fès": "Fez", "New York City": "New York", "Washington, D.C.": "Washington" };
for (const p of places) if (EXONYM[p.name]) p.name = EXONYM[p.name];
const want = "The_Hague Saint_Petersburg Ghent Bruges Padua Lucerne Frankfurt Mexico_City Medina Riyadh Tehran Ho_Chi_Minh_City Yangon Kathmandu Bengaluru Chennai Kuala_Lumpur Phnom_Penh Vientiane Ulaanbaatar Pyongyang Taipei Manila Addis_Ababa Nairobi Casablanca Marrakesh Algiers Tunis Tripoli Khartoum Lagos Accra Dakar Cape_Town Johannesburg Quebec Montreal New_Orleans Rio_de_Janeiro Sao_Paulo Bogota Lima Santiago Valparaiso Cordoba Asuncion Bordeaux Strasbourg Salzburg Bratislava Ljubljana Zagreb Sarajevo Skopje Sofia Tirana Chisinau Minsk Vilnius Riga Tallinn Helsinki Stockholm Oslo Reykjavik Odesa Kharkiv Lviv Kazan Novosibirsk Vladivostok Izmir Ankara Istanbul Antalya Aleppo Beirut Amman Kuwait_City Doha Abu_Dhabi Dubai Muscat Sanaa Kabul Karachi Lahore Islamabad Dhaka Colombo Nanjing Hangzhou Shenzhen Chengdu Chongqing Harbin Lhasa Hiroshima Nagoya Sapporo Fukuoka Busan Macau Hong_Kong Cebu Davao Surabaya Bandung Medan Padang Denpasar Perth Auckland Wellington Baghdad Tel_Aviv Luxor Fez Timbuktu Zanzibar Mombasa Kampala Kigali Lusaka Harare Maputo Windhoek Gaborone Antananarivo Port_Louis Honolulu Anchorage Vancouver Toronto Ottawa Halifax Chicago Los_Angeles Havana Kingston San_Juan Panama_City Caracas Quito Guayaquil Cusco La_Paz Montevideo Brasilia Salvador Recife Manaus Belgrade Bucharest Munich Cologne Vienna Prague Warsaw Rome Florence Venice Naples Milan Turin Lisbon Seville Athens Moscow Copenhagen Brussels Antwerp Geneva Zurich Bucharest Belgrade Kyiv Cairo Alexandria Jerusalem Damascus Mecca Beijing Guangzhou Kolkata Mumbai Havana Nuremberg Hanover Gothenburg Genoa Krakow Thessaloniki Osaka Kyoto Kobe Tokyo Delhi Seoul Bangkok Hanoi Lyon Marseille Porto Dublin Edinburgh Jeddah Tashkent Almaty Tbilisi Yerevan Baku".split(/[| ]/).filter(Boolean);
const have = new Set(places.map((p) => norm(p.name)));
console.log("expected English names missing:", want.filter((w) => !have.has(norm(w))).join(", ") || "none");
const rec = (p) => [p.name, r3(p.lat), r3(p.lng), p.pop, p.flag];
const score = (p) => p.pop * (p.flag === 1 ? 4 : p.flag === 2 ? 1.4 : 1);
places.sort((a, b) => score(b) - score(a));
console.log("top 40:", places.slice(0, 40).map((p) => p.name).join(", "));
const isCore = (p) => p.flag !== 3 && (p.pop >= 50000 || p.flag === 1);
const core = places.filter(isCore), rest = places.filter((p) => !isCore(p));
console.log("places-core.json", write("places-core.json", core.map((p) => rec(p).concat(p.cc || ""))), "bytes,", core.length);
const cells = new Map();
for (const p of rest) { const k = Math.floor((p.lng + 180) / 5) + "_" + Math.floor((p.lat + 90) / 5); (cells.get(k) || cells.set(k, []).get(k)).push(rec(p)); }
let total = 0, max = 0, maxK = "";
for (const [k, arr] of cells) { const b = write(`places/${k}.json`, arr); total += b; if (b > max) { max = b; maxK = k; } }
console.log("cells", cells.size, "total bytes", total, "largest", maxK, max);
console.log("labels.json", write("labels.json", { countries: countryLabels, states: stateLabels, water: SEAS.concat(lakeLabels), cells: [...cells.keys()], focus }), "bytes; states", stateLabels.length, "lakes", lakeLabels.length);

/* ---------- Check: every dish hometown should be on the map ---------- */
if (process.argv[4]) {
  const src = fs.readFileSync(process.argv[4], "utf8");
  for (const m of src.matchAll(/place: "([^"]+)".*?lat: (-?[\d.]+), lng: (-?[\d.]+), radiusKm: (\d+)/g)) {
    const inside = near(+m[2], +m[3], +m[4]).sort((a, b) => b.pop - a.pop);
    console.log(m[1].padEnd(22), "| towns in radius:", String(inside.length).padStart(4), "| biggest:", inside.slice(0, 3).map((p) => `${p.name} (${p.pop})`).join(", "));
  }
  for (const m of src.matchAll(/\{ name: "([^"]+)", lat: (-?[\d.]+), lng: (-?[\d.]+) \}/g)) {
    const hit = near(+m[2], +m[3], 5).map((p) => `${p.name} (${p.pop})`);
    console.log("extra town", m[1].padEnd(24), "->", hit.join(", ") || "MISSING");
  }
}
