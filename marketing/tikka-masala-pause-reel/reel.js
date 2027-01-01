/* "Pause to drop your pin": a seamless 12 s loop. Every frame is a finished result card, so
   wherever the viewer pauses is their guess. window.draw(frame) paints one frame. */
(() => {
  const W = 1080, H = 1920, FPS = 30, FRAMES = 360, PASS = 60; // six one-way passes of two seconds
  const HOME = { lat: 55.873, lng: -4.283, radiusKm: 40 };     // Dish No. 39 in public/data.js
  const PAPER = "#f8f1e2", INK = "#3a2c22", INK2 = "#6f5d4e", TOMATO = "#b4472f", SEA = "#c3d9d5", LAND = "#f0e3c4";
  // The distance bands and pin colours are the game's own (heat() and CARD_HEAT in app.js).
  const LEVELS = {
    h1: { name: "PLAIN RICE", say: "Not even warm.", fill: "#f0e3c4", edge: "#8a7058", ink: INK, hot: 0 },
    h2: { name: "KORMA", say: "Barely a tingle.", fill: "#f2c194", edge: "#8a7058", ink: INK, hot: 1 },
    h3: { name: "MADRAS", say: "Getting warmer.", fill: "#e88a62", edge: "#fff8ea", ink: INK, hot: 2 },
    h4: { name: "VINDALOO", say: "You're sweating now.", fill: "#d24a32", edge: "#fff8ea", ink: "#fff8ea", hot: 3 },
    h5: { name: "PHAAL", say: "So close it burns.", fill: "#a01d14", edge: "#fff8ea", ink: "#fff8ea", hot: 4 },
    win: { name: "YOU FOUND IT!", fill: "#2f8a3a", edge: "#f3d06a", ink: "#fff8ea", hot: 5 },
  };
  const rad = (d) => (d * Math.PI) / 180;
  const km = (a, b, c, d) => { const x = Math.sin(rad(c - a) / 2) ** 2 + Math.cos(rad(a)) * Math.cos(rad(c)) * Math.sin(rad(d - b) / 2) ** 2; return 12742 * Math.asin(Math.sqrt(x)); };
  const aboutKm = (k) => { const s = k >= 1000 ? 100 : k >= 100 ? 50 : 10; return `about ${Math.max(s, Math.round(k / s) * s).toLocaleString("en-GB")} km away`; };
  const heat = (k) => (k <= HOME.radiusKm ? "win" : k > 5000 ? "h1" : k > 2000 ? "h2" : k > 500 ? "h3" : k > 150 ? "h4" : "h5");

  /* ---------- Projection ---------- */
  const LON0 = -23, S = 9.1, my = (lat) => (Math.log(Math.tan(Math.PI / 4 + rad(lat) / 2)) * 180) / Math.PI;
  const Y0 = 716 + my(60) * S;
  const X = (lng) => (lng - LON0) * S, Y = (lat) => Y0 - my(lat) * S;
  const unY = (y) => (Math.atan(Math.sinh(rad((Y0 - y) / S))) * 180) / Math.PI, unX = (x) => x / S + LON0;

  /* ---------- The pin's route: India to just past Scotland ---------- */
  const STOPS = [[25, 80], [28.6, 74], [33, 60], [38, 42], [42, 27], [47.5, 16], [51, 6.5], [HOME.lat, HOME.lng], [57, -8.7]];
  const pts = STOPS.map(([a, b]) => [X(b), Y(a)]);
  const route = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p = [pts[Math.max(0, i - 1)], pts[i], pts[i + 1], pts[Math.min(pts.length - 1, i + 2)]];
    for (let j = 0; j < 200; j++) {
      const t = j / 200;
      route.push([0, 1].map((k) => 0.5 * (2 * p[1][k] + (p[2][k] - p[0][k]) * t + (2 * p[0][k] - 5 * p[1][k] + 4 * p[2][k] - p[3][k]) * t * t + (3 * p[1][k] - p[0][k] - 3 * p[2][k] + p[3][k]) * t ** 3)));
    }
  }
  route.push(pts[pts.length - 1]);
  const len = [0]; for (let i = 1; i < route.length; i++) len.push(len[i - 1] + Math.hypot(route[i][0] - route[i - 1][0], route[i][1] - route[i - 1][1]));
  const along = (u) => { const L = u * len[len.length - 1]; let i = 1; while (i < len.length - 1 && len[i] < L) i++; const t = (L - len[i - 1]) / (len[i] - len[i - 1] || 1); return [0, 1].map((k) => route[i - 1][k] + (route[i][k] - route[i - 1][k]) * t); };
  const uAt = (f) => (1 - Math.cos((Math.PI * f) / PASS)) / 2;

  /* ---------- The target bar ---------- */
  // One zone per stretch of the route at the same heat. Zone widths are set by eye so green is easy to see.
  const BAR = { x: 92, y: 544, w: 896, h: 46, zones: [] };
  for (let i = 0; i <= 4000; i++) {
    const u = i / 4000, [x, y] = along(u), h = heat(km(unY(y), unX(x), HOME.lat, HOME.lng)), z = BAR.zones[BAR.zones.length - 1];
    if (!z || z.h !== h) BAR.zones.push({ h, u0: u, u1: u }); else z.u1 = u;
  }
  [248, 190, 130, 96, 56, 72, 50, 54].reduce((x, w, i) => { const z = BAR.zones[i]; z.x0 = x; return (z.x1 = x + w); }, BAR.x);
  const barX = (u) => { const z = BAR.zones.find((q) => u <= q.u1) || BAR.zones[BAR.zones.length - 1]; let t = Math.max(0, Math.min(1, (u - z.u0) / (z.u1 - z.u0))); if (z.h === "win") t = 0.5 + (t - 0.5) * 0.3; return z.x0 + (z.x1 - z.x0) * t; };

  /* ---------- Countries ---------- */
  let feats = [], base, photo;
  const inRing = (x, y, r) => { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) if (r[i][1] > y !== r[j][1] > y && x < ((r[j][0] - r[i][0]) * (y - r[i][1])) / (r[j][1] - r[i][1]) + r[i][0]) c = !c; return c; };
  const polys = (g) => (g.type === "Polygon" ? [g.coordinates] : g.coordinates);
  const exact = (x, y) => feats.find((f) => polys(f.geometry).some((p) => inRing(x, y, p[0]) && !p.slice(1).some((h) => inRing(x, y, h))));
  // As in the game: a pin just offshore still counts for that country.
  const countryAt = (x, y) => {
    let c = exact(x, y);
    for (const r of [0.15, 0.35]) for (let a = 0; a < 8 && !c; a++) c = exact(x + (Math.cos((a * Math.PI) / 4) * r) / Math.cos(rad(y)), y + Math.sin((a * Math.PI) / 4) * r);
    return c ? c.properties.name : null;
  };
  const NICE = { "Bosnia and Herz.": "Bosnia and Herzegovina", Turkey: "Türkiye", Czechia: "Czech Republic" };

  function stateAt(f) {
    f = ((f % FRAMES) + FRAMES) % FRAMES;
    const [x, y] = along(uAt(f)), lng = unX(x), lat = unY(y), k = km(lat, lng, HOME.lat, HOME.lng), h = heat(k);
    const c = countryAt(lng, lat);
    return { f, x, y, k, h, bx: barX(uAt(f)), where: c ? NICE[c] || c : lng > 25 ? "The Black Sea" : lng > -2 ? "The North Sea" : "The Atlantic" };
  }

  /* ---------- Drawing ---------- */
  const cv = document.getElementById("c"), g = cv.getContext("2d");
  const seeded = (n) => () => ((n = (n * 16807) % 2147483647) - 1) / 2147483646;
  const PIN = new Path2D("M31.3 61C25.5 52 11 41 11 26A20 20 0 0 1 23.41 7.5A13 13 0 0 0 41.24 11.1A13 13 0 0 0 50.99 26.45A20 20 0 0 1 51 26C51 41 36.5 52 31.3 61Z");
  const FELL = '"IM Fell English"', COUR = '"Courier Prime"', SC = '"IM Fell English SC"';
  function text(c, s, x, y, font, color, align = "left", max) {
    c.font = font; c.fillStyle = color; c.textAlign = align;
    if (max) { const w = c.measureText(s).width; if (w > max) c.font = font.replace(/(\d+)px/, (_, n) => `${Math.floor((n * max) / w)}px`); }
    c.fillText(s, x, y);
  }
  // A torn-edged sheet of paper.
  function sheetPath(x, y, w, h, seed) {
    const r = seeded(seed), p = new Path2D(), step = 13;
    p.moveTo(x, y + r() * 5);
    for (let i = step; i < w; i += step) p.lineTo(x + i, y + r() * 6);
    p.lineTo(x + w, y); p.lineTo(x + w - 2, y + h);
    for (let i = w - step; i > 0; i -= step) p.lineTo(x + i, y + h - r() * 8);
    p.lineTo(x + 1, y + h); p.closePath(); return p;
  }
  function sheet(c, x, y, w, h, seed, fill = PAPER) {
    const p = sheetPath(x, y, w, h, seed);
    c.save(); c.shadowColor = "rgba(40,24,12,.5)"; c.shadowBlur = 30; c.shadowOffsetY = 12; c.fillStyle = fill; c.fill(p); c.restore();
  }
  function tape(c, x, y, w, a) { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = "rgba(222,201,146,.88)"; c.fillRect(-w / 2, -17, w, 34); c.fillStyle = "rgba(255,255,255,.18)"; c.fillRect(-w / 2, -17, w, 9); c.restore(); }
  function pin(c, x, y, s, l, tilt = 0) {
    c.save(); c.translate(x, y); c.save(); c.scale(1, 0.32); c.fillStyle = "rgba(50,30,18,.3)"; c.beginPath(); c.arc(0, 0, 9 * s, 0, 7); c.fill(); c.restore();
    c.rotate(tilt); c.scale(s, s); c.translate(-31.3, -61); c.lineJoin = "round";
    c.strokeStyle = INK; c.lineWidth = 6.5; c.stroke(PIN); c.strokeStyle = l.edge; c.lineWidth = 3.6; c.stroke(PIN);
    c.fillStyle = l.fill; c.fill(PIN); c.fillStyle = PAPER; c.strokeStyle = INK; c.lineWidth = 0.9; c.beginPath(); c.arc(30.6, 26.3, 6.4, 0, 7); c.fill(); c.stroke();
    c.restore();
  }
  function chilli(c, x, y, s, on) {
    c.save(); c.translate(x, y); c.rotate(0.5); c.scale(s, s);
    c.beginPath(); c.moveTo(-7, -16); c.bezierCurveTo(-10, 2, -2, 18, 14, 26); c.bezierCurveTo(9, 12, 9, 0, 7, -16); c.closePath();
    c.lineWidth = 2.2; c.strokeStyle = on ? "#7c170f" : "rgba(58,44,34,.32)"; if (on) { c.fillStyle = "#c9301f"; c.fill(); } c.stroke();
    c.beginPath(); c.moveTo(-9, -15); c.quadraticCurveTo(0, -23, 9, -15); c.quadraticCurveTo(0, -11, -9, -15); c.moveTo(0, -19); c.quadraticCurveTo(0, -27, 6, -29);
    c.strokeStyle = on ? "#4f5b28" : "rgba(58,44,34,.32)"; c.lineWidth = 3; c.stroke(); c.restore();
  }

  function drawBase(countries, borders, coast) {
    base = document.createElement("canvas"); base.width = W; base.height = H;
    const c = base.getContext("2d");
    c.fillStyle = SEA; c.fillRect(0, 0, W, H);
    c.strokeStyle = "rgba(62,112,118,.16)"; c.lineWidth = 2; c.beginPath();
    for (let l = -30; l < 110; l += 10) { c.moveTo(X(l), 0); c.lineTo(X(l), H); }
    for (let l = -70; l < 84; l += 10) { c.moveTo(0, Y(l)); c.lineTo(W, Y(l)); } c.stroke();
    const path = (rings, close) => { c.beginPath(); for (const r of rings) { r.forEach((p, i) => (i && Math.abs(p[0] - r[i - 1][0]) < 180 ? c.lineTo(X(p[0]), Y(Math.min(84, p[1]))) : c.moveTo(X(p[0]), Y(Math.min(84, p[1]))))); if (close) c.closePath(); } };
    c.lineJoin = "round";
    // Far-east Russia crosses the 180° line: carry it on past 180 instead of jumping back.
    countries = countries.map((f) => ({ geometry: { type: "MultiPolygon", coordinates: polys(f.geometry).map((q) => q.map((ring) => (ring.some((a, i) => i && Math.abs(a[0] - ring[i - 1][0]) > 180) ? ring.map((a) => [a[0] < 0 ? a[0] + 360 : a[0], a[1]]) : ring))) } }));
    path(coast, false); c.strokeStyle = "rgba(255,255,255,.2)"; c.lineWidth = 22; c.stroke(); c.strokeStyle = "rgba(255,255,255,.3)"; c.lineWidth = 11; c.stroke();
    path(countries.flatMap((f) => polys(f.geometry).flat()), true); c.fillStyle = LAND; c.fill("evenodd"); c.strokeStyle = LAND; c.lineWidth = 1; c.stroke();
    path(borders, false); c.strokeStyle = "rgba(168,98,70,.17)"; c.lineWidth = 10; c.stroke(); c.strokeStyle = "rgba(92,60,44,.75)"; c.lineWidth = 2; c.stroke();
    path(coast, false); c.strokeStyle = "rgba(70,110,116,.9)"; c.lineWidth = 2.2; c.stroke();
    for (const [s, la, lo, z] of [["INDIA", 22.6, 79, 26], ["IRAN", 31, 54, 26], ["TÜRKIYE", 38.6, 35, 21], ["EGYPT", 26, 29.5, 22], ["FRANCE", 46.3, 2.5, 21], ["RUSSIA", 58, 45, 28], ["CHINA", 35, 91, 26], ["ALGERIA", 27, 2.5, 22], ["SAUDI ARABIA", 23.5, 45, 20], ["SPAIN", 39.6, -3.8, 20], ["SWEDEN", 61, 15, 18], ["POLAND", 52, 19.3, 18]]) {
      c.font = `700 ${z}px "PT Sans"`; c.textAlign = "center"; c.letterSpacing = `${z * 0.14}px`; c.lineWidth = 6; c.strokeStyle = "rgba(252,247,236,.85)"; c.strokeText(s, X(lo), Y(la)); c.fillStyle = "#6b5140"; c.fillText(s, X(lo), Y(la));
    }
    c.letterSpacing = "0px";
    const v = c.createRadialGradient(W / 2, 960, 500, W / 2, 960, 1150); v.addColorStop(0, "rgba(46,35,28,0)"); v.addColorStop(1, "rgba(46,35,28,.62)"); c.fillStyle = v; c.fillRect(0, 0, W, H);
    // Title sheet, clear of Instagram's own top bar.
    sheet(c, 50, 196, 980, 420, 11);
    text(c, "PAUSE ON", 92, 298, `112px ${FELL}`, INK, "left", 620);
    text(c, "GREEN", 88, 418, `146px ${FELL}`, LEVELS.win.fill);
    text(c, "Where was chicken tikka masala born?", 94, 468, `italic 45px ${FELL}`, INK, "left", 890);
    // The target bar: the same heat colours as the pin, with one green place to stop.
    BAR.zones.forEach((z) => { c.fillStyle = LEVELS[z.h].fill; c.fillRect(z.x0, BAR.y, z.x1 - z.x0 + 1, BAR.h); });
    c.strokeStyle = INK; c.lineWidth = 5; c.strokeRect(BAR.x, BAR.y, BAR.w, BAR.h);
    const t = BAR.zones.find((z) => z.h === "win"), m = (t.x0 + t.x1) / 2, n = BAR.y + BAR.h / 2;
    c.lineWidth = 6; c.strokeRect(t.x0, BAR.y - 7, t.x1 - t.x0, BAR.h + 14); c.fillStyle = t && LEVELS.win.fill; c.fillRect(t.x0, BAR.y - 7, t.x1 - t.x0, BAR.h + 14);
    c.strokeStyle = "#fff8ea"; c.lineWidth = 7; c.lineCap = "round"; c.beginPath(); c.moveTo(m - 13, n + 1); c.lineTo(m - 3, n + 11); c.lineTo(m + 14, n - 11); c.stroke();
    c.save(); c.translate(872, 316); c.rotate(0.05); c.scale(0.72, 0.72); c.shadowColor = "rgba(40,24,12,.4)"; c.shadowBlur = 16; c.shadowOffsetY = 6; c.fillStyle = "#fffdf7"; c.fillRect(-158, -166, 316, 336); c.shadowColor = "transparent";
    c.drawImage(photo, 0, 60, 960, 900, -144, -152, 288, 280);
    c.restore();
    tape(c, 868, 200, 110, -0.06);
  }

  window.draw = (f) => {
    const s = stateAt(f), l = LEVELS[s.h], win = s.h === "win";
    g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(base, 0, 0);
    if (win) { // rays from the hometown, kept off the title sheet
      g.save(); g.beginPath(); g.rect(0, 610, W, H); g.clip(); g.translate(s.x, s.y);
      for (let i = 0; i < 18; i++) { g.rotate(Math.PI / 9); g.beginPath(); g.moveTo(0, 0); g.lineTo(1500, -118); g.lineTo(1500, 118); g.closePath(); g.fillStyle = i % 2 ? "rgba(243,208,106,.62)" : "rgba(207,154,43,.3)"; g.fill(); }
      g.restore();
    }
    // Crumb trail behind the pin.
    for (let i = 9; i > 0; i--) { const q = stateAt(f - i); g.globalAlpha = 0.5 * (1 - i / 10); g.fillStyle = TOMATO; g.beginPath(); g.arc(q.x, q.y, 9 - i * 0.6, 0, 7); g.fill(); }
    g.globalAlpha = 1;
    const v = stateAt(f + 1).x - stateAt(f - 1).x;
    pin(g, s.x, s.y, win ? 3.5 : 2.7, l, win ? 0 : Math.max(-0.3, Math.min(0.3, v * 0.006)));

    // Marker on the target bar, always touching the zone it is in.
    g.fillStyle = INK; if (!win) g.fillRect(s.bx - 4, BAR.y - 8, 8, BAR.h + 16);
    pin(g, s.bx, BAR.y - (win ? 6 : 2), win ? 1.5 : 1.15, l, 0);

    // Result card: left of Instagram's buttons, above its caption.
    const x = 50, y = 1226, w = 880, h = 366, cx = x + w / 2;
    sheet(g, x, y, w, h, 23);
    g.save(); g.clip(sheetPath(x, y, w, h, 23)); g.fillStyle = l.fill; g.fillRect(x, y, w, 144); g.fillStyle = "rgba(58,44,34,.35)"; g.fillRect(x, y + 144, w, 3); g.restore();
    text(g, l.name, cx, y + (win ? 100 : 111), `${win ? 84 : 112}px ${SC}`, l.ink, "center", w - 70);
    if (win) {
      text(g, "Glasgow, Scotland", cx, y + 218, `72px ${FELL}`, INK, "center");
      text(g, "or so the story goes. It's disputed!", cx, y + 266, `italic 36px ${FELL}`, INK2, "center");
      text(g, "Comment 🟢 if you got it", cx, y + 334, `42px ${FELL}`, TOMATO, "center");
    } else {
      for (let i = 0; i < 5; i++) chilli(g, cx - 116 + i * 56, y + 183, 0.9, i < l.hot);
      text(g, `${s.where} · ${aboutKm(s.k)}`, cx, y + 256, `700 39px ${COUR}`, INK, "center", w - 70);
      text(g, l.say, cx, y + 300, `italic 38px ${FELL}`, INK2, "center");
      text(g, "Comment what you got", cx, y + 345, `42px ${FELL}`, TOMATO, "center");
    }
    // A quiet signature, not a badge.
    g.globalAlpha = 0.8; text(g, "mapetite.fun", 62, 1634, `italic 32px ${FELL}`, INK); g.globalAlpha = 1;
  };
  window.states = () => Array.from({ length: FRAMES }, (_, i) => stateAt(i));

  const img = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
  window.ready = (async () => {
    const [w, p] = await Promise.all([fetch("/public/map/countries-50m.json").then((r) => r.json()), img("assets/tikka-masala.jpg"),
      ...[`20px ${FELL}`, `italic 20px ${FELL}`, `20px ${SC}`, `20px ${COUR}`, `700 20px ${COUR}`, '700 20px "PT Sans"'].map((q) => document.fonts.load(q, "Aü"))]);
    photo = p;
    const o = w.objects.countries;
    feats = topojson.feature(w, o).features.filter((q) => q.geometry);
    const flat = (m) => m.coordinates;
    drawBase(feats, flat(topojson.mesh(w, o, (a, q) => a !== q)), flat(topojson.mesh(w, o, (a, q) => a === q)));
    draw(0); return true;
  })();
})();
