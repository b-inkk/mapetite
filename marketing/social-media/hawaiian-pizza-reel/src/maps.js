// The game's own country shapes (public/map/countries-50m.json), on the same Mercator projection and colours.
let MAP = null;
const merc = (lon, lat) => { const s = Math.sin((clamp(lat, -84, 84) * Math.PI) / 180); return [(lon + 180) / 360 * 1000, (0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) * 1000]; };
async function initMap() {
  const topo = await (await fetch('/public/map/countries-50m.json')).json(), fc = topojson.feature(topo, topo.objects.countries);
  const build = (g) => { const p = new Path2D(), ps = g.type === 'Polygon' ? [g.coordinates] : g.type === 'MultiPolygon' ? g.coordinates : []; for (const po of ps) for (const r of po) { let prev = null; r.forEach((q, i) => { const m = merc(q[0], q[1]); i && Math.abs(q[0] - prev[0]) < 180 ? p.lineTo(...m) : p.moveTo(...m); prev = q; }); p.closePath(); } return p; };
  MAP = { land: new Path2D(), usa: null, borders: new Path2D() };
  for (const f of fc.features) { if (String(f.id) === '010') continue; const p = build(f.geometry); if (String(f.id) === '840') MAP.usa = p; else MAP.land.addPath(p); if (String(f.id) === '380') MAP.italy = p; }
}
// px = width of the whole world in pixels; (lon, lat) sits at (cx, cy)
function mapView(c, lon, lat, px, cx, cy, { usa = null, extra = null, sh = 10 } = {}) {
  const k = px / 1000, [ox, oy] = merc(lon, lat), P = (a, b) => { const m = merc(a, b); return [cx + (m[0] - ox) * k, cy + (m[1] - oy) * k]; };
  c.fillStyle = C.sea; c.fillRect(-200, -200, W + 400, H + 400); c.fillStyle = grainPat; c.fillRect(-200, -200, W + 400, H + 400);
  c.save(); c.strokeStyle = 'rgba(62,112,118,.2)'; c.lineWidth = 2; const step = px < 2600 ? 30 : 10;
  for (let a = -360; a <= 360; a += step) { const [x] = P(a, 0); if (x > -20 && x < W + 20) { c.beginPath(); c.moveTo(x, -200); c.lineTo(x, H + 200); c.stroke(); } }
  for (let b = -80; b <= 80; b += step) { const [, y] = P(0, b); c.beginPath(); c.moveTo(-200, y); c.lineTo(W + 200, y); c.stroke(); } c.restore();
  const draw = (path, fill, dx = 0) => { c.save(); c.translate(cx + dx, cy); c.scale(k, k); c.translate(-ox, -oy); c.lineJoin = 'round';
    c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 14 / k; c.stroke(path);
    c.shadowColor = 'rgba(40,22,8,.4)'; c.shadowBlur = sh * 1.4; c.shadowOffsetX = sh * 0.4; c.shadowOffsetY = sh * 0.8; c.fillStyle = fill; c.fill(path); c.shadowColor = 'transparent';
    c.save(); c.clip(path); c.scale(1 / k, 1 / k); c.fillStyle = grainPat; c.fillRect(-200, -200, px + 400, px + 400); c.restore();
    c.strokeStyle = 'rgba(92,60,44,.7)'; c.lineWidth = 2 / k; c.stroke(path); c.restore(); };
  for (const dx of [0, px, -px]) { if (dx && px > 3000) continue; draw(MAP.land, C.land, dx); usa ? usa(() => draw(MAP.usa, C.tomatoHi, dx), P) : draw(MAP.usa, C.land, dx); }
  extra && extra(draw, P); return P;
}
