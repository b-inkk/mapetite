(function () {
  "use strict";

  const DISHES = window.DISHES;
  // Set by the Reddit app (devvit/src/client/boot.js) before this file runs; absent on the website.
  //   day: today's dish number from the server (UTC), so every Reddit player shares one "today"
  //   postDish: the dish this Reddit post is about; onSave(state): keeps progress on the server
  //   onShare(text, dish): posts or shares a finished result; reddit: true swaps site-only copy
  const HOST = window.MAPETITE || null;
  const N = DISHES.length;
  const MAX_PINS = 5;
  // ?profile=name keeps a separate save, handy for testing without touching your own progress.
  const PROFILE = new URLSearchParams(location.search).get("profile") || "";
  const KEY = "miseenmap.v2" + PROFILE;
  // The random player id sent with Tasty/Bleh votes and finished results (see privacy.html).
  // Made the first time it's needed, linked to nothing else, and deleted by Reset progress.
  const PID_KEY = "miseenmap.pid" + PROFILE;
  // Launch day: Dish No. 1 is released on this date and one new dish follows every day after.
  // Past dishes stay free to play from the cookbook; future ones stay hidden until their day.
  // No launch date is set yet. For the prototype this is back-dated 22 days before the site
  // went up at mapetite.fun (17 Nov 2026), so there are 22 past dishes to play from day one.
  // Change it to the real launch day (months count from 0: 9 = October, 10 = November).
  const EPOCH = new Date(2026, 9, 26); // 26 Oct 2026
  const BORDERS_URL = "map/countries-50m.json";

  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmt = (n) => Math.round(n).toLocaleString("en-US");
  const ORD = ["1st", "2nd", "3rd", "4th"];

  /* ---------- Dates ---------- */
  const midnight = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const dayNum = (d = new Date()) => Math.round((midnight(d) - EPOCH) / 864e5);
  const dateKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  // How many dishes are out so far. Once the written dishes run out, the newest one stays as
  // today's dish until more are added to data.js.
  const DAY = HOST && Number.isInteger(HOST.day) ? HOST.day : dayNum();
  const RELEASED = Math.max(1, Math.min(N, DAY + 1));
  if (DAY + 1 > N) console.warn(`Mapetite has run out of new dishes: day ${dayNum() + 1}, but only ${N} written.`);
  const todayIdx = RELEASED - 1;
  const OUT = DISHES.slice(0, RELEASED); // dishes released so far
  const dishDate = (i) => { const d = new Date(EPOCH); d.setDate(d.getDate() + i); return d.toLocaleDateString("en-GB", { day: "numeric", month: "short" }); };
  const todayLabel = new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long" });

  /* ---------- Saved state ---------- */
  const blank = () => ({ results: {}, favs: [], taste: {}, prefs: { labels: true, sound: true, seenHow: false, seenData: false }, streak: { count: 0, best: 0, last: null } });
  let state = blank();
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s) state = { ...state, ...s, prefs: { ...state.prefs, ...(s.prefs || {}) }, streak: { ...state.streak, ...(s.streak || {}) } };
  } catch (e) { /* storage unavailable: play without saving */ }
  const save = () => {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
    if (HOST && HOST.onSave) HOST.onSave(state);
  };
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
      ink: guard(() => tone(1300, 0, 0.05, { type: "sine", vol: 0.04 })),
      // A soft paper swish: a short burst of filtered noise that swells and fades.
      page: guard(() => {
        const c = ac(), n = Math.floor(c.sampleRate * 0.42), buf = c.createBuffer(1, n, c.sampleRate), d = buf.getChannelData(0);
        for (let i = 0; i < n; i++) { const t = i / n; d[i] = (Math.random() * 2 - 1) * Math.pow(Math.sin(Math.PI * Math.pow(t, 0.7)), 2); }
        const src = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
        src.buffer = buf; f.type = "bandpass"; f.frequency.setValueAtTime(1400, c.currentTime); f.frequency.linearRampToValueAtTime(3200, c.currentTime + 0.4); f.Q.value = 0.6; g.gain.value = 0.09;
        src.connect(f).connect(g).connect(c.destination); src.start();
      })
    };
  })();
  const resOf = (d) => state.results[d.id] || { guesses: [], done: false, won: false };
  const isFav = (d) => state.favs.includes(d.id);
  // Tasty or Bleh: once a dish is finished, would you eat it? One vote per dish, kept with your
  // progress; press the same side again to take the vote back.
  const tasteOf = (d) => (state.taste || {})[d.id] || "";
  // Once you've voted, the crowd's split shows beside the buttons (only once 10+ people voted).
  function tasteHTML(d) {
    const v = tasteOf(d), s = crowd[d.id];
    const side = (k, label) => `<button class="tside ${k}${v === k ? " on" : ""}" data-action="taste" data-id="${d.id}" data-v="${k}" aria-pressed="${v === k}">${label}</button>`;
    const all = s && s.votes ? s.votes.tasty + s.votes.bleh : 0;
    // Under 10 votes the server sends none, and nothing shows at all (user's choice, 20 Nov 2026).
    const split = v && all ? `<span class="tsplit"><b>${pct(s.votes.tasty, all)}% tasty</b> · ${fmt(all)} votes</span>` : "";
    return `<div class="taste${v ? " voted" : ""}"><span class="tq">How does it look?</span>
      <span class="meter" role="group" aria-label="How does it look?">${side("bleh", "Bleh")}${side("tasty", "Tasty")}</span>${split}</div>`;
  }
  // How everyone else did on a finished dish (only once 10+ people have finished it).
  function crowdHTML(d) {
    const r = crowd[d.id] && crowd[d.id].results;
    if (!r) return `<p class="crowd" hidden></p>`;
    return `<p class="crowd">Everyone so far: <b>${pct(r.solved, r.plays)}%</b> found the hometown, <b>${pct(r.wonIn[0], r.plays)}%</b> on the first pin <small>· ${fmt(r.plays)} cooks</small></p>`;
  }
  // What sits under the hometown story once a dish is finished.
  const afterHTML = (d) => tasteHTML(d) + crowdHTML(d);
  // Redraw just that part of today's recipe page, so an unfolded recipe stays open.
  const setAfter = () => { const el = $("#recipe .after"); if (el) el.innerHTML = afterHTML(cur); };

  /* ---------- Shared numbers (server) ---------- */
  // Tasty/Bleh votes and finished results go to /api (src/worker.js) and the crowd's totals come
  // back. What is sent is listed in privacy.html. Everything here fails quietly: with no server
  // the game plays exactly the same, just without the crowd numbers.
  const crowd = {}; // dish id -> { votes, results } from the server
  const pct = (a, b) => Math.round((a / b) * 100);
  let pidMem = null;
  function playerId(make) {
    try { pidMem = localStorage.getItem(PID_KEY) || pidMem; } catch (e) {}
    if (!pidMem && make) {
      pidMem = crypto.randomUUID ? crypto.randomUUID()
        : "10000000-1000-4000-8000-100000000000".replace(/[018]/g, (c) => (c ^ (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (c / 4)))).toString(16));
      try { localStorage.setItem(PID_KEY, pidMem); } catch (e) {}
    }
    return pidMem;
  }
  async function api(path, body) {
    try {
      const r = await fetch(path, body ? { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) } : {});
      if (!r.ok) return null;
      const s = await r.json();
      if (s && s.dish) crowd[s.dish] = s;
      return s;
    } catch (e) { return null; }
  }
  // Redraw whatever is showing this dish's crowd numbers.
  function refreshCrowd(id) {
    if (cur && cur.id === id && resOf(cur).done) setAfter();
    const reader = $("#sheetBody .reader");
    if (reader && DISHES[+reader.dataset.idx].id === id) {
      const d = DISHES[+reader.dataset.idx], t = reader.querySelector(".taste"), c = reader.querySelector(".crowd");
      if (t) t.outerHTML = tasteHTML(d);
      if (c) c.outerHTML = crowdHTML(d);
    }
  }
  const asking = new Set(), posting = new Set();
  function needCrowd(d) {
    if (crowd[d.id] || asking.has(d.id) || posting.has(d.id)) return;
    asking.add(d.id);
    api(`/api/dish/${encodeURIComponent(d.id)}/stats`).then((s) => { asking.delete(d.id); if (s) refreshCrowd(d.id); });
  }
  function sendVote(id) {
    api("/api/vote", { pid: playerId(true), dish: id, vote: (state.taste || {})[id] || null }).then((s) => s && refreshCrowd(id));
  }
  // A finished dish is sent once. Dishes finished before this existed have no country codes
  // on their pins and are never sent. Returns true while a send is under way.
  function sendResult(d) {
    const res = resOf(d);
    if (posting.has(d.id)) return true;
    if (!res.done || res.synced || !res.guesses.length || !res.guesses.every((g) => "cc" in g)) return false;
    posting.add(d.id);
    api("/api/result", { pid: playerId(true), dish: d.id, daily: !!res.daily, solved: !!res.won, guesses: res.guesses.map((g) => ({ cc: g.cc, km: g.km })) })
      .then((s) => {
        posting.delete(d.id);
        if (!s) return;
        if (state.results[d.id] === res) { res.synced = true; save(); }
        refreshCrowd(d.id);
      });
    return true;
  }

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
  // Pin colour starts as the map's own land colour when far away and turns redder the closer
  // it gets (h1 far … h5 very close); only the winning pin is green.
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

  // The photo credit, kept to the least the licences ask for, in small print at the bottom-left
  // of the page: "Photo by <name>", plus the licence linked to its text for CC BY / BY-SA photos
  // (those licences require it; CC0 photos need nothing). No link to the photo's Wikimedia page,
  // since its file name gives the dish away.
  const licenceUrl = (lic) => {
    const m = lic.match(/^CC (BY(?:-SA)?) ([\d.]+)$/);
    return m ? `https://creativecommons.org/licenses/${m[1].toLowerCase()}/${m[2]}/` : "";
  };
  const creditText = (d) => `Photo by ${d.image.author}${licenceUrl(d.image.license) ? ` · ${d.image.license}` : ""}`;
  function photoCredit(d) {
    const lic = licenceUrl(d.image.license);
    const licHTML = lic ? ` · <a href="${lic}" target="_blank" rel="noopener license">${esc(d.image.license)}</a>` : "";
    return `<p class="pcredit">Photo by ${esc(d.image.author)}${licHTML}</p>`;
  }

  function recipeHTML(d, res, opts = {}) {
    const idx = DISHES.indexOf(d);
    const misses = res.guesses.filter((g) => g.status !== "win").length;
    const unlocked = res.done ? 4 : Math.min(misses, 4);
    const inCountry = res.guesses.some((g) => g.status === "country");
    const fresh = opts.fresh || [];
    const title = res.done ? d.name : mask(d.name);
    const kickRight = opts.read ? "" : idx === todayIdx ? `Today's dish · ${todayLabel}` : `Dish No. ${idx + 1} · ${dishDate(idx)}`;
    const hint = (n, head, body, open = unlocked >= n, when = `after miss ${n}`) => {
      if (open) return `<section class="hint${fresh.includes(n) ? " fresh" : ""}"><h3>${head}</h3>${body}</section>`;
      return `<section class="hint locked"><h3>${head}</h3><p class="when">${when}</p><div class="lines"></div></section>`;
    };
    const list = (arr) => `<ul>${arr.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;

    let h = `<div class="kicker"><span>Dish No. ${idx + 1}</span><span>${kickRight}</span></div>`;
    let stamp = "";
    if (res.done) {
      stamp = res.won
        ? `<div class="stamp won${res.alt ? " alt" : ""}">Mapetite fulfilled<small>${res.alt ? "disputed hometown · " : ""}in ${res.guesses.length} pin${res.guesses.length > 1 ? "s" : ""}</small></div>`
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
      return h + photoCredit(d);
    }

    const o = d.origin;
    // Rival claims stay folded away behind a small link, so the story reads cleanly.
    const claims = d.disputed ? `<details class="claims"><summary>Other claims</summary><p>${esc(d.disputed)}</p></details>` : "";
    h += `<div class="origin"><div class="where">${esc(o.place)}, ${esc(o.country)}</div><p>${esc(d.story)}</p>${claims}</div>`;
    // Under the story: the Tasty/Bleh vote, the recipe, then the buttons. On the Today page the
    // recipe starts folded so the buttons stay in view; in the cookbook it's open.
    h += `<div class="after">${afterHTML(d)}</div>`;
    h += `<details class="recipe"${opts.read ? " open" : ""}><summary><span class="rs">The recipe</span><span class="meta">${esc(d.recipe.serves)} · ${esc(d.recipe.time)}</span></summary>
      <section class="hint"><h3>Ingredients</h3>${list(d.recipe.ingredients)}</section>
      <section class="hint"><h3>Method</h3><ol class="method">${d.recipe.steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ol></section></details>`;
    h += `<div class="actions">${opts.read ? favBtn(d) : doneActions(d)}</div>`;
    if (!opts.read) return h + photoCredit(d);
    // How this dish was played: every pin in order (in play the same list is under the map).
    const n = res.guesses.length;
    const closest = Math.min(...res.guesses.map((g) => g.km));
    const how = res.won ? `Found on pin ${n} of ${MAX_PINS}` : `Not found in ${MAX_PINS} pins · closest pin ${aboutKm(closest)}`;
    const played = res.date ? ` · played ${new Date(res.date + "T12:00").toLocaleDateString("en-GB", { day: "numeric", month: "short" })}` : "";
    h += `<section class="hint pinhistory"><h3>Your pins</h3><p class="meta">${how}${played}</p><ol class="log">${logHTML(d, res)}</ol>
      <button class="linkbtn" data-action="play" data-idx="${idx}">See them on the map</button></section>`;
    return h + photoCredit(d);
  }

  const favBtn = (d, short) => `<button class="btn fav${isFav(d) ? " on" : ""}" data-action="fav" data-id="${d.id}">${isFav(d) ? "♥ Favourite" : short ? "♡ Favourite" : "♡ Add to favourites"}</button>`;
  // The buttons under today's finished dish.
  const doneActions = (d) => `${favBtn(d, true)}<button class="btn" data-action="share">${HOST && HOST.reddit ? "Comment result" : "Share result"}</button><button class="btn" data-action="goto" data-view="cookbook">Play another</button>`;

  // A pin this close to the hometown wins: each dish's radius in data.js, made 25% roomier,
  // then another 15% (user, 19 Nov 2026): 1.25 × 1.15.
  const winKm = (o) => o.radiusKm * 1.4375;
  // Some dishes have a second, disputed hometown (d.alt). Pinning it also wins, but the
  // distances, country check and compass always work from the main hometown.
  const altPlace = (d) => d.alt ? d.alt.place.split(",")[0] : "";

  // The compass: from the first pin on, every pin also says which way the hometown lies,
  // and the latest pin gets a torch beam on the map lighting up that way.
  const COMPASS_FROM = 1; // pin number the compass starts on
  const DIRS = ["north", "north-east", "east", "south-east", "south", "south-west", "west", "north-west"];
  // Direction as drawn on the flat map (a straight line between the two points), so the words
  // always agree with the needle the player sees. 0 = north, 90 = east.
  function bearingTo(g, o) {
    const r = Math.PI / 180, merc = (lat) => Math.log(Math.tan(Math.PI / 4 + (lat * r) / 2));
    let dl = o.lng - g.lng; if (dl > 180) dl -= 360; if (dl < -180) dl += 360; // the nearer way round
    return (Math.atan2(dl * r, merc(o.lat) - merc(g.lat)) / r + 360) % 360;
  }
  // The compass only gives one of eight directions, like a torch beam, never the exact line.
  const octant = (g, o) => Math.round(bearingTo(g, o) / 45) % 8;
  const dirOf = (g, o) => DIRS[octant(g, o)];
  // Pins that get a direction (the winning pin needs none).
  const guided = (res, i) => res.guesses[i].status !== "win" && i + 1 >= COMPASS_FROM;

  function feedbackHTML(d, res) {
    const o = d.origin, g = res.guesses[res.guesses.length - 1];
    if (!g) return HOST && HOST.reddit
      ? `Drag your figure onto the map where you think this dish was born, nudge it into place, then press <strong>Drop pin</strong>. You have ${MAX_PINS} pins.`
      : `Tap the map to place a pin, drag it to adjust, then press <strong>Drop pin</strong>. You have ${MAX_PINS} pins.`;
    if (res.done && res.won && res.alt && d.alt) return `<span class="hand">Mapetite fulfilled!</span> You found <strong>${esc(d.alt.place)}, ${esc(d.alt.country)}</strong>, the disputed hometown. Most accounts credit <strong>${esc(o.place)}, ${esc(o.country)}</strong>.`;
    if (res.done && res.won) return `<span class="hand">Mapetite fulfilled!</span> This dish was born in <strong>${esc(o.place)}, ${esc(o.country)}</strong>.`;
    if (res.done) return `<span class="hand">Still hungry.</span> You are out of pins. This dish was born in <strong>${esc(o.place)}, ${esc(o.country)}</strong>, ${fmt(g.km)} km from your last pin.`;
    const left = MAX_PINS - res.guesses.length;
    const tail = ` ${left} pin${left > 1 ? "s" : ""} left.`;
    const dist = guided(res, res.guesses.length - 1) ? `${aboutKm(g.km)} to the ${dirOf(g, o)}` : aboutKm(g.km);
    if (g.status === "country") return `<span class="hand">Right country!</span> The hometown is <strong>${dist}</strong>.${tail}`;
    const where = g.country ? `Landed in <strong>${esc(g.country)}</strong>` : "Landed in open water";
    return `${where}. ${TIER_TEXT[g.tier]}, <strong>${dist}</strong>.${tail}`;
  }

  function logHTML(d, res) {
    return res.guesses.map((g, i) => {
      const txt = g.status === "win" ? (g.alt ? "found the disputed hometown" : "found the hometown")
        : g.status === "country" ? `${esc(g.country || "")} · right country · ${bandOf(g.km)}`
        : `${esc(g.country || "open water")} · ${aboutKm(g.km)}`;
      const way = guided(res, i) ? ` · ${dirOf(g, d.origin)}` : "";
      return `<li><span class="dot ${heat(g)}"></span><span>Pin ${i + 1}: ${txt}${way}</span></li>`;
    }).join("");
  }

  function renderPlay() {
    const res = resOf(cur);
    $("#recipe").innerHTML = recipeHTML(cur, res, { fresh: freshHint });
    freshHint = [];
    $("#pins").innerHTML = Array.from({ length: MAX_PINS }, (_, i) => `<span class="${res.guesses[i] ? heat(res.guesses[i]) : ""}"></span>`).join("");
    $("#feedback").innerHTML = `<span class="fb">${feedbackHTML(cur, res)}</span>`;
    if (res.done && !sendResult(cur)) needCrowd(cur);
    $("#log").innerHTML = logHTML(cur, res);
    $("#dropBtn").hidden = res.done;
    if ($("#figureTray")) $("#figureTray").hidden = res.done;
    $("#dropBtn").disabled = !draft;
    $("#mapTitle").textContent = res.done ? "The hometown" :res.guesses.some((g) => g.status === "country") ? "Now find the hometown" : "Where was this dish born?";
    map.getContainer().classList.toggle("done", res.done);
  }

  /* ---------- Map ---------- */
  // The map is drawn by ownmap.js from open data (Natural Earth shapes, GeoNames towns):
  // no map company, no key, and every place name in English.
  // Compass rose drawn like an engraved map rose: four long points and four short ones, each
  // split light and dark, with the lit point (rotated by --deg) inked red on top. The red point
  // reaches well past the pin's head (which stands 32px tall), so it still shows when it points north.
  const ROSE_SVG = (() => {
    const point = (len, w, a) => `<g transform="rotate(${a})"><path class="lt" d="M0 0L${-w} ${-w * 1.7}L0 ${-len}Z"/><path class="dk" d="M0 0L${w} ${-w * 1.7}L0 ${-len}Z"/></g>`;
    const shorts = [45, 135, 225, 315].map((a) => point(26, 3.6, a)).join("");
    const longs = [0, 90, 180, 270].map((a) => point(42, 5, a)).join("");
    return `<svg viewBox="-50 -50 100 100" width="100" height="100" aria-hidden="true"><circle class="ring" r="15"/>${shorts}${longs}
      <g class="lit"><path d="M0 0L-6.5 -12L0 -58L6.5 -12Z"/></g><circle class="hub" r="2.6"/></svg>`;
  })();
  // Map pins are the logo's bitten pin (without crumbs); the guess number sits in its hole.
  const PIN_SVG = `<svg viewBox="8 3 46 61" aria-hidden="true"><path class="body" d="M31.3 61C25.5 52 11 41 11 26A20 20 0 0 1 23.41 7.5A13 13 0 0 0 41.24 11.1A13 13 0 0 0 50.99 26.45A20 20 0 0 1 51 26C51 41 36.5 52 31.3 61Z"/><circle class="hole" cx="30.6" cy="26.3" r="8.6"/></svg>`;
  const pinIcon = (cls, label) => L.divIcon({ className: "", html: `<span class="mpin ${cls}">${PIN_SVG}<b>${label}</b></span>`, iconSize: [30, 40], iconAnchor: [15, 38] });
  const homeIcon = L.divIcon({ className: "", html: '<span class="home">★</span>', iconSize: [34, 34], iconAnchor: [17, 17] });
  const altHomeIcon = L.divIcon({ className: "", html: '<span class="home alt">☆</span>', iconSize: [34, 34], iconAnchor: [17, 17] });

  const map = L.map("map", { worldCopyJump: true, minZoom: 2, maxZoom: OwnMap.maxZoom, attributionControl: false }).setView([25, 10], 2);
  const ownMap = OwnMap.addTo(map);
  function setTiles() { ownMap.setLabels(state.prefs.labels); }
  setTiles();
  const gl = L.layerGroup().addTo(map);
  window.__map = map; // exposed for debugging in the browser console
  if (window.ResizeObserver) new ResizeObserver(() => map.invalidateSize()).observe(map.getContainer());

  // On Reddit the guess is a figure (the player's snoovatar, or the Mapetite pin if they have
  // none) dragged from a tray beside the Drop pin button onto the map. Tapping the map still
  // places it too, for keyboards, screen readers and anyone who finds dragging hard.
  const FIGURE = !!(HOST && HOST.reddit);
  const figureHTML = () => HOST && HOST.avatar
    ? `<img class="snoo" src="${esc(HOST.avatar)}" alt="" draggable="false">`
    : PIN_SVG;
  // If the avatar image can't be loaded, every figure falls back to the Mapetite pin.
  document.addEventListener("error", (e) => {
    if (!e.target.matches || !e.target.matches("img.snoo") || !HOST.avatar) return;
    HOST.avatar = null;
    document.querySelectorAll("img.snoo").forEach((img) => { img.outerHTML = PIN_SVG; });
    if (draft) draft.setIcon(figureIcon());
  }, true);
  const figureIcon = () => L.divIcon({ className: "", html: `<span class="figure onmap">${figureHTML()}</span>`, iconSize: [52, 72], iconAnchor: [26, 70] });
  function placeDraft(latlng) {
    if (resOf(cur).done) return;
    if (draft) draft.setLatLng(latlng);
    else draft = L.marker(latlng, { icon: FIGURE ? figureIcon() : pinIcon("draft", "?"), draggable: true, zIndexOffset: 1000 }).addTo(map);
    $("#dropBtn").disabled = false;
    if (FIGURE) $("#figureTray").classList.add("used");
    sfx.place();
  }
  map.on("click", (e) => placeDraft(e.latlng));

  // Drag from the tray: a copy of the figure follows the finger or mouse, and lands where it
  // is let go if that is over the map. Its feet mark the spot, like the pins' points.
  if (FIGURE) {
    const tray = document.createElement("button");
    tray.className = "figure tray"; tray.id = "figureTray"; tray.type = "button";
    tray.setAttribute("aria-label", "Your figure: drag it onto the map, or tap the map to place it");
    tray.innerHTML = figureHTML();
    $(".mapbar").prepend(tray);
    let ghost = null;
    const follow = (e) => { ghost.style.transform = `translate(${e.clientX - 26}px, ${e.clientY - 70}px)`; };
    // Move and release are watched on the whole page (not pointer capture, which some touch
    // browsers refuse), so the drag keeps going wherever the finger travels.
    const move = (e) => { if (ghost) { e.preventDefault(); follow(e); } };
    const end = (e) => {
      removeEventListener("pointermove", move); removeEventListener("pointerup", end); removeEventListener("pointercancel", end);
      if (!ghost) return;
      ghost.remove(); ghost = null; tray.classList.remove("lifted");
      if (e.type === "pointercancel") return;
      const box = map.getContainer().getBoundingClientRect();
      if (e.clientX >= box.left && e.clientX <= box.right && e.clientY >= box.top && e.clientY <= box.bottom) {
        placeDraft(map.containerPointToLatLng([e.clientX - box.left, e.clientY - box.top]));
      }
    };
    tray.addEventListener("pointerdown", (e) => {
      if (resOf(cur).done || ghost) return;
      e.preventDefault();
      ghost = document.createElement("span");
      ghost.className = "figure ghost"; ghost.innerHTML = figureHTML();
      document.body.appendChild(ghost); follow(e);
      tray.classList.add("lifted");
      addEventListener("pointermove", move, { passive: false }); addEventListener("pointerup", end); addEventListener("pointercancel", end);
    });
    // Enter or Space on the tray puts the figure in the middle of the map, ready to nudge.
    tray.addEventListener("click", (e) => { if (e.detail === 0) placeDraft(map.getCenter()); });
  }

  // The journey so far: a dotted trail from each pin to the next, like a route on an old map.
  const TRAIL = { color: "#4a3528", weight: 2.4, opacity: 0.55, dashArray: "0.5 7", lineCap: "round", interactive: false };
  function growTrail(a, b) {
    const line = L.polyline([a, a], TRAIL).addTo(gl), t0 = performance.now(), dur = 700;
    const step = (now) => {
      if (!line._map) return;
      const t = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - t, 3);
      line.setLatLngs([a, [a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e]]);
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  function clearDraft() {
    if (draft) { map.removeLayer(draft); draft = null; }
    const tray = $("#figureTray"); if (tray) tray.classList.remove("used");
  }

  function drawGame(fit) {
    const res = resOf(cur), o = cur.origin;
    gl.clearLayers();
    const inCountry = res.done || res.guesses.some((g) => g.status === "country");
    if (inCountry && countries) {
      const c = countries.find((x) => x.id === o.iso);
      if (c) L.geoJSON(c.feature, { interactive: false, style: { color: "#55632b", weight: 2.5, dashArray: "6 5", fillColor: "#6d7b3c", fillOpacity: 0.1 } }).addTo(gl);
    }
    const pts = res.guesses.map((g) => [g.lat, g.lng]);
    const growLast = justDropped > 0 && justDropped === pts.length - 1;
    const settled = growLast ? pts.slice(0, -1) : pts;
    if (settled.length > 1) L.polyline(settled, TRAIL).addTo(gl);
    if (growLast) growTrail(pts[pts.length - 2], pts[pts.length - 1]);
    res.guesses.forEach((g, i) => L.marker([g.lat, g.lng], { icon: pinIcon(heat(g) + (i === justDropped ? " new" : ""), i + 1), interactive: false }).addTo(gl));
    if (justDropped >= 0) {
      const g = res.guesses[justDropped];
      L.marker([g.lat, g.lng], { interactive: false, icon: L.divIcon({ className: "", html: `<span class="ripple ${heat(g)}"></span>`, iconSize: [0, 0] }) }).addTo(gl);
    }
    // The compass sits under the latest pin: an old-map compass rose whose point towards the
    // hometown is inked red. Only eight points, so it gives the general way, never the exact line.
    const lastI = res.guesses.length - 1;
    if (!res.done && lastI >= 0 && guided(res, lastI)) {
      const g = res.guesses[lastI], deg = octant(g, o) * 45;
      const spin = justDropped === lastI ? " spin" : "";
      L.marker([g.lat, g.lng], { interactive: false, zIndexOffset: -200, icon: L.divIcon({ className: "", iconSize: [0, 0], html:
        `<span class="compass${spin}" style="--deg:${deg}deg">${ROSE_SVG}</span>` }) }).addTo(gl);
    }
    if (res.done) {
      L.circle([o.lat, o.lng], { radius: winKm(o) * 1000, color: "#6d7b3c", weight: 1.5, fillOpacity: 0.12, interactive: false }).addTo(gl);
      L.marker([o.lat, o.lng], { icon: homeIcon, zIndexOffset: 500 }).addTo(gl).bindPopup(`<b>${esc(cur.name)}</b><br>${esc(o.place)}, ${esc(o.country)}`);
      const a = cur.alt;
      if (a) {
        L.circle([a.lat, a.lng], { radius: winKm(a) * 1000, color: "#a8761c", weight: 1.5, dashArray: "5 5", fillOpacity: 0.1, interactive: false }).addTo(gl);
        L.marker([a.lat, a.lng], { icon: altHomeIcon, zIndexOffset: 450 }).addTo(gl).bindPopup(`<b>${esc(cur.name)}</b><br>Disputed hometown: ${esc(a.place)}, ${esc(a.country)}`);
      }
      const last = res.guesses[res.guesses.length - 1];
      if (!res.won && last) L.polyline([[last.lat, last.lng], [o.lat, o.lng]], { color: "#b4472f", weight: 2, dashArray: "4 6", interactive: false }).addTo(gl);
      if (fit) {
        if (res.alt && a) map.flyTo([a.lat, a.lng], 7, { duration: 1 });
        else if (res.won || !last) map.flyTo([o.lat, o.lng], 7, { duration: 1 });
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
    const a = cur.alt, atAlt = !!a && km > winKm(o) && haversine(ll.lat, ll.lng, a.lat, a.lng) <= winKm(a);
    const status = km <= winKm(o) || atAlt ? "win" : c && c.id === o.iso ? "country" : "miss";
    const tier = status === "miss" ? tierOf(c || nearestCountry(ll.lng, ll.lat), o.iso) : null;
    const firstInCountry = status === "country" && !res.guesses.some((g) => g.status === "country");
    // cc (the country's code on the map) and km are all the server ever gets of a pin; lat/lng stay here.
    res.guesses.push({ lat: +ll.lat.toFixed(4), lng: +ll.lng.toFixed(4), km: Math.round(km), country: c ? c.name : null, cc: c && c.id != null ? String(c.id) : null, status, tier, ...(atAlt ? { alt: true } : {}) });
    if (status === "win") { res.done = true; res.won = true; if (atAlt) res.alt = true; }
    else if (res.guesses.length >= MAX_PINS) { res.done = true; res.won = false; }
    else freshHint = [Math.min(res.guesses.length, 4), ...(firstInCountry ? [4] : [])];
    state.results[cur.id] = res;
    if (res.done) {
      res.date = dateKey();
      res.daily = curIdx === todayIdx;
      if (curIdx === todayIdx) updateStreak(res.won);
    }
    save();
    clearDraft();
    sfx.thunk();
    if (res.done) (res.won ? sfx.win : sfx.lose)();
    else if (firstInCountry) sfx.country();
    else sfx.heat(+heat(res.guesses[res.guesses.length - 1])[1] - 1);
    if (res.won) showWinBanner(res.guesses.length, res.alt ? altPlace(cur) : "");
    justDropped = res.guesses.length - 1;
    drawGame(true);
    justDropped = -1;
    renderPlay();
  }

  // The big "Mapetite fulfilled!" moment, shown once over the map when the hometown is found.
  let bannerTimer = null;
  // A win at the disputed hometown gets its own banner: a "Disputed hometown" ribbon on top,
  // the big line in mustard instead of green, and the rival town named underneath.
  function showWinBanner(pins, altName) {
    const b = $("#winBanner");
    b.classList.toggle("alt", !!altName);
    $("#winBannerSub").textContent = altName
      ? `You found ${altName}, the rival claim · ${pins === 1 ? "first pin" : `${pins} pins`}`
      : pins === 1 ? "On the very first pin" : `Hometown found in ${pins} pins`;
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
      <img src="${esc(d.image.url)}" alt="" title="${esc(creditText(d))}" loading="lazy">${tag}${isFav(d) ? '<span class="heart">♥</span>' : ""}${res.done && tasteOf(d) ? `<span class="ttag ${tasteOf(d)}">${tasteOf(d) === "tasty" ? "Tasty" : "Bleh"}</span>` : ""}
      <span class="no">Dish No. ${i + 1}<em>${dishDate(i)}</em></span><span class="nm">${name}</span><span class="sub">${sub}</span></button>`;
  }

  function slotHTML(d, i) {
    const res = resOf(d);
    return `<button class="card slot" data-action="play" data-idx="${i}"><span class="hole"><span>?</span></span>
      <span class="no">Dish No. ${i + 1}</span><span class="nm">${i === todayIdx ? "Today's dish" : "Not collected yet"}</span>
      <span class="sub">${res.guesses.length ? `${res.guesses.length} of ${MAX_PINS} pins used · carry on` : `${dishDate(i)} · tap to play`}</span></button>`;
  }

  // The cookbook is the whole album, newest first: a finished dish shows its photo and opens
  // its recipe; an unfinished one is an empty slot (no photo) that opens it to play.
  // Tomorrow's dish shows as a sealed card at the front.
  function renderCookbook() {
    document.querySelectorAll("[data-filter]").forEach((b) => b.classList.toggle("on", b.dataset.filter === cookFilter));
    const got = OUT.filter((d) => resOf(d).done).length;
    $("#collectCount").innerHTML = `<b>${got}</b> of ${RELEASED} recipes collected<span class="track"><span class="fill" style="width:${(got / RELEASED) * 100}%"></span></span>`;
    const items = OUT.map((d, i) => [d, i]).reverse().filter(([d]) => {
      const r = resOf(d);
      if (cookFilter === "all") return true;
      if (cookFilter === "todo") return !r.done;
      return r.done && ((cookFilter === "fav" && isFav(d)) || (cookFilter === "found" && r.won));
    });
    const next = cookFilter === "all" && RELEASED < N ? `<div class="card sealed"><span class="hole"><span>✉</span></span><span class="no">Dish No. ${RELEASED + 1}<em>${dishDate(RELEASED)}</em></span><span class="nm">Tomorrow's dish</span><span class="sub">Inks in at midnight</span></div>` : "";
    $("#cookbookCards").innerHTML = items.length
      ? next + items.map(([d, i]) => resOf(d).done ? cardHTML(d, i, "cook") : slotHTML(d, i)).join("")
      : `<p class="empty">${cookFilter === "todo" ? "Every dish so far is cooked. Come back tomorrow." : "Nothing under this filter yet."}</p>`;
  }

  let atlasMap = null, atlasLayer = null;
  function renderAtlas() {
    if (!atlasMap) {
      atlasMap = L.map("atlasMap", { worldCopyJump: true, minZoom: 2, maxZoom: 8, attributionControl: false }).setView([25, 10], 2);
      OwnMap.addTo(atlasMap).setLabels(true);
      atlasLayer = L.layerGroup().addTo(atlasMap);
      atlasMap.getContainer().classList.add("done");
    }
    atlasLayer.clearLayers();
    const found = OUT.filter((d) => resOf(d).won);
    found.forEach((d) => L.marker([d.origin.lat, d.origin.lng], { icon: homeIcon }).addTo(atlasLayer).bindPopup(`<b>${esc(d.name)}</b><br>${esc(d.origin.place)}, ${esc(d.origin.country)}`));
    const conts = [...new Set(OUT.map((d) => d.continent))];
    $("#atlasSummary").innerHTML = `
      <div class="big">${found.length} <small>of ${RELEASED} hometowns found</small></div>
      <div class="bars">${conts.map((c) => {
        const all = OUT.filter((d) => d.continent === c), got = all.filter((d) => resOf(d).won).length;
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
    const counts = [1, 2, 3, 4, 5].map((n) => won.filter((r) => r.guesses.length === n).length).concat(done.length - won.length);
    const maxBar = Math.max(1, ...counts);
    // The row for the dish on the table right now is highlighted once it is finished.
    const now = resOf(cur), hl = now.done ? (now.won ? now.guesses.length - 1 : 5) : -1;
    const row = (label, i) => `<div class="drow${i === hl ? " hl" : ""}"><span class="dn">${label}</span><span class="dtrack"><span class="dfill${counts[i] ? "" : " zero"}" style="width:${counts[i] ? Math.max(9, (counts[i] / maxBar) * 100) : 0}%"><b>${counts[i]}</b></span></span></div>`;
    $("#statsBody").innerHTML = `
      <div class="tiles">
        ${tile(done.length, "Dishes played")}
        ${tile(done.length ? Math.round((won.length / done.length) * 100) + "%" : "–", "Hometowns found")}
        ${tile(state.streak.count, "Daily streak")}
        ${tile(state.streak.best, "Best streak")}
        ${tile(avg, "Average pins")}
        ${tile(best, "Closest first pin")}
      </div>`;
    // The facing page: how many pins each find took.
    $("#statsDist").innerHTML = `<div class="dist"><div class="drows">
        ${[1, 2, 3, 4, 5].map((n, i) => row(n, i)).join("")}
        ${row("Missed", 5)}
      </div></div>`;
  }

  // Changing tabs turns a page: the outgoing page lifts off at the spine and lands on the
  // other side showing the new page's back. Built from copies of the two views, so nothing
  // real moves; the copies are removed when the turn ends.
  const ORDER = ["play", "cookbook", "atlas", "stats", "options"];
  let curView = null, endFlip = null;
  const calm = () => window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function copyView(v) {
    const c = v.cloneNode(true);
    c.removeAttribute("id"); c.querySelectorAll("[id]").forEach((e) => e.removeAttribute("id"));
    const from = v.querySelectorAll("canvas"), to = c.querySelectorAll("canvas");
    from.forEach((src, i) => { try { to[i].width = src.width; to[i].height = src.height; to[i].getContext("2d").drawImage(src, 0, 0); } catch (e) {} });
    c.hidden = false;
    return c;
  }
  // Where the spine is, measured from the view's left edge (null when the view is one page).
  function spineOf(v) {
    const left = v.querySelector(".page.left"), r = v.getBoundingClientRect();
    if (!left) return null;
    const x = left.getBoundingClientRect().right - r.left;
    return x < r.width - 20 ? x : null;
  }
  // Four layers, all copies; the real new page stays invisible until the leaf has landed:
  //   under  the new page on the turning side, revealed as the leaf lifts off it
  //   still  the old page on the other side, covered as the leaf comes down on it
  //   leaf   one sheet: the old page's turning half on the front, the new page's other half on the back
  // Every face is backed with paper and sized to the taller of the two pages, so the sheet is
  // opaque and the same size on both sides. Shading runs on the leaf's own clock.
  function turnPage(old, oldCopy, oldBox, oldSpine, fresh, forward) {
    const book = $(".book"), bookBox = book.getBoundingClientRect(), W = oldBox.width;
    const newBox = fresh.getBoundingClientRect(), H = Math.max(oldBox.height, newBox.height);
    let spine = oldSpine != null ? oldSpine : spineOf(fresh);
    if (spine == null) spine = window.innerWidth <= 900 ? (forward ? 0 : W) : W / 2; // phones: turn the whole page
    const top = oldBox.top - bookBox.top;
    const wrap = document.createElement("div");
    wrap.className = "flip";
    Object.assign(wrap.style, { left: oldBox.left - bookBox.left + "px", top: top + "px", width: W + "px", height: H + "px", perspectiveOrigin: spine + "px 50%" });
    const left = `inset(0 ${W - spine}px 0 0)`, right = `inset(0 0 0 ${spine}px)`;
    const turnSide = forward ? right : left, stillSide = forward ? left : right;
    // Shadow that gathers at the spine: dark at the fold, fading out across the page.
    const fold = (side) => side === right
      ? `linear-gradient(90deg, transparent ${spine}px, rgba(40,24,12,.55) ${spine}px, transparent ${spine + (W - spine) * 0.6}px)`
      : `linear-gradient(90deg, transparent ${spine * 0.4}px, rgba(40,24,12,.55) ${spine}px, transparent ${spine}px)`;
    const face = (node, w, clip, cls, shade) => {
      const f = document.createElement("div");
      f.className = "face " + cls;
      Object.assign(f.style, { width: W + "px", height: H + "px", clipPath: clip, transformOrigin: spine + "px 50%" });
      Object.assign(node.style, { width: w + "px", margin: "0" });
      const s = document.createElement("div"); s.className = "shade";
      if (shade) s.style.background = shade;
      f.append(node, s);
      return f;
    };
    const under = face(copyView(fresh), newBox.width, turnSide, "under", fold(turnSide));
    const still = face(copyView(old), W, stillSide, "still", fold(stillSide));
    const leaf = document.createElement("div");
    leaf.className = "leaf"; leaf.style.transformOrigin = spine + "px 50%";
    const front = face(oldCopy, W, turnSide, "front");
    const back = face(copyView(fresh), newBox.width, stillSide, "back");
    back.style.transform = "rotateY(180deg)";
    leaf.append(front, back);
    wrap.append(under, still, leaf);
    book.appendChild(wrap);
    // Hold the book at the taller height for the turn, and hide the real page until the end.
    fresh.style.visibility = "hidden";
    book.style.minHeight = top + H + 10 + "px";
    // A finger lifts the page briskly, it glides over the top, then settles onto the other side.
    const dur = 820, ease = "cubic-bezier(.42,.08,.26,1)", turn = forward ? -180 : 180;
    const run = (el, frames) => el.animate(frames, { duration: dur, easing: ease, fill: "forwards" });
    const anims = [
      run(leaf, [{ transform: "rotateY(0deg)" }, { transform: `rotateY(${turn}deg)` }]),
      // The leaf darkens as it turns edge-on to the light, and brightens as it opens out again.
      run(front.querySelector(".shade"), [{ opacity: 0 }, { opacity: 0.5, offset: 0.5 }, { opacity: 0.5 }]),
      run(back.querySelector(".shade"), [{ opacity: 0.5 }, { opacity: 0.5, offset: 0.5 }, { opacity: 0 }]),
      // Its shadow leaves the page underneath, then falls across the page it lands on.
      run(under.querySelector(".shade"), [{ opacity: 0.8 }, { opacity: 0, offset: 0.45 }, { opacity: 0 }]),
      run(still.querySelector(".shade"), [{ opacity: 0 }, { opacity: 0, offset: 0.55 }, { opacity: 0.8, offset: 0.9 }, { opacity: 0 }])
    ];
    sfx.page();
    let done = false;
    endFlip = () => {
      if (done) return; done = true;
      anims.forEach((a) => a.cancel()); wrap.remove();
      fresh.style.visibility = ""; book.style.minHeight = "";
      endFlip = null;
    };
    anims[0].onfinish = endFlip;
  }

  function show(view) {
    if (endFlip) endFlip();
    const old = curView && curView !== view ? $("#view-" + curView) : null;
    let oldCopy = null, oldBox = null, oldSpine = null;
    if (old && !calm() && "animate" in old) { oldBox = old.getBoundingClientRect(); oldSpine = spineOf(old); oldCopy = copyView(old); }
    const forward = old ? ORDER.indexOf(view) > ORDER.indexOf(curView) : true;
    document.querySelectorAll(".view").forEach((v) => (v.hidden = v.id !== "view-" + view));
    document.querySelectorAll(".tab").forEach((t) => t.classList.toggle("on", t.dataset.view === view));
    if (view === "play") setTimeout(() => map.invalidateSize(), 0);
    if (view === "cookbook") renderCookbook();
    if (view === "atlas") renderAtlas();
    if (view === "stats") renderStats();
    if (view === "options") syncOptions();
    if (oldCopy) turnPage(old, oldCopy, oldBox, oldSpine, $("#view-" + view), forward);
    curView = view;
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
      <li>${HOST && HOST.reddit ? "Drag your figure onto the map" : "Tap the map to place a pin"} where you think the dish was born, then press <strong>Drop pin</strong>. You get ${MAX_PINS} pins.</li>
      <li>Every pin tells you roughly how far away the hometown is, and changes colour from cold to hot:
        <span class="key h1"></span>pale is far, <span class="key h3"></span>pink is closer, <span class="key h5"></span>deep red is very close. Each miss also inks in another part of the recipe.</li>
      <li>Pin the right country and its border is outlined, and a hint about the town itself inks in.</li>
      <li>After every pin, a compass also shines a beam the rough way to the hometown: north, south-west and so on.</li>
      <li><span class="key win"></span>Pin the hometown itself to win. The full recipe and its origin story are saved to your cookbook.</li>
    </ol>
    ${HOST && HOST.reddit
      ? `<p class="datanote">Your progress is saved to your Reddit account. Tasty or Bleh votes and how each dish went are added to everyone's totals, never shown by name.</p>`
      : `<p class="datanote">Your Tasty or Bleh votes and how each dish went are counted under a random id, never your name or location, so everyone can see how a dish is doing. <a href="privacy.html">Privacy</a></p>`}
    <div class="actions"><button class="btn primary" data-action="close">Start cooking</button></div>`;

  // Shown once to players who were here before votes and results started reaching the server,
  // as privacy.html's Changes section promises.
  const DATA_NOTE = `<h2>A note from the kitchen</h2>
    <p>Mapetite now counts Tasty and Bleh votes, and how each dish was played: how many pins it took, which country each pin landed in and how far it was from the hometown. It's all kept under a random id that isn't linked to you, and it's what lets you see things like "82% tasty". No names, emails, map coordinates or IP addresses are stored.</p>
    <p>We also count visits with Cloudflare Web Analytics, which uses no cookies.</p>
    <p>The <a href="privacy.html">privacy page</a> has the details, including how to have your data deleted.</p>
    <div class="actions"><button class="btn primary" data-action="close">Got it</button></div>`;


  function shareText() {
    const res = resOf(cur);
    const lines = res.guesses.map((g, i) => g.status === "win" ? (g.alt ? "📍✅ Mapetite fulfilled! (disputed hometown)" : "📍✅ Mapetite fulfilled!") : g.status === "country" ? `📍${{ h1: "⬜", h2: "🟨", h3: "🟧", h4: "🟥", h5: "🟥" }[heat(g)]} right country · ${aboutKm(g.km)}${guided(res, i) ? " " + dirOf(g, cur.origin) : ""}` : `📍${{ h1: "⬜", h2: "🟨", h3: "🟧", h4: "🟥", h5: "🟥" }[heat(g)]} ${TIER_TEXT[g.tier].toLowerCase()} · ${aboutKm(g.km)}${guided(res, i) ? " " + dirOf(g, cur.origin) : ""}`);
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
    else if (a === "close") closeSheet();
    else if (a === "goto") show(el.dataset.view);
    else if (a === "share") { if (HOST && HOST.onShare) HOST.onShare(shareText(), cur.id, toast, e); else copy(shareText()); }
    else if (a === "filter") { cookFilter = el.dataset.filter; renderCookbook(); }
    else if (a === "play") { if (!$("#overlay").hidden) closeSheet(); loadDish(+el.dataset.idx); show("play"); }
    else if (a === "read") { const d = DISHES[+el.dataset.idx]; openSheet(`<div class="reader" data-idx="${el.dataset.idx}">${recipeHTML(d, resOf(d), { read: true })}</div>`); if (resOf(d).done && !sendResult(d)) needCrowd(d); }
    else if (a === "taste") {
      const id = el.dataset.id, v = el.dataset.v;
      state.taste = { ...(state.taste || {}) };
      if (state.taste[id] === v) delete state.taste[id]; else state.taste[id] = v;
      save();
      if (state.taste[id]) sfx.place();
      sendVote(id);
      const reader = $("#sheetBody .reader");
      if (reader) { const d = DISHES[+reader.dataset.idx]; reader.querySelector(".taste").outerHTML = tasteHTML(d); renderCookbook(); }
      if (cur.id === id && resOf(cur).done) setAfter();
    }
    else if (a === "copy-pid") {
      const id = playerId(false);
      if (!id) return;
      const fallback = () => openSheet(`<h2>Your player id</h2><pre>${esc(id)}</pre>`);
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(id).then(() => toast("Player id copied"), fallback);
      else fallback();
    }
    else if (a === "fav") {
      const id = el.dataset.id;
      state.favs = state.favs.includes(id) ? state.favs.filter((x) => x !== id) : [...state.favs, id];
      save();
      const reader = $("#sheetBody .reader");
      if (reader) { const d = DISHES[+reader.dataset.idx]; reader.innerHTML = recipeHTML(d, resOf(d), { read: true }); renderCookbook(); }
      // Only the buttons change, so a recipe the player has unfolded stays open.
      if (cur.id === id && resOf(cur).done) { const a = $("#recipe .actions"); if (a) a.innerHTML = doneActions(cur); }
    }
    // Reset asks on the page itself (the browser's own confirm box is blocked in some browsers),
    // then puts everything back as a first visit, with the options back to on.
    else if (a === "reset") openSheet(`<h2>Reset progress?</h2>
      <p>This clears every recipe, pin and streak saved in this browser, and your player id. It can't be undone.</p>
      ${playerId(false) && !(HOST && HOST.reddit) ? `<p>Votes and results already sent stay on our server under the old id until they're folded into totals after 12 months. To have them deleted now, copy your player id from Options and email it to <a href="mailto:support@mapetite.fun">support@mapetite.fun</a> first.</p>` : ""}
      <p class="sheetbtns"><button class="btn primary" data-action="reset-yes">Yes, reset</button><button class="btn" data-action="close">Keep my progress</button></p>`);
    else if (a === "reset-yes") {
      state = blank(); state.prefs.seenHow = true; state.prefs.seenData = true;
      try { localStorage.removeItem(KEY); localStorage.removeItem(PID_KEY); } catch (e) {}
      pidMem = null;
      save(); syncOptions(); setTiles(); clearDraft(); closeSheet();
      loadDish(todayIdx); show("play"); toast("Progress cleared");
    }
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeSheet(); });

  const st = $("#soundToggle"), lt = $("#labelsToggle");
  function syncOptions() {
    st.checked = state.prefs.sound !== false; lt.checked = state.prefs.labels !== false;
    const id = playerId(false);
    $("#pidText").textContent = id || "None yet. One is made the first time you vote or finish a dish.";
    $("#pidText").classList.toggle("pid", !!id);
    $("#pidCopy").hidden = !id;
  }
  syncOptions();
  st.addEventListener("change", () => { state.prefs.sound = st.checked; save(); if (st.checked) sfx.place(); });
  lt.addEventListener("change", () => { state.prefs.labels = lt.checked; save(); setTiles(); });

  /* ---------- Start ---------- */
  // A Reddit post opens on its own dish (an old daily post keeps its dish); otherwise today's.
  const startIdx = HOST && Number.isInteger(HOST.postDish) && HOST.postDish >= 0 && HOST.postDish <= todayIdx ? HOST.postDish : todayIdx;
  loadDish(startIdx);
  show("play");
  if (!state.prefs.seenHow) { openSheet(HOW); state.prefs.seenHow = true; state.prefs.seenData = true; save(); }
  else if (!state.prefs.seenData && !(HOST && HOST.reddit)) { openSheet(DATA_NOTE); state.prefs.seenData = true; save(); }
  // Results finished while offline (or while the server was down) go out on the next visit.
  OUT.forEach((d) => { if (d !== cur) sendResult(d); });
})();
