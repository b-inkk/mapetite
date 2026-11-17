/* Mapetite's own map, part 2: draws the tiles and the place names.
   The shapes come from Natural Earth and the towns from GeoNames, both open data, so the
   map needs no account or key from a map company and every name is in English. */
(function () {
  "use strict";
  const DPR = Math.min(window.devicePixelRatio || 1, 2);
  const TILE = 256;
  const SEA = "#c3d9d5";
  // One parchment colour for all land, like an old cookbook atlas; borders do the separating.
  const LAND = "#f0e3c4", ICE = "#f7f2e6"; // ICE is Antarctica

  /* ---------- Tiles ---------- */
  let worker = null, seq = 0;
  const waiting = new Map(), tileLayers = new Set();
  function askTile(z, x, y) {
    if (!worker) {
      worker = new Worker("map-worker.js");
      worker.onmessage = (e) => {
        const m = e.data;
        if (m.t === "tile") { const done = waiting.get(m.id); waiting.delete(m.id); if (done) done(m.feats); }
        else if (m.t === "detail") tileLayers.forEach((l) => l.refresh());
        else if (m.t === "error") console.warn("Map detail could not be loaded:", m.msg);
      };
    }
    return new Promise((resolve) => { const id = ++seq; waiting.set(id, resolve); worker.postMessage({ id, z, x, y }); });
  }

  function drawTile(canvas, coords, feats) {
    const ctx = canvas.getContext("2d"), z = coords.z, s = (TILE * DPR) / 4096, px = TILE * DPR;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = SEA;
    ctx.fillRect(0, 0, px, px);
    ctx.lineJoin = ctx.lineCap = "round";

    // Faint grid of latitude and longitude lines, visible over the sea only.
    const step = z <= 3 ? 30 : z <= 5 ? 10 : z <= 7 ? 5 : z <= 9 ? 1 : 0.5, n = Math.pow(2, z);
    const lon0 = (coords.x / n) * 360 - 180, lonSpan = 360 / n;
    const yOf = (lat) => { const sn = Math.sin((lat * Math.PI) / 180); return ((0.5 - Math.log((1 + sn) / (1 - sn)) / (4 * Math.PI)) * n - coords.y) * px; };
    const latOf = (ty) => (Math.atan(Math.sinh(Math.PI - (2 * Math.PI * ty) / n)) * 180) / Math.PI;
    ctx.beginPath();
    for (let lon = Math.ceil(lon0 / step) * step; lon <= lon0 + lonSpan; lon += step) { const x = Math.round(((lon - lon0) / lonSpan) * px) + 0.5; ctx.moveTo(x, 0); ctx.lineTo(x, px); }
    for (let lat = Math.ceil(latOf(coords.y + 1) / step) * step; lat <= latOf(coords.y); lat += step) { const y = Math.round(yOf(lat)) + 0.5; ctx.moveTo(0, y); ctx.lineTo(px, y); }
    ctx.strokeStyle = "rgba(62,112,118,.13)"; ctx.lineWidth = 1; ctx.stroke();

    const by = { c: [], b: [], s: [], a: [], r: [], l: [] };
    for (const f of feats) if (by[f.k]) by[f.k].push(f);
    const trace = (f, close) => {
      for (const ring of f.g) {
        for (let i = 0; i < ring.length; i++) { const p = ring[i]; if (i) ctx.lineTo(p[0] * s, p[1] * s); else ctx.moveTo(p[0] * s, p[1] * s); }
        if (close) ctx.closePath();
      }
    };
    const stroke = (list, color, width, dash) => {
      if (!list.length) return;
      ctx.beginPath(); list.forEach((f) => trace(f, false));
      ctx.strokeStyle = color; ctx.lineWidth = width * DPR; ctx.setLineDash(dash ? dash.map((d) => d * DPR) : []);
      ctx.stroke(); ctx.setLineDash([]);
    };

    // Pale shallows hugging every coast, drawn under the land so only the seaward half shows.
    stroke(by.s, "rgba(255,255,255,.15)", z <= 3 ? 6 : 10);
    stroke(by.s, "rgba(255,255,255,.24)", z <= 3 ? 3 : 4.5);
    for (const ice of [false, true]) {
      const list = by.c.filter((f) => (f.c === 0) === ice);
      if (!list.length) continue;
      ctx.beginPath(); list.forEach((f) => trace(f, true));
      ctx.fillStyle = ice ? ICE : LAND; ctx.fill();
      // A hairline in the same colour closes the tiny gaps where two countries meet.
      ctx.strokeStyle = ctx.fillStyle; ctx.lineWidth = 0.6 * DPR; ctx.stroke();
    }
    for (const w of [0, 1, 2]) stroke(by.r.filter((f) => f.w === w), "#8bb7be", [0.6, 0.9, 1.35][w] * (z >= 7 ? 1.35 : 1));
    if (by.l.length) {
      ctx.beginPath(); by.l.forEach((f) => trace(f, true));
      ctx.fillStyle = SEA; ctx.fill();
      ctx.strokeStyle = "rgba(78,122,128,.6)"; ctx.lineWidth = 0.7 * DPR; ctx.stroke();
    }
    stroke(by.a, "rgba(118,88,68,.42)", z >= 7 ? 0.9 : 0.7, [3, 3]);
    stroke(by.b, "rgba(168,98,70,.17)", z >= 5 ? 6 : 4.5);
    stroke(by.b, "rgba(92,60,44,.8)", z <= 3 ? 0.8 : 1.1);
    stroke(by.s, "rgba(70,110,116,.85)", 0.8);
  }

  const OwnTiles = L.GridLayer.extend({
    options: { minZoom: 0, maxZoom: 11, keepBuffer: 3 },
    createTile: function (coords, done) {
      const c = document.createElement("canvas");
      c.width = c.height = TILE * DPR;
      const ctx = c.getContext("2d");
      ctx.fillStyle = SEA; ctx.fillRect(0, 0, c.width, c.height);
      askTile(coords.z, coords.x, coords.y).then((feats) => { drawTile(c, coords, feats); done(null, c); });
      return c;
    },
    // Redraw the tiles already on screen (used once the fine detail has finished loading).
    refresh: function () {
      Object.keys(this._tiles || {}).forEach((key) => {
        const t = this._tiles[key], w = this._wrapCoords(t.coords);
        askTile(w.z, w.x, w.y).then((feats) => drawTile(t.el, w, feats));
      });
    },
    onRemove: function (map) { tileLayers.delete(this); L.GridLayer.prototype.onRemove.call(this, map); },
    onAdd: function (map) { tileLayers.add(this); L.GridLayer.prototype.onAdd.call(this, map); }
  });

  /* ---------- Place names ---------- */
  let LABELS = null, CORE = null, loading = null;
  const cells = new Map(); // "x_y" -> array of towns, or true while loading
  const json = (url) => fetch(url).then((r) => r.json());
  function loadNames() {
    return loading || (loading = Promise.all([json("map/labels.json"), json("map/places-core.json")]).then(([l, c]) => {
      l.cellSet = new Set(l.cells); LABELS = l; CORE = c;
    }));
  }
  // Every name on the map is lettered in the one typeface; countries, regions and water are
  // told apart by capitals, spacing, size and colour rather than by a different font.
  const SANS = '"PT Sans", Arial, sans-serif';
  const fontsReady = document.fonts && document.fonts.load ? document.fonts.load('12px "PT Sans"').catch(() => {}) : Promise.resolve();
  // Nothing is named on the fully zoomed-out world.
  const FIRST_LABEL_ZOOM = 3;
  // Smallest town shown at each zoom level; capitals count as three times their size.
  // Small towns wait until you are zoomed well in.
  const MINPOP = [Infinity, Infinity, Infinity, 5e6, 2e6, 1e6, 4e5, 15e4, 6e4, 2e4, 6000, 1500];
  const CAPITAL = 3;
  const ROOM = 7; // clear space kept around every town name, so they don't crowd together
  const HALO = "rgba(252,247,236,.9)";

  const OwnLabels = L.Layer.extend({
    onAdd: function (map) {
      let pane = map.getPane("maplabels");
      if (!pane) { pane = map.createPane("maplabels"); pane.style.zIndex = 450; pane.style.pointerEvents = "none"; }
      this._c = L.DomUtil.create("canvas", "maplabels leaflet-zoom-hide", pane);
      map.on("moveend", this._draw, this);
      map.on("zoomstart", this._zoomed, this);
      loadNames().then(() => this._draw());
      fontsReady.then(() => this._draw());
      this._draw();
    },
    onRemove: function (map) {
      map.off("moveend", this._draw, this);
      map.off("zoomstart", this._zoomed, this);
      L.DomUtil.remove(this._c);
      this._c = null;
    },
    _zoomed: function () { this._fade = true; },
    _needCell: function (key) {
      if (cells.has(key) || !LABELS.cellSet.has(key)) return;
      cells.set(key, true);
      json("map/places/" + key + ".json").then((arr) => { cells.set(key, arr); clearTimeout(this._t); this._t = setTimeout(() => this._draw(), 60); }).catch(() => cells.delete(key));
    },
    _draw: function () {
      const map = this._map, c = this._c;
      if (!map || !c) return;
      const size = map.getSize(), padX = Math.round(size.x * 0.35), padY = Math.round(size.y * 0.35);
      const W = size.x + 2 * padX, H = size.y + 2 * padY;
      c.width = W * DPR; c.height = H * DPR; c.style.width = W + "px"; c.style.height = H + "px";
      L.DomUtil.setPosition(c, map.containerPointToLayerPoint([-padX, -padY]));
      if (!LABELS) return;
      const z = Math.round(map.getZoom());
      if (z < FIRST_LABEL_ZOOM) return;
      const ctx = c.getContext("2d");
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      ctx.lineJoin = "round"; ctx.textBaseline = "middle";

      const world = TILE * Math.pow(2, z), origin = map.getPixelBounds().min;
      const ox = origin.x - padX, oy = origin.y - padY;
      const X = (lng) => ((lng + 180) / 360) * world - ox;
      const Y = (lat) => { const sn = Math.sin((lat * Math.PI) / 180); return (0.5 - Math.log((1 + sn) / (1 - sn)) / (4 * Math.PI)) * world - oy; };
      const latOf = (py) => (Math.atan(Math.sinh(Math.PI - (2 * Math.PI * (py + oy)) / world)) * 180) / Math.PI;
      const north = latOf(-20), south = latOf(H + 20);
      const kMin = Math.floor(ox / world), kMax = Math.floor((ox + W) / world); // which copies of the world are in view
      // Calls back with the on-screen position of a place, once per visible copy of the world.
      const each = (lng, lat, fn) => {
        if (lat > north || lat < south) return;
        const x0 = X(lng), y = Y(lat);
        for (let k = kMin; k <= kMax; k++) { const x = x0 + k * world; if (x > -40 && x < W + 40) fn(x, y); }
      };

      // Greedy placement: the most important names go first, later ones must not overlap them.
      const G = 96, grid = new Map();
      const free = (b) => {
        for (let gx = Math.floor(b[0] / G); gx <= Math.floor(b[2] / G); gx++) for (let gy = Math.floor(b[1] / G); gy <= Math.floor(b[3] / G); gy++) {
          const list = grid.get(gx + "," + gy);
          if (list) for (const o of list) if (b[0] < o[2] && b[2] > o[0] && b[1] < o[3] && b[3] > o[1]) return false;
        }
        return true;
      };
      const take = (b) => {
        for (let gx = Math.floor(b[0] / G); gx <= Math.floor(b[2] / G); gx++) for (let gy = Math.floor(b[1] / G); gy <= Math.floor(b[3] / G); gy++) {
          const k = gx + "," + gy; let list = grid.get(k); if (!list) grid.set(k, (list = [])); list.push(b);
        }
      };
      const setFont = (font, spacing) => { ctx.font = font; if ("letterSpacing" in ctx) ctx.letterSpacing = (spacing || 0) + "px"; };
      const ink = (str, x, y, color, align) => {
        ctx.textAlign = align; ctx.lineWidth = 3; ctx.strokeStyle = HALO; ctx.strokeText(str, x, y);
        ctx.fillStyle = color; ctx.fillText(str, x, y);
      };
      // A centred name, split over two lines when it is long.
      const centred = (name, x, y, font, px, spacing, color, wrapAt) => {
        setFont(font, spacing);
        let lines = [name];
        if (ctx.measureText(name).width > wrapAt && name.indexOf(" ") > 0) {
          const words = name.split(" "); let best = 1, diff = Infinity;
          for (let i = 1; i < words.length; i++) { const d = Math.abs(words.slice(0, i).join(" ").length - words.slice(i).join(" ").length); if (d < diff) { diff = d; best = i; } }
          lines = [words.slice(0, best).join(" "), words.slice(best).join(" ")];
        }
        const w = Math.max.apply(null, lines.map((l) => ctx.measureText(l).width)), lh = px * 1.08, h = lh * lines.length;
        const box = [x - w / 2 - 3, y - h / 2 - 1, x + w / 2 + 3, y + h / 2 + 1];
        if (!free(box)) return false;
        take(box);
        lines.forEach((l, i) => ink(l, x, y - h / 2 + lh * (i + 0.5), color, "center"));
        return true;
      };

      // 1. Countries: spaced capitals, a touch larger as you zoom in.
      for (const [name, lng, lat, minL, maxL, rank] of LABELS.countries) {
        if (z < minL || z > Math.min(maxL + 1, 8)) continue;
        const px = Math.min(18, (rank <= 2 ? 13 : 12) + Math.max(0, z - minL) * 1.2);
        each(lng, lat, (x, y) => centred(name.toUpperCase(), x, y, px + "px " + SANS, px, 2.2, "#4a3528", 110 + z * 12));
      }

      // 2. Towns and cities, largest first. A country's towns stay hidden on the zoomed-out map
      // until you zoom in far enough that the country roughly fills the view.
      const min = MINPOP[Math.min(z, MINPOP.length - 1)], towns = [], focus = LABELS.focus || {};
      const eff = (p) => p[3] * (p[4] === 1 ? CAPITAL : 1);
      for (const p of CORE) { if (p[3] * CAPITAL < min) break; if (eff(p) >= min && z >= (focus[p[5]] || 5)) towns.push(p); }
      if (z >= 8) {
        const west = ((ox - 40) / world) * 360 - 180, east = ((ox + W + 40) / world) * 360 - 180;
        for (let cx = Math.floor((west + 180) / 5); cx <= Math.floor((east + 180) / 5); cx++) for (let cy = Math.floor((south + 90) / 5); cy <= Math.floor((north + 90) / 5); cy++) {
          const key = (((cx % 72) + 72) % 72) + "_" + cy, got = cells.get(key);
          if (!got) this._needCell(key);
          else if (got !== true) for (const p of got) { if (p[3] * 1.4 < min) break; if (p[3] >= min) towns.push(p); }
        }
        towns.sort((a, b) => eff(b) - eff(a));
      }
      // Every town gets the same lettering; capitals are told apart only by a ringed dot.
      const placeTown = (p, x, y) => {
        const px = 12.5, cap = p[4] === 1, r = cap ? 3.4 : 2.3;
        const dot = [x - r - 1.5, y - r - 1.5, x + r + 1.5, y + r + 1.5];
        if (!free(dot)) return;
        setFont(px + "px " + SANS, 0);
        const w = ctx.measureText(p[0]).width, h = px * 0.62, gap = r + 3.5;
        const spots = [["left", x + gap, y, x + gap, x + gap + w], ["right", x - gap, y, x - gap - w, x - gap], ["center", x, y - gap - h, x - w / 2, x + w / 2], ["center", x, y + gap + h, x - w / 2, x + w / 2]];
        for (const [align, tx, ty, x0, x1] of spots) {
          const box = [x0 - 2, ty - h - 1, x1 + 2, ty + h + 1];
          if (!free([box[0] - ROOM, box[1] - ROOM, box[2] + ROOM, box[3] + ROOM])) continue;
          take(dot); take(box);
          ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832);
          ctx.fillStyle = cap ? "#fffaf0" : "#3a302a"; ctx.fill();
          ctx.lineWidth = cap ? 1.6 : 1; ctx.strokeStyle = cap ? "#3a302a" : "rgba(255,250,240,.9)"; ctx.stroke();
          if (cap) { ctx.beginPath(); ctx.arc(x, y, r * 0.42, 0, 6.2832); ctx.fillStyle = "#3a302a"; ctx.fill(); }
          ink(p[0], tx, ty, "#2c2520", align);
          return;
        }
      };
      const thr = Math.max(min, 2500), major = towns.filter((p) => eff(p) >= thr * 5), minor = towns.filter((p) => eff(p) < thr * 5);
      for (const p of major) each(p[2], p[1], (x, y) => placeTown(p, x, y));

      // 3. Oceans, seas and lakes: widely spaced, in the water's own blue. Lakes wait a level longer.
      for (const [name, lng, lat, minZ, cls] of LABELS.water) {
        const from = minZ + (cls === 2 ? 1 : 0);
        if (z < from || z > from + 3) continue;
        const px = (cls === 0 ? 14 : cls === 1 ? 12.5 : 11.5) + Math.min(3, (z - from) * 1);
        each(lng, lat, (x, y) => centred(name, x, y, px + "px " + SANS, px, cls === 0 ? 4 : 2, "#4b7b84", cls === 0 ? 130 : 110));
      }

      // 4. States and provinces: small faint capitals, only once you are well into a country.
      if (z >= 5 && z <= 9) for (const [name, lng, lat, minL] of LABELS.states) {
        if (minL + 1 > z) continue;
        const px = Math.min(12.5, 10.5 + (z - minL - 1) * 0.6);
        each(lng, lat, (x, y) => centred(name.toUpperCase(), x, y, px + "px " + SANS, px, 1.6, "rgba(112,84,64,.75)", 100));
      }

      // 5. Everything smaller
      for (const p of minor) each(p[2], p[1], (x, y) => placeTown(p, x, y));

      if (this._fade) { this._fade = false; c.classList.remove("in"); void c.offsetWidth; c.classList.add("in"); }
    }
  });

  window.OwnMap = {
    maxZoom: 11,
    // Adds the map to a Leaflet map and returns a switch for the place names.
    addTo: function (map) {
      new OwnTiles().addTo(map);
      const labels = new OwnLabels();
      return { setLabels: function (on) { if (on) labels.addTo(map); else map.removeLayer(labels); } };
    }
  };
})();
