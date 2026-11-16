(function () {
  "use strict";

  const DISHES = window.DISHES;
  const N = DISHES.length;
  const MAX_PINS = 5;
  // ?profile=name keeps a separate save, handy for testing without touching your own progress.
  const KEY = "miseenmap.v2" + (new URLSearchParams(location.search).get("profile") || "");
  const EPOCH = new Date(2026, 10, 1); // dish No. 1 was "today" on 1 Nov 2026
  const BORDERS_URL = "https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-50m.json";

  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmt = (n) => Math.round(n).toLocaleString("en-US");
  const ORD = ["1st", "2nd", "3rd", "4th"];

  /* ---------- Dates ---------- */
  const midnight = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const dayNum = (d = new Date()) => Math.round((midnight(d) - EPOCH) / 864e5);
  const dateKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const todayIdx = ((dayNum() % N) + N) % N;
  const todayLabel = new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long" });

  /* ---------- Saved state ---------- */
  const blank = () => ({ results: {}, favs: [], prefs: { labels: true, seenHow: false }, streak: { count: 0, best: 0, last: null } });
  let state = blank();
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s) state = { ...state, ...s, prefs: { ...state.prefs, ...(s.prefs || {}) }, streak: { ...state.streak, ...(s.streak || {}) } };
  } catch (e) { /* storage unavailable: play without saving */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} };
  const sfx = (() => {
    let ctx = null;
    const ac = () => ctx || (ctx = new (window.AudioContext || window.webkitAudioContext)());
    function tone(freq, at, dur, { type = "triangle", vol = 0.14, to = 0 } = {}) {
      const c = ac(), o = c.createOscillator(), g = c.createGain(), t = c.currentTime + at;
      o.type = type;
      o.frequency.setValueAtTime(freq, t);
      if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g).connect(c.destination);
      o.start(t);
      o.stop(t + dur + 0.03);
    }
    const guard = (fn) => (...a) => { if (state.prefs.sound === false) return; try { fn(...a); } catch (e) { /* no audio available */ } };
    return {
      place: guard(() => tone(900, 0, 0.06, { vol: 0.07 })),
      thunk: guard(() => { tone(170, 0, 0.18, { type: "sine", vol: 0.32, to: 55 }); tone(1400, 0, 0.025, { type: "square", vol: 0.025 }); }),
      heat: guard((level) => tone([196, 247, 294, 370, 440][level], 0.16, 0.2)),
      country: guard(() => { tone(523, 0.16, 0.14); tone(784, 0.3, 0.3); }),
      win: guard(() => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.16 + i * 0.11, 0.34, { vol: 0.16 }))),
      lose: guard(() => { tone(330, 0.16, 0.26); tone(247, 0.42, 0.5); }),
      ink: guard(() => tone(1300, 0, 0.05, { type: "sine", vol: 0.04 }))
    };
  })();
  const resOf = (d) => state.results[d.id] || { guesses: [], done: false, won: false };
  const isFav = (d) => state.favs.includes(d.id);

  /* ---------- Geography ---------- */
  const rad = (x) => (x * Math.PI) / 180;
  function haversine(lat1, lng1, lat2, lng2) {
    const a = Math.sin(rad(lat2 - lat1) / 2) ** 2 + Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(rad(lng2 - lng1) / 2) ** 2;
    return 6371 * 2 * Math.asin(Math.sqrt(a));
  }
  function compass(lat1, lng1, lat2, lng2) {
    const y = Math.sin(rad(lng2 - lng1)) * Math.cos(rad(lat2));
    const x = Math.cos(rad(lat1)) * Math.sin(rad(lat2)) - Math.sin(rad(lat1)) * Math.cos(rad(lat2)) * Math.cos(rad(lng2 - lng1));
    return Math.round((((Math.atan2(y, x) * 180) / Math.PI + 360) % 360) / 45) % 8;
  }
  // Feedback is deliberately vague (no compass, no exact distance) so the map can't be used to triangulate.
  const GEO = window.GEO || {};
  function tierOf(c, iso) {
    if (!c) return "far";
    const t = GEO[iso], p = GEO[c.id];
    if (c.id === iso || (t && t.n.includes(c.id))) return "neighbour";
    return t && p && t.c === p.c ? "continent" : "far";
  }
  const TIER_TEXT = { far: "Wrong continent", continent: "Right continent, wrong country", neighbour: "Very close: a neighbouring country" };
  // Every guess gets a rounded distance (never a direction), so two pins can't pinpoint the answer.
  function aboutKm(km) {
    const step = km >= 1000 ? 100 : km >= 100 ? 50 : 10;
    return `about ${fmt(Math.max(step, Math.round(km / step) * step))} km away`;
  }
  const bandOf = aboutKm;
  // Pin colour runs red (far) through orange and yellow to green (close).
  const heat = (g) => (g.status === "win" ? "win" : g.km > 5000 ? "h1" : g.km > 2000 ? "h2" : g.km > 500 ? "h3" : g.km > 150 ? "h4" : "h5");

  let countries = null; // [{id, name, geom, bbox, feature}]
  function bboxOf(geom) {
    let b = [540, 90, -180, -90];
    const polys = geom.type === "Polygon" ? [geom.coordinates] : geom.coordinates;
    for (const p of polys) for (const [x, y] of p[0]) { if (x < b[0]) b[0] = x; if (y < b[1]) b[1] = y; if (x > b[2]) b[2] = x; if (y > b[3]) b[3] = y; }
    return b;
  }
  function inRing(x, y, ring) {
    let inside = false;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const xi = ring[i][0], yi = ring[i][1], xj = ring[j][0], yj = ring[j][1];
      if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
    }
    return inside;
  }
  function inGeom(x, y, geom) {
    const polys = geom.type === "Polygon" ? [geom.coordinates] : geom.coordinates;
    return polys.some((p) => inRing(x, y, p[0]) && !p.slice(1).some((h) => inRing(x, y, h)));
  }
  // Rings that cross the antimeridian (far-east Russia, Fiji) jump from +180 to -180.
  // Shift their western half by 360 so the ring is continuous, for drawing and for hit-testing.
  function unwrap(geom) {
    let wrapped = false;
    const polys = geom.type === "Polygon" ? [geom.coordinates] : geom.coordinates;
    for (const p of polys) {
      for (const ring of p) {
        let crosses = false;
        for (let i = 1; i < ring.length; i++) if (Math.abs(ring[i][0] - ring[i - 1][0]) > 180) { crosses = true; break; }
        if (crosses) { wrapped = true; for (const pt of ring) if (pt[0] < 0) pt[0] += 360; }
      }
    }
    return wrapped;
  }
  function countryExact(lng, lat) {
    for (const c of countries) {
      const b = c.bbox;
      for (const x of c.wrapped && lng < 0 ? [lng, lng + 360] : [lng]) {
        if (x < b[0] || x > b[2] || lat < b[1] || lat > b[3]) continue;
        if (inGeom(x, lat, c.geom)) return c;
      }
    }
    return null;
  }
  // Coastal pins often land just offshore of the simplified borders, so look a little way around.
  function countryAt(lng, lat) {
    if (!countries) return null;
    let c = countryExact(lng, lat);
    if (c) return c;
    const stretch = 1 / Math.max(0.2, Math.cos(rad(lat)));
    for (const r of [0.15, 0.35]) {
      for (let a = 0; a < 8; a++) {
        c = countryExact(lng + Math.cos((a * Math.PI) / 4) * r * stretch, lat + Math.sin((a * Math.PI) / 4) * r);
        if (c) return c;
      }
    }
    return null;
  }
  // For pins in open water: the nearest land, searched in widening rings, to judge the continent.
  function nearestCountry(lng, lat) {
    if (!countries) return null;
    for (const r of [1, 2, 4, 8, 14]) {
      for (let a = 0; a < 12; a++) {
        const c = countryExact(lng + Math.cos((a * Math.PI) / 6) * r, Math.max(-85, Math.min(85, lat + Math.sin((a * Math.PI) / 6) * r)));
        if (c) return c;
      }
    }
    return null;
  }

  /* ---------- Current game ---------- */
  let cur = null, curIdx = 0, draft = null, freshHint = [], justDropped = -1;

  function titleHTML(str) {
    return str.split(" ").map((w) => `<span class="w">${[...w].map((ch) => (ch === "_" ? '<i class="b"></i>' : esc(ch))).join("")}</span>`).join("");
  }
  const mask = (name) => name.replace(/[^\s]/g, "_");

  function recipeHTML(d, res, opts = {}) {
    const idx = DISHES.indexOf(d);
    const misses = res.guesses.filter((g) => g.status !== "win").length;
    const unlocked = res.done ? 4 : Math.min(misses, 4);
    const inCountry = res.guesses.some((g) => g.status === "country");
    const fresh = opts.fresh || [];
    const title = res.done ? d.name : mask(d.name);
    const kickRight = opts.read ? "" : idx === todayIdx ? `Today's dish · ${todayLabel}` : "From the archive";
    const hint = (n, head, body, open = unlocked >= n, when = `after miss ${n}`) => {
      if (open) return `<section class="hint${fresh.includes(n) ? " fresh" : ""}"><h3>${head}</h3>${body}</section>`;
      return `<section class="hint locked"><h3>${head}</h3><p class="when">${when}</p><div class="lines"></div></section>`;
    };
    const list = (arr) => `<ul>${arr.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;

    let h = `<div class="kicker"><span>Dish No. ${idx + 1}</span><span>${kickRight}</span></div>`;
    let stamp = "";
    if (res.done) {
      stamp = res.won
        ? `<div class="stamp won">Mapetite fulfilled<small>in ${res.guesses.length} pin${res.guesses.length > 1 ? "s" : ""}</small></div>`
        : `<div class="stamp lost">Still hungry<small>recipe saved</small></div>`;
    }
    h += `<div class="top"><figure class="photo"><img src="${esc(d.image.url)}" alt="${res.done ? esc(d.name) : "Photo of the mystery dish"}">${stamp}</figure>
      <div class="intro"><h2 class="title" aria-label="${res.done ? esc(d.name) : "Mystery dish"}">${titleHTML(title)}</h2>
      ${res.done && d.local ? `<p class="local">${esc(d.local)}</p>` : ""}<p class="course">${esc(d.course)}</p><p class="blurb">${esc(d.blurb)}</p></div></div>`;

    if (!res.done) {
      h += hint(1, "Ingredients", list([...d.common, ...d.distinctive]));
      h += hint(2, "How it's eaten", `<p>${esc(d.eaten)}</p>`);
      h += hint(3, "Cook's note", `<p>${esc(d.note)}</p>`);
      h += hint(4, "The hometown", `<p>${esc(d.cityHint)}</p>`, unlocked >= 4 || inCountry, "after miss 4, or the right country");
      return h;
    }

    const o = d.origin;
    h += `<div class="origin"><div class="where">${esc(o.place)}, ${esc(o.country)}</div><p>${esc(d.story)}</p>${d.disputed ? `<p class="disputed">Disputed: ${esc(d.disputed)}</p>` : ""}</div>`;
    h += `<section class="hint"><h3>Ingredients</h3><p class="meta">${esc(d.recipe.serves)} · ${esc(d.recipe.time)}</p>${list(d.recipe.ingredients)}</section>`;
    h += `<section class="hint"><h3>Method</h3><ol class="method">${d.recipe.steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ol></section>`;
    h += `<div class="actions">
      <button class="btn fav${isFav(d) ? " on" : ""}" data-action="fav" data-id="${d.id}">${isFav(d) ? "♥ Favourite" : "♡ Add to favourites"}</button>
      ${opts.read ? "" : `<button class="btn" data-action="share">Share result</button><button class="btn" data-action="goto" data-view="archive">Play another</button>`}
    </div>`;
    h += `<p class="credit">Photo: ${esc(d.image.author)}, ${esc(d.image.license)}, via <a href="${esc(d.image.page)}" target="_blank" rel="noopener">Wikimedia Commons</a>. Cropped to fit.</p>`;
    return h;
  }

  function feedbackHTML(d, res) {
    const o = d.origin, g = res.guesses[res.guesses.length - 1];
    if (!g) return `Tap the map to place a pin, drag it to adjust, then press <strong>Drop pin</strong>. You have ${MAX_PINS} pins.`;
    if (res.done && res.won) return `<span class="hand">Mapetite fulfilled!</span> This dish was born in <strong>${esc(o.place)}, ${esc(o.country)}</strong>.`;
    if (res.done) return `<span class="hand">Still hungry.</span> You are out of pins. This dish was born in <strong>${esc(o.place)}, ${esc(o.country)}</strong>, ${fmt(g.km)} km from your last pin.`;
    const left = MAX_PINS - res.guesses.length;
    const tail = ` ${left} pin${left > 1 ? "s" : ""} left.`;
    if (g.status === "country") return `<span class="hand">Right country!</span> Now find the hometown: it is <strong>${aboutKm(g.km)}</strong>. The hometown hint has inked in.${tail}`;
    const where = g.country ? `landed in <strong>${esc(g.country)}</strong>` : "landed in open water";
    return `That pin ${where}. <strong>${TIER_TEXT[g.tier]}</strong>, ${aboutKm(g.km)}.${tail}`;
  }

  function logHTML(res) {
    return res.guesses.map((g, i) => {
      const txt = g.status === "win" ? "found the hometown"
        : g.status === "country" ? `${esc(g.country || "")} · right country · ${bandOf(g.km)}`
        : `${esc(g.country || "open water")} · ${aboutKm(g.km)}`;
      return `<li><span class="dot ${heat(g)}"></span><span>Pin ${i + 1}: ${txt}</span></li>`;
    }).join("");
  }

  function renderPlay() {
    const res = resOf(cur);
    $("#recipe").innerHTML = recipeHTML(cur, res, { fresh: freshHint });
    freshHint = [];
    $("#pins").innerHTML = Array.from({ length: MAX_PINS }, (_, i) => `<span class="${res.guesses[i] ? heat(res.guesses[i]) : ""}"></span>`).join("");
    $("#feedback").innerHTML = `<span class="fb">${feedbackHTML(cur, res)}</span>`;
    $("#log").innerHTML = logHTML(res);
    $("#dropBtn").hidden = res.done;
    $("#dropBtn").disabled = !draft;
    $("#mapTitle").textContent = res.done ? "The hometown" : res.guesses.some((g) => g.status === "country") ? "Now find the hometown" : "Where was this dish born?";
    map.getContainer().classList.toggle("done", res.done);
  }

  /* ---------- Map ---------- */
  // Stamen Watercolor base with an optional place-name overlay (served by Stadia Maps:
  // free on localhost, needs an API key once the site is hosted).
  const BASE_URL = "https://tiles.stadiamaps.com/tiles/stamen_watercolor/{z}/{x}/{y}.jpg";
  const LABELS_URL = "https://tiles.stadiamaps.com/tiles/stamen_terrain_labels/{z}/{x}/{y}{r}.png";
  const tileOpts = { maxZoom: 16, attribution: '&copy; <a href="https://stadiamaps.com/">Stadia Maps</a> &copy; <a href="https://stamen.com/">Stamen Design</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' };
  const borderStyle = { color: "#5b4233", weight: 0.8, opacity: 0.5, fill: false, interactive: false };
  const addBorders = (m) => L.geoJSON(countries.filter((c) => c.id !== "010").map((c) => c.feature), { style: borderStyle, interactive: false }).addTo(m);
  const pinIcon = (cls, label) => L.divIcon({ className: "", html: `<span class="mpin ${cls}"><b>${label}</b></span>`, iconSize: [26, 26], iconAnchor: [13, 32] });
  const homeIcon = L.divIcon({ className: "", html: '<span class="home">★</span>', iconSize: [34, 34], iconAnchor: [17, 17] });

  // Stadia only serves a hosted site once its domain is added in the Stadia dashboard.
  // Until then its tiles fail, so the map switches to the standard OpenStreetMap tiles
  // (names are drawn into them, so the separate label layer is dropped). OSM's tile
  // servers are only for light use, so this is a stopgap for testing, not for launch.
  const FALLBACK = { base: "https://tile.openstreetmap.org/{z}/{x}/{y}.png" };
  const stadiaLayers = [];
  let usingFallback = false;
  function stadia(url, opts, kind) {
    const layer = L.tileLayer(url, opts);
    let fails = 0;
    layer.on("tileerror", () => { if (++fails >= 2) useFallback(); });
    stadiaLayers.push([layer, kind]);
    return layer;
  }
  function useFallback() {
    if (usingFallback) return;
    usingFallback = true;
    stadiaLayers.forEach(([layer, kind]) => {
      if (kind === "labels") { if (layer._map) layer._map.removeLayer(layer); return; }
      layer.options.maxZoom = 19;
      layer.setUrl(FALLBACK.base);
    });
    $(".leaflet-tile-pane") && document.querySelectorAll(".leaflet-tile-pane").forEach((p) => p.classList.add("osm"));
  }

  const map = L.map("map", { worldCopyJump: true, minZoom: 2, maxZoom: 12 }).setView([25, 10], 2);
  stadia(BASE_URL, tileOpts, "base").addTo(map);
  // A refused Stadia tile still arrives as an image (a "401" picture), so tile errors don't
  // catch it. Ask for one tile up front and switch to CARTO if Stadia says no.
  fetch("https://tiles.stadiamaps.com/tiles/stamen_watercolor/2/2/1.jpg")
    .then((r) => { if (!r.ok) useFallback(); })
    .catch(useFallback);
  // Place names sit in their own pane above the borders, and the borders fade at the
  // zoom levels where names are densest so the two don't fight.
  const labelPane = map.createPane("labels");
  labelPane.style.zIndex = 450;
  labelPane.style.pointerEvents = "none";
  const labelLayer = stadia(LABELS_URL, { maxZoom: 16, pane: "labels" }, "labels");
  let borderLayer = null;
  function styleBorders() {
    if (!borderLayer) return;
    const z = map.getZoom();
    borderLayer.setStyle({ opacity: !state.prefs.labels ? 0.55 : z <= 3 ? 0.45 : z <= 6 ? 0.2 : 0.4 });
  }
  map.on("zoomend", () => styleTowns());
  map.on("zoomend", styleBorders);

  // Small towns the map provider doesn't label. A dish's tiny hometown goes here together with
  // its neighbours, so the hometown isn't the only added name. Shown when zoomed in.
  const townLayer = L.layerGroup();
  (window.EXTRA_TOWNS || []).forEach((t) => L.marker([t.lat, t.lng], {
    pane: "labels", interactive: false, keyboard: false,
    icon: L.divIcon({ className: "town", html: `<i></i><span>${esc(t.name)}</span>`, iconSize: [0, 0] })
  }).addTo(townLayer));
  function styleTowns() {
    if (state.prefs.labels && map.getZoom() >= 9) townLayer.addTo(map); else map.removeLayer(townLayer);
  }
  function setTiles() {
    if (state.prefs.labels && !usingFallback) labelLayer.addTo(map); else map.removeLayer(labelLayer);
    styleBorders();
    styleTowns();
  }
  setTiles();
  const gl = L.layerGroup().addTo(map);
  map.attributionControl.setPrefix(false);
  map.attributionControl.getContainer().addEventListener("click", (e) => { if (e.target.tagName !== "A") e.currentTarget.classList.toggle("open"); });
  window.__map = map; // exposed for debugging in the browser console
  if (window.ResizeObserver) new ResizeObserver(() => map.invalidateSize()).observe(map.getContainer());

  map.on("click", (e) => {
    if (resOf(cur).done) return;
    if (draft) draft.setLatLng(e.latlng);
    else {
      draft = L.marker(e.latlng, { icon: pinIcon("draft", "?"), draggable: true, zIndexOffset: 1000 }).addTo(map);
    }
    $("#dropBtn").disabled = false;
    sfx.place();
  });

  function clearDraft() { if (draft) { map.removeLayer(draft); draft = null; } }

  function drawGame(fit) {
    const res = resOf(cur), o = cur.origin;
    gl.clearLayers();
    const inCountry = res.done || res.guesses.some((g) => g.status === "country");
    if (inCountry && countries) {
      const c = countries.find((x) => x.id === o.iso);
      if (c) L.geoJSON(c.feature, { interactive: false, style: { color: "#55632b", weight: 2.5, dashArray: "6 5", fillColor: "#6d7b3c", fillOpacity: 0.1 } }).addTo(gl);
    }
    res.guesses.forEach((g, i) => L.marker([g.lat, g.lng], { icon: pinIcon(heat(g) + (i === justDropped ? " new" : ""), i + 1), interactive: false }).addTo(gl));
    if (justDropped >= 0) {
      const g = res.guesses[justDropped];
      L.marker([g.lat, g.lng], { interactive: false, icon: L.divIcon({ className: "", html: `<span class="ripple ${heat(g)}"></span>`, iconSize: [0, 0] }) }).addTo(gl);
    }
    if (res.done) {
      L.circle([o.lat, o.lng], { radius: o.radiusKm * 1000, color: "#6d7b3c", weight: 1.5, fillOpacity: 0.12, interactive: false }).addTo(gl);
      L.marker([o.lat, o.lng], { icon: homeIcon, zIndexOffset: 500 }).addTo(gl).bindPopup(`<b>${esc(cur.name)}</b><br>${esc(o.place)}, ${esc(o.country)}`);
      const last = res.guesses[res.guesses.length - 1];
      if (!res.won && last) L.polyline([[last.lat, last.lng], [o.lat, o.lng]], { color: "#b4472f", weight: 2, dashArray: "4 6", interactive: false }).addTo(gl);
      if (fit) {
        if (res.won || !last) map.flyTo([o.lat, o.lng], 7, { duration: 1 });
        else map.flyToBounds([[last.lat, last.lng], [o.lat, o.lng]], { padding: [60, 60], maxZoom: 7, duration: 1 });
      }
    }
  }

  function dropPin() {
    if (!draft) return;
    const res = resOf(cur), o = cur.origin;
    if (res.done) return;
    const ll = draft.getLatLng().wrap();
    const km = haversine(ll.lat, ll.lng, o.lat, o.lng);
    const c = countryAt(ll.lng, ll.lat);
    const status = km <= o.radiusKm ? "win" : c && c.id === o.iso ? "country" : "miss";
    const tier = status === "miss" ? tierOf(c || nearestCountry(ll.lng, ll.lat), o.iso) : null;
    const firstInCountry = status === "country" && !res.guesses.some((g) => g.status === "country");
    res.guesses.push({ lat: +ll.lat.toFixed(4), lng: +ll.lng.toFixed(4), km: Math.round(km), country: c ? c.name : null, status, tier });
    if (status === "win") { res.done = true; res.won = true; }
    else if (res.guesses.length >= MAX_PINS) { res.done = true; res.won = false; }
    else freshHint = [Math.min(res.guesses.length, 4), ...(firstInCountry ? [4] : [])];
    state.results[cur.id] = res;
    if (res.done) {
      res.date = dateKey();
      if (curIdx === todayIdx) updateStreak(res.won);
    }
    save();
    clearDraft();
    sfx.thunk();
    if (res.done) (res.won ? sfx.win : sfx.lose)();
    else if (firstInCountry) sfx.country();
    else sfx.heat(+heat(res.guesses[res.guesses.length - 1])[1] - 1);
    if (res.won) showWinBanner(res.guesses.length);
    justDropped = res.guesses.length - 1;
    drawGame(true);
    justDropped = -1;
    renderPlay();
  }

  // The big "Mapetite fulfilled!" moment, shown once over the map when the hometown is found.
  let bannerTimer = null;
  function showWinBanner(pins) {
    const b = $("#winBanner");
    $("#winBannerSub").textContent = pins === 1 ? "On the very first pin" : `Hometown found in ${pins} pins`;
    b.hidden = false;
    b.classList.remove("show");
    void b.offsetWidth; // restart the animation
    b.classList.add("show");
    clearTimeout(bannerTimer);
    bannerTimer = setTimeout(() => { b.hidden = true; }, 3200);
  }

  function updateStreak(won) {
    const s = state.streak, today = dateKey();
    if (s.last === today) return;
    const y = new Date(); y.setDate(y.getDate() - 1);
    s.count = won ? (s.last === dateKey(y) ? s.count + 1 : 1) : 0;
    s.best = Math.max(s.best, s.count);
    s.last = today;
  }

  function loadDish(idx) {
    curIdx = idx; cur = DISHES[idx]; freshHint = [];
    clearDraft();
    const res = resOf(cur);
    if (res.done) { drawGame(false); map.setView([cur.origin.lat, cur.origin.lng], 6); }
    else {
      drawGame(false);
      const last = res.guesses[res.guesses.length - 1];
      if (last && last.status === "country") map.setView([last.lat, last.lng], 5); else map.setView([25, 10], 2);
    }
    renderPlay();
    $(".t1").textContent = idx === todayIdx ? "Today" : `Dish No. ${idx + 1}`;
  }

  fetch(BORDERS_URL).then((r) => r.json()).then((topo) => {
    countries = topojson.feature(topo, topo.objects.countries).features
      .filter((f) => f.geometry)
      .map((f) => { const wrapped = unwrap(f.geometry); return { id: f.id, name: f.properties.name, geom: f.geometry, bbox: bboxOf(f.geometry), wrapped, feature: f }; });
    borderLayer = addBorders(map);
    styleBorders();
    if (atlasMap) addBorders(atlasMap);
    drawGame(false);
  }).catch(() => { $("#geoWarn").hidden = false; });

  /* ---------- Other views ---------- */
  let cookFilter = "all";

  function cardHTML(d, i, mode) {
    const res = resOf(d);
    let tag = "", name = "", sub = "";
    if (res.done) {
      tag = res.won ? `<span class="tag won">Found in ${res.guesses.length}</span>` : `<span class="tag lost">Missed</span>`;
      name = esc(d.name); sub = `${esc(d.origin.place)}, ${esc(d.origin.country)}`;
    } else if (res.guesses.length) {
      tag = `<span class="tag prog">${res.guesses.length} of ${MAX_PINS} pins used</span>`;
      name = "Mystery dish"; sub = esc(d.course);
    } else {
      tag = i === todayIdx ? `<span class="tag today">Today</span>` : "";
      name = "Mystery dish"; sub = esc(d.course);
    }
    const action = mode === "cook" ? "read" : "play";
    return `<button class="card" data-action="${action}" data-idx="${i}">
      <img src="${esc(d.image.url)}" alt="" loading="lazy">${tag}${isFav(d) ? '<span class="heart">♥</span>' : ""}
      <span class="no">Dish No. ${i + 1}</span><span class="nm">${name}</span><span class="sub">${sub}</span></button>`;
  }

  function renderCookbook() {
    document.querySelectorAll("[data-filter]").forEach((b) => b.classList.toggle("on", b.dataset.filter === cookFilter));
    const items = DISHES.map((d, i) => [d, i]).filter(([d]) => {
      const r = resOf(d);
      return r.done && (cookFilter === "all" || (cookFilter === "fav" && isFav(d)) || (cookFilter === "found" && r.won));
    });
    $("#cookbookCards").innerHTML = items.length
      ? items.map(([d, i]) => cardHTML(d, i, "cook")).join("")
      : `<p class="empty">${cookFilter === "all" ? "No recipes yet. Finish today's dish and it will be pasted in here." : "Nothing under this filter yet."}</p>`;
  }

  function renderArchive() {
    $("#archiveCards").innerHTML = DISHES.map((d, i) => cardHTML(d, i, "archive")).join("");
  }

  let atlasMap = null, atlasLayer = null;
  function renderAtlas() {
    if (!atlasMap) {
      atlasMap = L.map("atlasMap", { worldCopyJump: true, minZoom: 2, maxZoom: 8 }).setView([25, 10], 2);
      const atlasTiles = stadia(BASE_URL, tileOpts, "base").addTo(atlasMap);
      if (usingFallback) { atlasTiles.setUrl(FALLBACK.base); atlasMap.getPane("tilePane").classList.add("osm"); }
      if (countries) addBorders(atlasMap);
      atlasLayer = L.layerGroup().addTo(atlasMap);
      atlasMap.getContainer().classList.add("done");
    }
    atlasLayer.clearLayers();
    const found = DISHES.filter((d) => resOf(d).won);
    found.forEach((d) => L.marker([d.origin.lat, d.origin.lng], { icon: homeIcon }).addTo(atlasLayer).bindPopup(`<b>${esc(d.name)}</b><br>${esc(d.origin.place)}, ${esc(d.origin.country)}`));
    const conts = [...new Set(DISHES.map((d) => d.continent))];
    $("#atlasSummary").innerHTML = `
      <div class="big">${found.length} <small>of ${N} hometowns found</small></div>
      <div class="bars">${conts.map((c) => {
        const all = DISHES.filter((d) => d.continent === c), got = all.filter((d) => resOf(d).won).length;
        return `<div class="bar"><span>${esc(c)}</span><span class="track"><span class="fill" style="display:block;width:${(got / all.length) * 100}%"></span></span><span class="n">${got}/${all.length}</span></div>`;
      }).join("")}</div>
      ${found.length ? `<ul class="stamps">${found.map((d) => `<li><b>${esc(d.name)}</b> · ${esc(d.origin.place)}, ${esc(d.origin.country)}</li>`).join("")}</ul>` : `<p class="empty">Find a dish's hometown to earn your first stamp.</p>`}`;
    setTimeout(() => atlasMap.invalidateSize(), 0);
  }

  function renderStats() {
    const done = DISHES.map(resOf).filter((r) => r.done), won = done.filter((r) => r.won);
    const avg = won.length ? (won.reduce((a, r) => a + r.guesses.length, 0) / won.length).toFixed(1) : "–";
    const firsts = done.map((r) => r.guesses[0].km);
    const best = firsts.length ? `${fmt(Math.min(...firsts))} km` : "–";
    const tile = (v, k) => `<div class="tile"><div class="v">${v}</div><div class="k">${k}</div></div>`;
    const maxBar = Math.max(1, ...[1, 2, 3, 4, 5].map((n) => won.filter((r) => r.guesses.length === n).length), done.length - won.length);
    const row = (label, n) => `<div class="bar"><span>${label}</span><span class="track"><span class="fill" style="display:block;width:${(n / maxBar) * 100}%"></span></span><span class="n">${n}</span></div>`;
    $("#statsBody").innerHTML = `
      <div class="tiles">
        ${tile(done.length, "Dishes played")}
        ${tile(done.length ? Math.round((won.length / done.length) * 100) + "%" : "–", "Hometowns found")}
        ${tile(state.streak.count, "Daily streak")}
        ${tile(state.streak.best, "Best streak")}
        ${tile(avg, "Average pins")}
        ${tile(best, "Closest first pin")}
      </div>
      <div class="dist"><h3>Pins needed</h3><div class="bars">
        ${[1, 2, 3, 4, 5].map((n) => row(`${n} pin${n > 1 ? "s" : ""}`, won.filter((r) => r.guesses.length === n).length)).join("")}
        ${row("Missed", done.length - won.length)}
      </div></div>`;
  }

  function show(view) {
    document.querySelectorAll(".view").forEach((v) => (v.hidden = v.id !== "view-" + view));
    document.querySelectorAll(".tab").forEach((t) => t.classList.toggle("on", t.dataset.view === view));
    if (view === "play") setTimeout(() => map.invalidateSize(), 0);
    if (view === "cookbook") renderCookbook();
    if (view === "archive") renderArchive();
    if (view === "atlas") renderAtlas();
    if (view === "stats") renderStats();
    window.scrollTo({ top: 0 });
  }

  /* ---------- Overlay, share, toast ---------- */
  function openSheet(html) { $("#sheetBody").innerHTML = html; $("#overlay").hidden = false; }
  function closeSheet() { $("#overlay").hidden = true; $("#sheetBody").innerHTML = ""; }
  let toastTimer = null;
  function toast(msg) {
    const t = $("#toast"); t.textContent = msg; t.hidden = false;
    clearTimeout(toastTimer); toastTimer = setTimeout(() => (t.hidden = true), 2200);
  }

  const HOW = `<h2>How to play</h2>
    <ol class="how">
      <li>Each day the cookbook shows one mystery dish: a photo and a short description. The name is blanked out.</li>
      <li>Tap the map to place a pin where you think the dish was born, then press <strong>Drop pin</strong>. You get ${MAX_PINS} pins.</li>
      <li>Every pin tells you roughly how far away the hometown is, and changes colour from cold to hot:
        <span class="key h1"></span>red is far, <span class="key h3"></span>yellow is closer, <span class="key h5"></span>green is very close. Each miss also inks in another part of the recipe.</li>
      <li>Pin the right country and its border is outlined, and a hint about the town itself inks in.</li>
      <li><span class="key win"></span>Pin the hometown itself to win. The full recipe and its origin story are saved to your cookbook.</li>
    </ol>
    <div class="actions"><button class="btn primary" data-action="close">Start cooking</button></div>`;

  function creditsHTML() {
    return `<h2>Photo credits</h2><p>Dish names are hidden here, but the source links are spoilers.</p><ul class="creditlist">${DISHES.map((d, i) =>
      `<li>Dish No. ${i + 1}: ${esc(d.image.author)}, ${esc(d.image.license)} · <a href="${esc(d.image.page)}" target="_blank" rel="noopener">source</a></li>`).join("")}</ul>
      <p class="credit">Photos are from Wikimedia Commons and are shown cropped. Map tiles © OpenStreetMap contributors © CARTO. Borders from Natural Earth.</p>`;
  }

  function shareText() {
    const res = resOf(cur);
    const lines = res.guesses.map((g) => g.status === "win" ? "📍✅ Mapetite fulfilled!" : g.status === "country" ? `📍${{ h1: "🟥", h2: "🟧", h3: "🟨", h4: "🟩", h5: "🟩" }[heat(g)]} right country · ${aboutKm(g.km)}` : `📍${{ h1: "🟥", h2: "🟧", h3: "🟨", h4: "🟩", h5: "🟩" }[heat(g)]} ${TIER_TEXT[g.tier].toLowerCase()} · ${aboutKm(g.km)}`);
    return `Mapetite · Dish No. ${curIdx + 1} · ${res.won ? res.guesses.length : "X"}/${MAX_PINS}\n${lines.join("\n")}`;
  }
  function copy(text) {
    const done = () => toast("Result copied");
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, () => openSheet(`<h2>Your result</h2><pre>${esc(text)}</pre>`));
    else openSheet(`<h2>Your result</h2><pre>${esc(text)}</pre>`);
  }

  /* ---------- Events ---------- */
  document.addEventListener("click", (e) => {
    const tab = e.target.closest(".tab");
    if (tab) { if (tab.dataset.view === "play" && tab.classList.contains("on") && curIdx !== todayIdx) loadDish(todayIdx); show(tab.dataset.view); return; }
    if (e.target.id === "overlay") { closeSheet(); return; }
    const el = e.target.closest("[data-action]");
    if (!el) return;
    const a = el.dataset.action;
    if (a === "drop") dropPin();
    else if (a === "how") openSheet(HOW);
    else if (a === "credits") openSheet(creditsHTML());
    else if (a === "close") closeSheet();
    else if (a === "goto") show(el.dataset.view);
    else if (a === "share") copy(shareText());
    else if (a === "filter") { cookFilter = el.dataset.filter; renderCookbook(); }
    else if (a === "play") { loadDish(+el.dataset.idx); show("play"); }
    else if (a === "read") { const d = DISHES[+el.dataset.idx]; openSheet(`<div class="reader" data-idx="${el.dataset.idx}">${recipeHTML(d, resOf(d), { read: true })}</div>`); }
    else if (a === "fav") {
      const id = el.dataset.id;
      state.favs = state.favs.includes(id) ? state.favs.filter((x) => x !== id) : [...state.favs, id];
      save();
      const reader = $("#sheetBody .reader");
      if (reader) { const d = DISHES[+reader.dataset.idx]; reader.innerHTML = recipeHTML(d, resOf(d), { read: true }); renderCookbook(); }
      if (cur.id === id) renderPlay();
    }
    else if (a === "reset") {
      if (confirm("Clear all saved progress in this browser?")) { state = blank(); state.prefs.seenHow = true; save(); loadDish(todayIdx); show("play"); toast("Progress cleared"); }
    }
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeSheet(); });

  const st = $("#soundToggle");
  st.checked = state.prefs.sound !== false;
  st.addEventListener("change", () => { state.prefs.sound = st.checked; save(); if (st.checked) sfx.place(); });
  const lt = $("#labelsToggle");
  lt.checked = state.prefs.labels;
  lt.addEventListener("change", () => { state.prefs.labels = lt.checked; save(); setTiles(); });

  /* ---------- Start ---------- */
  loadDish(todayIdx);
  show("play");
  if (!state.prefs.seenHow) { openSheet(HOW); state.prefs.seenHow = true; save(); }
})();
