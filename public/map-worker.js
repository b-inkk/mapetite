/* Mapetite's own map, part 1: runs in the background and cuts the world's shapes into
   map tiles on request, so the page stays smooth while it works. */
importScripts("vendor/topojson-client.min.js", "vendor/geojson-vt.js");

const OPTS = { maxZoom: 11, indexMaxZoom: 4, indexMaxPoints: 100000, tolerance: 3, extent: 4096, buffer: 128 };
let lo = null; // quick first version: country shapes at coarse detail
let hi = null; // full version: fine coastlines, state borders, rivers, lakes

// Shapes that cross the 180° line (far-east Russia, Fiji) jump from +180 to -180 in the data.
// Walk each line and carry it on past 180 instead, so it stays continuous; the tiler wraps
// the overhang back round to the other side of the map.
function unwrap(line) {
  if (line.some((p) => p[1] < -89)) return line; // Antarctica already spans the whole width
  let shift = 0, prev = line.length ? line[0][0] : 0;
  for (let i = 1; i < line.length; i++) {
    const lng = line[i][0];
    if (lng - prev > 180) shift -= 360; else if (lng - prev < -180) shift += 360;
    prev = lng;
    line[i][0] = lng + shift;
  }
  return line;
}

// Drop the straight edges along the 180° line and along the bottom of Antarctica, so they
// are not drawn as coastline.
function seamless(mesh) {
  const out = [];
  const edge = (p) => Math.abs(Math.abs(p[0]) - 180) < 0.001 || p[1] < -89.9;
  for (const line of mesh.coordinates) {
    let cur = [];
    for (let i = 0; i < line.length; i++) {
      const p = line[i];
      if (i && edge(p) && edge(line[i - 1])) { if (cur.length > 1) out.push(cur); cur = [p]; }
      else cur.push(p);
    }
    if (cur.length > 1) out.push(cur);
  }
  return out;
}

function countryFeatures(topo) {
  const obj = topo.objects.countries, feats = [];
  for (const f of topojson.feature(topo, obj).features) {
    if (!f.geometry) continue;
    (f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates).forEach((poly) => poly.forEach(unwrap));
    feats.push({ type: "Feature", properties: { k: "c", c: f.properties.c }, geometry: f.geometry });
  }
  const line = (k, filter) => feats.push({ type: "Feature", properties: { k }, geometry: { type: "MultiLineString", coordinates: seamless(topojson.mesh(topo, obj, filter)).map(unwrap) } });
  line("b", (a, b) => a !== b); // borders between two countries
  line("s", (a, b) => a === b); // coastlines
  return feats;
}

// detail.json stores each line as whole-number steps (thousandths of a degree) from the previous point.
function decode(a) {
  const out = new Array(a.length / 2);
  let x = 0, y = 0;
  for (let i = 0; i < a.length; i += 2) { x += a[i]; y += a[i + 1]; out[i / 2] = [x / 1000, y / 1000]; }
  return out;
}
function detailFeatures(groups) {
  return groups.map((g) => g.k === "l"
    ? { type: "Feature", properties: { k: "l", z: g.z }, geometry: { type: "MultiPolygon", coordinates: g.g.map((poly) => poly.map(decode)) } }
    : { type: "Feature", properties: { k: g.k, z: g.z, w: g.w }, geometry: { type: "MultiLineString", coordinates: g.g.map(decode) } });
}

const json = (url) => fetch(url).then((r) => { if (!r.ok) throw new Error(url + " " + r.status); return r.json(); });

const first = json("map/countries-50m.json").then((topo) => {
  lo = geojsonvt({ type: "FeatureCollection", features: countryFeatures(topo) }, OPTS);
});
first
  .then(() => Promise.all([json("map/countries-10m.json"), json("map/detail.json")]))
  .then(([topo, detail]) => {
    hi = geojsonvt({ type: "FeatureCollection", features: countryFeatures(topo).concat(detailFeatures(detail)) }, OPTS);
    postMessage({ t: "detail" });
  })
  .catch((err) => postMessage({ t: "error", msg: String(err) }));

onmessage = (e) => {
  const { id, z, x, y } = e.data;
  first.then(() => {
    const tile = y < 0 || y >= (1 << z) ? null : (hi || lo).getTile(z, x, y);
    const feats = [];
    if (tile) {
      for (const f of tile.features) {
        const p = f.tags;
        if (p.z && z < p.z) continue; // not shown until zoomed in further
        feats.push({ k: p.k, c: p.c, w: p.w, g: f.geometry });
      }
    }
    postMessage({ t: "tile", id, feats });
  }).catch((err) => postMessage({ t: "tile", id, feats: [], error: String(err) }));
};
