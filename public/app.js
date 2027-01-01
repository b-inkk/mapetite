(function () {
  "use strict";

  const DISHES = window.DISHES;
  const N = DISHES.length;
  const MAX_PINS = 5;
  // ?profile=name keeps a separate save, handy for testing without touching your own progress.
  const PROFILE = new URLSearchParams(location.search).get("profile") || "";
  const KEY = "miseenmap.v2" + PROFILE;
  // The random player id sent with Tasty/Bleh votes and finished results (see privacy.html).
  // Made when the first pin drops, linked to nothing else, and deleted by Reset progress.
  // It is also the key that Restore from a player id (Options) uses to fetch that player's rows.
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
  const plural = (n, one, many) => (n === 1 ? one : many || one + "s");
  const ORD = ["1st", "2nd", "3rd", "4th"];

  /* ---------- Dates ---------- */
  const midnight = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const dayNum = (d = new Date()) => Math.round((midnight(d) - EPOCH) / 864e5);
  const dateKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  // How many dishes are out so far. Once the written dishes run out, the newest one stays as
  // today's dish until more are added to data.js.
  const RELEASED = Math.max(1, Math.min(N, dayNum() + 1));
  if (dayNum() + 1 > N) console.warn(`Mapetite has run out of new dishes: day ${dayNum() + 1}, but only ${N} written.`);
  const todayIdx = RELEASED - 1;
  const OUT = DISHES.slice(0, RELEASED); // dishes released so far
  const dateOf = (i) => { const d = new Date(EPOCH); d.setDate(d.getDate() + i); return d; };
  const dishDate = (i) => dateOf(i).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
  const todayLabel = new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long" });

  /* ---------- Saved state ---------- */
  const blank = () => ({ results: {}, favs: [], taste: {}, cooked: {}, prefs: { labels: true, sound: true, seenHow: false, seenData: false, seenDays: false }, streak: { count: 0, best: 0, last: null } });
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
  // "I cooked this": dishes you made at home, with the day you ticked it (kept only in this
  // browser, never sent). Saves from before this existed simply have none.
  // On screen "cooked" always means this tick, "found" means the hometown was found (a win), and
  // a dish finished either way is "played", its recipe "collected". Counts keep to those words.
  const cookedOn = (d) => (state.cooked || {})[d.id] || "";
  const shortDay = (key) => new Date(key + "T12:00").toLocaleDateString("en-GB", { day: "numeric", month: "short" });
  const cookStampHTML = (d) => cookedOn(d) ? `<span class="cookstamp" aria-label="Cooked on ${shortDay(cookedOn(d))}">cooked<small>${shortDay(cookedOn(d))}</small></span>` : "";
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
    return `<p class="crowd">Everyone so far: <b>${pct(r.solved, r.plays)}%</b> found the hometown, <b>${pct(r.wonIn[0], r.plays)}%</b> on the first pin <small>· ${fmt(r.plays)} players</small></p>`;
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
  // The first pin of each day tells the server this player id played today, which is how new and
  // active players are counted. If it doesn't get through, the next pin tries again. Test saves
  // (?profile=) and browsers the owner has marked as theirs on /players are left out.
  function sendPlay() {
    const day = dateKey();
    let mine = false;
    try { mine = !!localStorage.getItem("miseenmap.mine"); } catch (e) {}
    if (PROFILE || mine || state.played === day) return;
    api("/api/play", { pid: playerId(true), day }).then((s) => { if (s) { state.played = day; save(); } });
  }
  // A finished dish is sent once. Dishes finished before this existed have no country codes
  // on their pins and are never sent. Returns true while a send is under way.
  function sendResult(d) {
    const res = resOf(d);
    if (posting.has(d.id)) return true;
    if (!res.done || res.synced || !res.guesses.length || !res.guesses.every((g) => "cc" in g)) return false;
    posting.add(d.id);
    const pid = playerId(true);
    api("/api/result", { pid, dish: d.id, daily: !!res.daily, solved: !!res.won, guesses: res.guesses.map((g) => ({ cc: g.cc, km: g.km })) })
      .then((s) => {
        posting.delete(d.id);
        if (!s) return;
        // (If a restore swapped the player id meanwhile, it still has to go out under the new one.)
        if (state.results[d.id] === res && pid === pidMem) { res.synced = true; save(); }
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

  const bullets = (arr) => `<ul>${arr.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
  // The four hints, in the order they open. The recipe page shows them under the photo; on
  // phones the same four sit in tabs under the map instead (hintboxHTML).
  function hintsOf(d, res) {
    const misses = res.guesses.filter((g) => g.status !== "win").length;
    const unlocked = res.done ? 4 : Math.min(misses, 4);
    const inCountry = res.guesses.some((g) => g.status === "country");
    return [
      { n: 1, head: "Ingredients", tab: "Ingredients", body: bullets([...d.common, ...d.distinctive]) },
      { n: 2, head: "How it's eaten", tab: "Eaten", body: `<p>${esc(d.eaten)}</p>` },
      { n: 3, head: "Cook's note", tab: "Cook's note", body: `<p>${esc(d.note)}</p>` },
      { n: 4, head: "The hometown", tab: "Hometown", body: `<p>${esc(d.cityHint)}</p>`, when: "after miss 4, or the right country", open: unlocked >= 4 || inCountry },
    ].map((h) => ({ when: `after miss ${h.n}`, open: unlocked >= h.n, ...h }));
  }

  function recipeHTML(d, res, opts = {}) {
    const idx = DISHES.indexOf(d);
    const fresh = opts.fresh || [];
    const title = res.done ? d.name : mask(d.name);
    const kickRight = opts.read ? "" : idx === todayIdx ? `Today's dish · ${todayLabel}` : `Dish No. ${idx + 1} · ${dishDate(idx)}`;
    const hint = ({ n, head, body, open, when }) => {
      if (open) return `<section class="hint${fresh.includes(n) ? " fresh" : ""}"><h3>${head}</h3>${body}</section>`;
      return `<section class="hint locked"><h3>${head}</h3><p class="when">${when}</p><div class="lines"></div></section>`;
    };
    const list = bullets;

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
      h += hintsOf(d, res).map(hint).join("");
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
      <section class="hint methodsec"><h3>Method</h3>${cookStampHTML(d)}<ol class="method">${d.recipe.steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>
      ${opts.read ? `<button class="cookedbtn${cookedOn(d) ? " on" : ""}" data-action="cooked" data-id="${d.id}" aria-pressed="${!!cookedOn(d)}"><span class="box" aria-hidden="true"></span>I cooked this</button>` : ""}</section></details>`;
    h += `<div class="actions">${opts.read ? favBtn(d) : doneActions(d)}</div>`;
    if (!opts.read) return h + photoCredit(d);
    // How this dish was played: every pin in order (in play the same list is under the map).
    const n = res.guesses.length;
    const closest = Math.min(...res.guesses.map((g) => g.km));
    const how = res.won ? `Found on pin ${n} of ${MAX_PINS}` : `Not found in ${MAX_PINS} pins · closest pin ${aboutKm(closest)}`;
    const played = res.date ? ` · played ${new Date(res.date + "T12:00").toLocaleDateString("en-GB", { day: "numeric", month: "short" })}` : "";
    h += `<section class="hint pinhistory"><h3>Your pins</h3><p class="meta">${how}${played}</p><ol class="log">${logHTML(d, res)}</ol>
      <button class="linkbtn" data-action="play" data-idx="${idx}">${res.restored ? "See the hometown on the map" : "See them on the map"}</button></section>`;
    return h + photoCredit(d);
  }

  const favBtn = (d, short) => `<button class="btn fav${isFav(d) ? " on" : ""}" data-action="fav" data-id="${d.id}">${isFav(d) ? "♥ Favourite" : short ? "♡ Favourite" : "♡ Add to favourites"}</button>`;
  // The buttons under today's finished dish.
  const doneActions = (d) => `${favBtn(d, true)}<button class="btn" data-action="share">Share result</button><button class="btn" data-action="goto" data-view="cookbook">Play another</button>`;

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
  // A pin restored from a player id has its distance and country but no place on the map
  // (the server never had one), so it is not drawn and gets no direction.
  const hasSpot = (g) => Number.isFinite(g.lat) && Number.isFinite(g.lng);
  // Pins that get a direction (the winning pin needs none).
  const guided = (res, i) => res.guesses[i].status !== "win" && i + 1 >= COMPASS_FROM && hasSpot(res.guesses[i]);

  function feedbackHTML(d, res) {
    const o = d.origin, g = res.guesses[res.guesses.length - 1];
    if (!g) return `Tap the map to place a pin, drag it to adjust, then press <strong>Drop pin</strong>. You have ${MAX_PINS} pins.`;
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

  // Phones: the hints as four tabs under the map, so a new one opens where the player is looking.
  // The newest open hint shows unless the player has picked another tab since the last pin.
  const phone = () => window.matchMedia && matchMedia("(max-width: 900px)").matches;
  let hintTab = 0;
  // Once the dish is found the hints stay under the map, all four open, starting on Ingredients.
  function hintboxHTML(d, res, fresh = []) {
    const hs = hintsOf(d, res);
    const newest = res.done ? 1 : hs.filter((h) => h.open).map((h) => h.n).pop() || 1;
    const sel = hs[(hintTab || newest) - 1];
    const tabs = hs.map((h) => `<button class="htab${h === sel ? " on" : ""}${h.open ? "" : " locked"}" data-action="hinttab" data-n="${h.n}" aria-pressed="${h === sel}">${h.tab}</button>`).join("");
    const body = sel.open ? sel.body : `<p class="when">Opens ${sel.when}.</p>`;
    return `<div class="htabs" role="group" aria-label="Recipe hints">${tabs}</div><section class="hint hpanel${fresh.includes(sel.n) ? " fresh" : ""}">${body}</section>`;
  }

  // The country a pin landed in, by name. Restored pins carry only its code, so the name is
  // looked up on the map's borders ("" until those have loaded).
  const landOf = (g) => g.country || (g.cc == null ? "open water" : ((countries || []).find((c) => String(c.id) === g.cc) || {}).name || "");
  function logHTML(d, res) {
    // (The note comes first, so it shows even when the list under the map has to scroll.)
    const note = res.restored ? `<li class="lognote"><span>Restored from your player id. The pins' places on the map were never sent, so only the hometown is shown.</span></li>` : "";
    return note + res.guesses.map((g, i) => {
      const txt = g.status === "win" ? (g.alt ? "found the disputed hometown" : "found the hometown")
        : [esc(landOf(g)), g.status === "country" ? "right country" : "", aboutKm(g.km)].filter(Boolean).join(" · ");
      const way = guided(res, i) ? ` · ${dirOf(g, d.origin)}` : "";
      return `<li><span class="dot ${heat(g)}"></span><span>Pin ${i + 1}: ${txt}${way}</span></li>`;
    }).join("");
  }

  function renderPlay() {
    const res = resOf(cur);
    $("#recipe").innerHTML = recipeHTML(cur, res, { fresh: freshHint });
    if (freshHint.length) hintTab = 0;
    $("#hintbox").innerHTML = hintboxHTML(cur, res, freshHint);
    $("#hintbox").classList.toggle("done", res.done);
    freshHint = [];
    $("#pins").innerHTML = Array.from({ length: MAX_PINS }, (_, i) => `<span class="${res.guesses[i] ? heat(res.guesses[i]) : ""}"></span>`).join("");
    $("#feedback").innerHTML = `<span class="fb">${feedbackHTML(cur, res)}</span>`;
    if (res.done && !sendResult(cur)) needCrowd(cur);
    $("#log").innerHTML = logHTML(cur, res);
    mapActions(res);
    zoomBadge();
    $("#dropBtn").hidden = res.done;
    $("#dropBtn").disabled = !draft;
    $("#mapTitle").textContent = res.done ? "The hometown" :res.guesses.some((g) => g.status === "country") ? "Now find the hometown" : "Where was this dish born?";
    map.getContainer().classList.toggle("done", res.done);
  }

  // The finished game's buttons are repeated under the map, so on a phone they sit right under
  // the result (style.css shows them only on narrow screens).
  function mapActions(res) {
    let box = $("#mapActions");
    if (!box) { box = document.createElement("div"); box.id = "mapActions"; box.className = "actions mapactions"; $("#feedback").after(box); }
    box.hidden = !res.done;
    box.innerHTML = res.done ? doneActions(cur) : "";
  }

  // Tapping the dish photo opens it large; a small magnifier on the photo says it can be tapped.
  function zoomBadge() {
    const ph = $("#recipe .photo");
    if (ph && !ph.querySelector(".zoom")) ph.insertAdjacentHTML("beforeend", '<span class="zoom" aria-hidden="true"></span>');
  }
  document.addEventListener("click", (e) => {
    const ph = e.target.closest("#recipe .photo");
    if (!ph) return;
    const img = ph.querySelector("img");
    openSheet(`<div class="bigphoto"><img src="${esc(img.getAttribute("src"))}" alt="${esc(img.alt)}"></div>${photoCredit(cur)}`);
  });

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

  map.on("click", (e) => {
    if (resOf(cur).done) return;
    if (draft) draft.setLatLng(e.latlng);
    else {
      draft = L.marker(e.latlng, { icon: pinIcon("draft", "?"), draggable: true, zIndexOffset: 1000 }).addTo(map);
    }
    $("#dropBtn").disabled = false;
    sfx.place();
  });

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

  function clearDraft() { if (draft) { map.removeLayer(draft); draft = null; } }

  function drawGame(fit) {
    const res = resOf(cur), o = cur.origin;
    gl.clearLayers();
    const inCountry = res.done || res.guesses.some((g) => g.status === "country");
    if (inCountry && countries) {
      const c = countries.find((x) => x.id === o.iso);
      if (c) L.geoJSON(c.feature, { interactive: false, style: { color: "#55632b", weight: 2.5, dashArray: "6 5", fillColor: "#6d7b3c", fillOpacity: 0.1 } }).addTo(gl);
    }
    // Restored pins have no place on the map: for those dishes only the hometown is drawn.
    const pts = res.guesses.filter(hasSpot).map((g) => [g.lat, g.lng]);
    const growLast = justDropped > 0 && justDropped === pts.length - 1;
    const settled = growLast ? pts.slice(0, -1) : pts;
    if (settled.length > 1) L.polyline(settled, TRAIL).addTo(gl);
    if (growLast) growTrail(pts[pts.length - 2], pts[pts.length - 1]);
    res.guesses.forEach((g, i) => hasSpot(g) && L.marker([g.lat, g.lng], { icon: pinIcon(heat(g) + (i === justDropped ? " new" : ""), i + 1), interactive: false }).addTo(gl));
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
      const last = res.guesses.filter(hasSpot).pop();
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
    sendPlay();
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
    // On a phone, bring the distance and the new hint into view if they're below the screen.
    if (!res.done && phone()) $("#hintbox").scrollIntoView({ block: "nearest", behavior: calm() ? "auto" : "smooth" });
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
    curIdx = idx; cur = DISHES[idx]; freshHint = []; hintTab = 0;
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
    if (resOf(cur).restored) $("#log").innerHTML = logHTML(cur, resOf(cur)); // its countries can be named now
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
      <span class="pic"><img src="${esc(d.image.url)}" alt="" title="${esc(creditText(d))}" loading="lazy">${cookedOn(d) ? '<span class="cookmark">cooked</span>' : ""}</span>${tag}${isFav(d) ? '<span class="heart">♥</span>' : ""}${res.done && tasteOf(d) ? `<span class="ttag ${tasteOf(d)}">${tasteOf(d) === "tasty" ? "Tasty" : "Bleh"}</span>` : ""}
      <span class="no">Dish No. ${i + 1}<em>${dishDate(i)}</em></span><span class="nm">${name}</span><span class="sub">${sub}</span></button>`;
  }

  function slotHTML(d, i) {
    const res = resOf(d);
    return `<button class="card slot" data-action="play" data-idx="${i}"><span class="hole"><span>?</span></span>
      <span class="no">Dish No. ${i + 1}</span><span class="nm">${i === todayIdx ? "Today's dish" : "Not collected yet"}</span>
      <span class="sub">${res.guesses.length ? `${res.guesses.length} of ${MAX_PINS} pins used · carry on` : `${dishDate(i)} · tap to play`}</span></button>`;
  }

  // The cookbook is bound in monthly volumes (Vol. I is the launch month), newest first. In each,
  // a finished dish shows its photo and opens its recipe; an unfinished one is an empty slot
  // (no photo) that opens it to play. Tomorrow's dish shows as a sealed card at the front.
  // A volume's heading counts its dishes; once the month is over and every one is finished,
  // it is bound: a dark cloth cover with gilt lettering and a "Complete" stamp.
  const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const roman = (n) => [[50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]].reduce((s, [v, r]) => { while (n >= v) { s += r; n -= v; } return s; }, "");
  const volOf = (i) => { const d = dateOf(i); return (d.getFullYear() - EPOCH.getFullYear()) * 12 + d.getMonth() - EPOCH.getMonth(); };
  function volHead(v, all, sealedOnly) {
    const first = new Date(EPOCH.getFullYear(), EPOCH.getMonth() + v, 1);
    const lastIdx = dayNum(new Date(first.getFullYear(), first.getMonth() + 1, 0)); // the month's last dish
    const got = all.filter(([d]) => resOf(d).done).length;
    const bound = !sealedOnly && lastIdx <= todayIdx && got === all.length;
    const prog = sealedOnly ? "Starts tomorrow"
      : bound ? `${all.length > 1 ? `All ${all.length}` : "1 of 1"} collected`
      : `${got} of ${all.length} collected<span class="track"><span class="fill" style="width:${(got / all.length) * 100}%"></span></span>`;
    return [bound, `<header class="volhead"><h3><span class="volno">Vol. ${roman(v + 1)}</span> · ${MONTHS[first.getMonth()]} ${first.getFullYear()}</h3>
      <span class="volprog">${prog}</span>${bound ? `<span class="volseal" aria-hidden="true">Complete</span>` : ""}</header>`];
  }
  function renderCookbook() {
    document.querySelectorAll("[data-filter]").forEach((b) => b.classList.toggle("on", b.dataset.filter === cookFilter));
    const got = OUT.filter((d) => resOf(d).done).length;
    $("#collectCount").innerHTML = `<b>${got}</b> of ${RELEASED} ${plural(RELEASED, "recipe")} collected<span class="track"><span class="fill" style="width:${(got / RELEASED) * 100}%"></span></span>`;
    const keep = ([d]) => {
      const r = resOf(d);
      if (cookFilter === "all") return true;
      if (cookFilter === "todo") return !r.done;
      return r.done && ((cookFilter === "fav" && isFav(d)) || (cookFilter === "found" && r.won));
    };
    const sealedVol = cookFilter === "all" && RELEASED < N ? volOf(RELEASED) : -1;
    const next = `<div class="card sealed"><span class="hole"><span>✉</span></span><span class="no">Dish No. ${RELEASED + 1}<em>${dishDate(RELEASED)}</em></span><span class="nm">Tomorrow's dish</span><span class="sub">Inks in at midnight</span></div>`;
    let html = "", any = false;
    for (let v = Math.max(volOf(todayIdx), sealedVol); v >= 0; v--) {
      const all = OUT.map((d, i) => [d, i]).filter(([, i]) => volOf(i) === v);
      const items = all.filter(keep).reverse();
      const sealed = v === sealedVol ? next : "";
      if (!items.length && !sealed) continue;
      any = any || items.length > 0;
      const [bound, head] = volHead(v, all, !all.length);
      html += `<section class="volume${bound ? " bound" : ""}">${head}<div class="cards">${sealed}${items.map(([d, i]) => resOf(d).done ? cardHTML(d, i, "cook") : slotHTML(d, i)).join("")}</div></section>`;
    }
    $("#cookbookCards").innerHTML = any ? html
      : `<p class="empty">${cookFilter === "todo" ? "You've played every dish so far. Come back tomorrow." : "Nothing under this filter yet."}</p>`;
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
      <div class="big">${found.length} <small>of ${RELEASED} ${plural(RELEASED, "hometown")} found</small></div>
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
    const cookedN = DISHES.filter(cookedOn).length; // ticked "I cooked this", nothing to do with playing
    const tile = (v, k) => `<div class="tile"><div class="v">${v}</div><div class="k">${k}</div></div>`;
    const counts = [1, 2, 3, 4, 5].map((n) => won.filter((r) => r.guesses.length === n).length).concat(done.length - won.length);
    const maxBar = Math.max(1, ...counts);
    // The row for the dish on the table right now is highlighted once it is finished.
    const now = resOf(cur), hl = now.done ? (now.won ? now.guesses.length - 1 : 5) : -1;
    const row = (label, i) => `<div class="drow${i === hl ? " hl" : ""}"><span class="dn">${label}</span><span class="dtrack"><span class="dfill${counts[i] ? "" : " zero"}" style="width:${counts[i] ? Math.max(9, (counts[i] / maxBar) * 100) : 0}%"><b>${counts[i]}</b></span></span></div>`;
    $("#statsBody").innerHTML = `
      <div class="tiles">
        ${tile(done.length, plural(done.length, "Dish played", "Dishes played"))}
        ${tile(done.length ? Math.round((won.length / done.length) * 100) + "%" : "–", "Hometowns found")}
        ${tile(state.streak.count, "Daily streak")}
        ${tile(state.streak.best, "Best streak")}
        ${tile(avg, "Average pins")}
        ${tile(best, "Closest first pin")}
        ${tile(cookedN, plural(cookedN, "Recipe cooked at home", "Recipes cooked at home")).replace(`class="tile"`, `class="tile cooked"`)}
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

  /* ---------- Addresses, Back and Forward ---------- */
  // Every screen has its own address, so the browser's Back (the back swipe on a phone) steps
  // through the game instead of leaving it, and a dish can be linked to: #cookbook, #atlas,
  // #stats, #options, #dish-12 for an older dish, and no hash at all for today's dish.
  // Whatever follows the ? (like ?profile=) is kept.
  const hashOf = (view, idx) => view !== "play" ? "#" + view : idx === todayIdx ? "" : "#dish-" + (idx + 1);
  const urlOf = (view, idx) => location.pathname + location.search + hashOf(view, idx);
  const here = () => location.pathname + location.search + location.hash;
  // Where the browser won't let a page touch its history (some embedded frames), the game still
  // works: only Back doesn't.
  const hist = (how, st, url) => { try { history[how](st, "", url); } catch (e) {} };
  // What the address asks for. A dish that isn't out yet, or a hash we don't know, gives null.
  function readHash() {
    const h = location.hash.slice(1);
    if (!h) return { view: "play", idx: todayIdx };
    if (h !== "play" && ORDER.includes(h)) return { view: h, idx: cur ? curIdx : todayIdx };
    const m = /^dish-(\d+)$/.exec(h), n = m ? +m[1] : 0;
    return n >= 1 && n <= RELEASED ? { view: "play", idx: n - 1 } : null;
  }
  // Shows what the address says without adding to the history: on load and on Back or Forward.
  // An address we can't show falls back to today's dish, and the address bar is tidied to match.
  function route() {
    const r = readHash() || { view: "play", idx: todayIdx };
    const moved = !cur || r.idx !== curIdx || r.view !== curView;
    if (!cur || r.idx !== curIdx) loadDish(r.idx);
    if (moved) show(r.view);
    if (location.hash !== hashOf(r.view, r.idx)) hist("replaceState", null, urlOf(r.view, r.idx));
  }
  // Goes somewhere from inside the game and adds it to the history, so Back comes back from it.
  // Going to where we already are adds nothing.
  function go(view, idx = curIdx) {
    const url = urlOf(view, idx);
    hideSheet();
    if (backing) pending = url; // a closed sheet is still stepping back: add the entry once it lands
    else if (url === here()) closeSheet(); // nowhere new: at most a sheet's entry to step back over
    else if (onSheet()) hist("replaceState", null, url); // the new screen takes the sheet's entry
    else hist("pushState", null, url);
    // The page turns only after the entry is added: the browser notes how far down the old screen
    // was at that moment, and Back returns there (halfway down the Cookbook, say), not to the top.
    if (idx !== curIdx) loadDish(idx);
    show(view);
  }
  function onPop() {
    // Forward onto the entry of a sheet that has been closed: nothing to show there, step back off it.
    if (onSheet()) { if ($("#overlay").hidden && !backing) { backing = true; history.back(); } return; }
    const closing = backing; backing = false;
    if (pending) { if (pending !== here()) hist("pushState", null, pending); pending = null; return; }
    if (!closing) hideSheet(); // Back with a sheet open closes the sheet
    route();
    if (closing && !$("#overlay").hidden) hist("pushState", { sheet: true }); // a sheet opened meanwhile
  }
  window.addEventListener("popstate", onPop);
  window.addEventListener("hashchange", onPop); // a hash typed or pasted into the address bar

  /* ---------- Overlay, share, toast ---------- */
  // An open sheet has a history entry of its own (same address), so Back closes the sheet rather
  // than turning the page or leaving. Closing it any other way steps back over that entry, so
  // no dead Back press is left behind. That step takes a moment: backing is true until it lands.
  let backing = false, pending = null;
  const onSheet = () => !!(history.state && history.state.sheet);
  function hideSheet() { $("#overlay").hidden = true; $("#sheetBody").innerHTML = ""; }
  function openSheet(html) {
    $("#sheetBody").innerHTML = html; $("#overlay").hidden = false;
    if (!onSheet() && !backing) hist("pushState", { sheet: true });
  }
  function closeSheet() {
    hideSheet();
    if (onSheet() && !backing) { backing = true; history.back(); }
  }
  let toastTimer = null;
  function toast(msg) {
    const t = $("#toast"); t.textContent = msg; t.hidden = false;
    clearTimeout(toastTimer); toastTimer = setTimeout(() => (t.hidden = true), 2200);
  }

  const howHTML = () => `<h2>How to play</h2>
    <ol class="how">
      <li>Tap the map where you think the dish was born, then press <strong>Drop pin</strong>. You get ${MAX_PINS} pins.</li>
      <li><strong>${phone() ? "Under the map" : "Right page, under the map"}:</strong> how far away you are, and which way to go. <span class="key h1"></span>Pale pins are far, <span class="key h5"></span>red pins are close.</li>
      <li><strong>${phone() ? "Below that" : "Left page"}:</strong> a new recipe hint after every miss.</li>
      <li>Find the hometown to win the recipe.</li>
    </ol>
    <div class="actions"><button class="btn primary" data-action="close">Start playing</button></div>`;

  // Shown once to players who were here before votes and results started reaching the server,
  // as privacy.html's Changes section promises.
  const DATA_NOTE = `<h2>A note from the kitchen</h2>
    <p>Mapetite now counts Tasty and Bleh votes, and how each dish was played: how many pins it took, which country each pin landed in and how far it was from the hometown. It's all kept under a random id that isn't linked to you, and it's what lets you see things like "82% tasty". No names, emails, map coordinates or IP addresses are stored.</p>
    <p>It also notes which days that id played, to count how many people play.</p>
    <p>That id is shown in Options. Pasted into another browser, it brings your finished dishes and votes along, so keep it to yourself.</p>
    <p>We also count visits with Cloudflare Web Analytics, which uses no cookies.</p>
    <p>The <a href="privacy.html">privacy page</a> has the details, including how to have your data deleted.</p>
    <div class="actions"><button class="btn primary" data-action="close">Got it</button></div>`;
  // The same promise, for players who have already seen the note above.
  const DAYS_NOTE = `<h2>A note from the kitchen</h2>
    <p>Mapetite now counts how many people play each day. When you drop your first pin of the day, the game sends the date and your random player id. Nothing else goes with it, and the id isn't linked to you.</p>
    <p>The <a href="privacy.html">privacy page</a> has the details, including how to have your data deleted.</p>
    <div class="actions"><button class="btn primary" data-action="close">Got it</button></div>`;

  function shareText() {
    const res = resOf(cur);
    const lines = res.guesses.map((g, i) => g.status === "win" ? (g.alt ? "📍✅ Mapetite fulfilled! (disputed hometown)" : "📍✅ Mapetite fulfilled!") : g.status === "country" ? `📍${{ h1: "⬜", h2: "🟨", h3: "🟧", h4: "🟥", h5: "🟥" }[heat(g)]} right country · ${aboutKm(g.km)}${guided(res, i) ? " " + dirOf(g, cur.origin) : ""}` : `📍${{ h1: "⬜", h2: "🟨", h3: "🟧", h4: "🟥", h5: "🟥" }[heat(g)]} ${TIER_TEXT[g.tier] ? TIER_TEXT[g.tier].toLowerCase() + " · " : ""}${aboutKm(g.km)}${guided(res, i) ? " " + dirOf(g, cur.origin) : ""}`);
    return `Mapetite · Dish No. ${curIdx + 1} · ${res.won ? res.guesses.length : "X"}/${MAX_PINS}\n${lines.join("\n")}`;
  }
  function copy(text) {
    const done = () => toast("Result copied");
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, () => openSheet(`<h2>Your result</h2><pre>${esc(text)}</pre>`));
    else openSheet(`<h2>Your result</h2><pre>${esc(text)}</pre>`);
  }

  /* ---------- Share card ---------- */
  // "Share result" opens a picture of the result: a torn cookbook page with the score and one
  // row per pin (heat colour, rough distance, compass way). Like the text, it gives nothing
  // away: no dish name, photo or place. Phones share the PNG; elsewhere it is saved.
  const CARD_W = 1080, CARD_H = 1350;
  const CARD_HEAT = { h1: ["#f0e3c4", "#8a7058"], h2: ["#f2c194", "#8a7058"], h3: ["#e88a62", "#fff8ea"], h4: ["#d24a32", "#fff8ea"], h5: ["#a01d14", "#fff8ea"], win: ["#2f8a3a", "#f3d06a"] };
  const PIN_PATH = "M31.3 61C25.5 52 11 41 11 26A20 20 0 0 1 23.41 7.5A13 13 0 0 0 41.24 11.1A13 13 0 0 0 50.99 26.45A20 20 0 0 1 51 26C51 41 36.5 52 31.3 61Z";
  const fullDate = (i) => dateOf(i).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  // A little seeded randomness, so each dish's page tears the same way every time.
  const seeded = (n) => () => ((n = (n * 16807) % 2147483647) - 1) / 2147483646;
  // The bitten pin, 64 units tall at scale 1, its tip at (31.3, 61).
  function drawPin(c, x, y, s, fill, edge, crumbs) {
    c.save(); c.translate(x, y); c.scale(s, s);
    const body = new Path2D(PIN_PATH);
    if (edge) { c.lineWidth = 5; c.lineJoin = "round"; c.strokeStyle = edge; c.stroke(body); }
    c.fillStyle = fill; c.fill(body);
    c.fillStyle = "#f8f1e2"; c.beginPath(); c.arc(30.6, 26.3, 6.4, 0, 7); c.fill();
    if (crumbs) { c.fillStyle = fill; [[55.6, 11.8, 2.2], [58, 19.6, 1.5], [51.4, 5.6, 1.2]].forEach(([a, b, r]) => { c.beginPath(); c.arc(a, b, r, 0, 7); c.fill(); }); }
    c.restore();
  }
  // A ragged horizontal edge from x0 to x1 around height y (for the torn top and bottom).
  function tornEdge(c, rnd, x0, x1, y, dir) {
    for (let x = x0; dir > 0 ? x <= x1 : x >= x1; x += dir * (6 + rnd() * 14)) c.lineTo(x, y + (rnd() - 0.5) * 11 + (rnd() < 0.15 ? (rnd() - 0.5) * 16 : 0));
    c.lineTo(x1, y);
  }
  async function drawCard(d, idx, res) {
    try { await Promise.all(['64px "IM Fell English"', 'italic 64px "IM Fell English"', '64px "IM Fell English SC"'].map((f) => document.fonts.load(f))); } catch (e) {}
    const cv = document.createElement("canvas");
    cv.width = CARD_W; cv.height = CARD_H;
    const c = cv.getContext("2d"), rnd = seeded(idx * 7919 + 13);
    const ink = "#3a2c22", ink2 = "#6f5d4e", ink3 = "#a3917d", rule = "#dccdb0", tomato = "#b4472f";
    // The desk, then the page with torn top and bottom edges and a soft shadow.
    c.fillStyle = "#2e231c"; c.fillRect(0, 0, CARD_W, CARD_H);
    const L0 = 70, R0 = CARD_W - 70, T0 = 84, B0 = CARD_H - 84;
    c.beginPath(); c.moveTo(L0, T0); tornEdge(c, rnd, L0, R0, T0, 1); c.lineTo(R0, B0); tornEdge(c, rnd, R0, L0, B0, -1); c.closePath();
    c.save(); c.shadowColor = "rgba(0,0,0,.5)"; c.shadowBlur = 40; c.shadowOffsetY = 14; c.fillStyle = "#f8f1e2"; c.fill(); c.restore();
    c.save(); c.clip();
    // Aged paper: a warm wash towards the edges and a few faint foxing spots.
    const g = c.createRadialGradient(CARD_W / 2, CARD_H * 0.42, 200, CARD_W / 2, CARD_H / 2, 820);
    g.addColorStop(0, "rgba(255,255,255,.35)"); g.addColorStop(1, "rgba(196,160,108,.28)");
    c.fillStyle = g; c.fillRect(0, 0, CARD_W, CARD_H);
    for (let i = 0; i < 26; i++) { c.fillStyle = `rgba(150,110,60,${0.03 + rnd() * 0.05})`; c.beginPath(); c.arc(L0 + rnd() * (R0 - L0), T0 + rnd() * (B0 - T0), 2 + rnd() * 9, 0, 7); c.fill(); }
    c.restore();
    const cx = CARD_W / 2, M = 150;
    c.textAlign = "center"; c.textBaseline = "alphabetic";
    // Masthead: the mark and the name, over a double rule.
    drawPin(c, cx - 150, 150, 1.1, tomato, null, true);
    c.fillStyle = ink; c.font = '64px "IM Fell English"'; c.textAlign = "left"; c.fillText("Mapetite", cx - 72, 210); c.textAlign = "center";
    c.strokeStyle = ink; c.lineWidth = 2; c.beginPath(); c.moveTo(M, 258); c.lineTo(CARD_W - M, 258); c.stroke();
    c.lineWidth = 1; c.beginPath(); c.moveTo(M, 266); c.lineTo(CARD_W - M, 266); c.stroke();
    // Which dish, and when.
    c.fillStyle = tomato; c.font = 'italic 44px "IM Fell English"'; c.fillText(`Dish No. ${idx + 1}`, cx, 340);
    c.fillStyle = ink2; c.font = '30px "IM Fell English SC"'; c.fillText(fullDate(idx).toLowerCase(), cx, 386);
    // The score, large, with a word under it.
    c.fillStyle = res.won ? "#2f6b33" : tomato; c.font = '168px "IM Fell English"';
    c.fillText(`${res.won ? res.guesses.length : "X"}/${MAX_PINS}`, cx, 545);
    c.fillStyle = ink2; c.font = 'italic 36px "IM Fell English"';
    c.fillText(res.won ? (res.guesses.length === 1 ? "Found on the first pin" : "Hometown found") : "Still hungry", cx, 640);
    // One row per pin, on ruled lines like a recipe card.
    const n = res.guesses.length, rowH = 92, top = 742 + (MAX_PINS - n) * rowH * 0.4;
    res.guesses.forEach((p, i) => {
      const y = top + i * rowH, [fill, edge] = CARD_HEAT[heat(p)];
      c.strokeStyle = rule; c.lineWidth = 2; c.setLineDash([3, 7]); c.beginPath(); c.moveTo(M, y + 34); c.lineTo(CARD_W - M, y + 34); c.stroke(); c.setLineDash([]);
      drawPin(c, M + 4, y - 40, 0.95, fill, edge, false);
      c.textAlign = "left"; c.fillStyle = ink3; c.font = '30px "IM Fell English SC"'; c.fillText(`pin ${i + 1}`, M + 76, y + 8);
      c.fillStyle = ink; c.font = '42px "IM Fell English"';
      if (p.status === "win") { c.fillStyle = "#2f6b33"; c.font = 'italic 42px "IM Fell English"'; c.fillText(p.alt ? "the disputed hometown" : "the hometown", M + 210, y + 10); }
      else {
        c.fillText(aboutKm(p.km).replace(" away", ""), M + 210, y + 10);
        c.textAlign = "right"; c.fillStyle = ink2; c.font = 'italic 38px "IM Fell English"';
        c.fillText(guided(res, i) ? dirOf(p, d.origin) : "", CARD_W - M, y + 10);
      }
    });
    // Footer: the address, small, between two short rules.
    c.textAlign = "center"; c.fillStyle = ink2; c.font = '40px "IM Fell English"'; c.fillText("mapetite.fun", cx, B0 - 60);
    c.strokeStyle = ink3; c.lineWidth = 1.5;
    [[cx - 260, cx - 140], [cx + 140, cx + 260]].forEach(([a, b]) => { c.beginPath(); c.moveTo(a, B0 - 72); c.lineTo(b, B0 - 72); c.stroke(); });
    return new Promise((ok) => cv.toBlob((b) => ok(b), "image/png"));
  }
  // The share sheet: the card itself, then one way to pass it on and the plain text as before.
  let shareFile = null, shareUrl = null;
  async function openShare() {
    const d = cur, idx = curIdx, res = resOf(d);
    if (!res.done) return;
    openSheet(`<div class="sharecard"><h2>Share your result</h2><div class="cardimg"><span>Inking the card…</span></div>
      <p class="sheetbtns"><button class="btn primary" data-action="share-img" disabled>Share image</button><button class="btn" data-action="share-text">Copy text</button></p></div>`);
    const blob = await drawCard(d, idx, res);
    const box = $("#sheetBody .sharecard");
    if (!box || !blob) return; // closed while drawing, or the canvas failed: the text still works
    shareFile = new File([blob], `mapetite-dish-${idx + 1}.png`, { type: "image/png" });
    const canFile = !!(navigator.canShare && navigator.canShare({ files: [shareFile] }));
    if (shareUrl) URL.revokeObjectURL(shareUrl);
    const url = shareUrl = URL.createObjectURL(blob);
    box.querySelector(".cardimg").innerHTML = `<img src="${url}" alt="Result card for Dish No. ${idx + 1}: ${res.won ? res.guesses.length : "X"} of ${MAX_PINS}">`;
    const b = box.querySelector("[data-action=share-img]");
    b.disabled = false;
    b.textContent = canFile ? "Share image" : "Save image";
    b.dataset.mode = canFile ? "share" : "save";
  }
  function shareImage(mode) {
    const f = shareFile;
    if (!f) return;
    if (mode === "share") {
      navigator.share({ files: [f], text: `Mapetite · Dish No. ${curIdx + 1} · https://mapetite.fun` }).catch((e) => { if (e && e.name !== "AbortError") saveImage(f); });
    } else saveImage(f);
  }
  function saveImage(f) {
    const a = document.createElement("a"), url = URL.createObjectURL(f);
    a.href = url; a.download = f.name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    toast("Image saved");
  }

  /* ---------- Events ---------- */
  document.addEventListener("click", (e) => {
    const tab = e.target.closest(".tab");
    if (tab) { go(tab.dataset.view, tab.dataset.view === "play" && tab.classList.contains("on") ? todayIdx : curIdx); return; }
    if (e.target.id === "overlay") { closeSheet(); return; }
    const el = e.target.closest("[data-action]");
    if (!el) return;
    const a = el.dataset.action;
    if (a === "home") {
      // The logo and name go back to today's dish, from any tab or an older dish.
      e.preventDefault();
      go("play", todayIdx);
      window.scrollTo(0, 0);
    }
    else if (a === "drop") dropPin();
    else if (a === "how") openSheet(howHTML());
    else if (a === "hinttab") { hintTab = +el.dataset.n; $("#hintbox").innerHTML = hintboxHTML(cur, resOf(cur)); }
    else if (a === "close") closeSheet();
    else if (a === "goto") go(el.dataset.view);
    else if (a === "share") openShare();
    else if (a === "share-img") shareImage(el.dataset.mode);
    else if (a === "share-text") copy(shareText());
    else if (a === "filter") { cookFilter = el.dataset.filter; renderCookbook(); }
    else if (a === "random") {
      // Any dish so far that isn't finished, today's included, so there's no scrolling the book.
      const left = OUT.map((d, i) => i).filter((i) => !resOf(DISHES[i]).done && i !== curIdx);
      if (!left.length) { toast(resOf(cur).done ? "You've played every dish so far. Come back tomorrow." : "This is the only dish left to play."); return; }
      go("play", left[Math.floor(Math.random() * left.length)]);
      window.scrollTo(0, 0);
    }
    else if (a === "play") { loadDish(+el.dataset.idx); go("play"); }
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
    else if (a === "cooked") {
      const id = el.dataset.id, d = DISHES.find((x) => x.id === id);
      state.cooked = { ...(state.cooked || {}) };
      if (state.cooked[id]) delete state.cooked[id]; else state.cooked[id] = dateKey();
      save();
      const on = !!state.cooked[id];
      if (on) sfx.ink();
      // Update the open recipe in place, so only the new stamp lands (not the result stamp again).
      el.classList.toggle("on", on); el.setAttribute("aria-pressed", on);
      const sec = el.closest(".methodsec"), old = sec && sec.querySelector(".cookstamp");
      if (old) old.remove();
      if (on && sec) sec.querySelector("h3").insertAdjacentHTML("afterend", cookStampHTML(d));
      renderCookbook();
      if (cur.id === id) renderPlay();
    }
    else if (a === "copy-pid") {
      const id = playerId(false);
      if (!id) return;
      const fallback = () => openSheet(`<h2>Your player id</h2><pre>${esc(id)}</pre>`);
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(id).then(() => toast("Player id copied"), fallback);
      else fallback();
    }
    else if (a === "restored-book") go("cookbook");
    else if (a === "fav") {
      const id = el.dataset.id;
      state.favs = state.favs.includes(id) ? state.favs.filter((x) => x !== id) : [...state.favs, id];
      save();
      const reader = $("#sheetBody .reader");
      if (reader) { const d = DISHES[+reader.dataset.idx]; reader.innerHTML = recipeHTML(d, resOf(d), { read: true }); renderCookbook(); }
      // Only the buttons change, so a recipe the player has unfolded stays open.
      if (cur.id === id && resOf(cur).done) { const a = $("#recipe .actions"); if (a) a.innerHTML = doneActions(cur); mapActions(resOf(cur)); }
    }
    // Reset asks on the page itself (the browser's own confirm box is blocked in some browsers),
    // then puts everything back as a first visit, with the options back to on.
    else if (a === "reset") openSheet(`<h2>Reset progress?</h2>
      <p>This clears every recipe, pin and streak saved in this browser, and your player id. It can't be undone.</p>
      ${playerId(false) ? `<p>Votes and results already sent stay on our server under the old id until they're folded into totals after 12 months. If you copy your player id from Options first, you can bring them back later with Restore from a player id, or email it to <a href="mailto:support@mapetite.fun">support@mapetite.fun</a> to have them deleted now.</p>` : ""}
      <p class="sheetbtns"><button class="btn primary" data-action="reset-yes">Yes, reset</button><button class="btn" data-action="close">Keep my progress</button></p>`);
    else if (a === "reset-yes") {
      state = blank(); state.prefs.seenHow = state.prefs.seenData = state.prefs.seenDays = true;
      try { localStorage.removeItem(KEY); localStorage.removeItem(PID_KEY); } catch (e) {}
      pidMem = null;
      save(); syncOptions(); setTiles(); clearDraft();
      loadDish(todayIdx); go("play"); toast("Progress cleared");
    }
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeSheet(); });

  const st = $("#soundToggle"), lt = $("#labelsToggle");
  function syncOptions() {
    st.checked = state.prefs.sound !== false; lt.checked = state.prefs.labels !== false;
    const id = playerId(false);
    $("#pidText").textContent = id || "None yet. One is made when you drop your first pin.";
    $("#pidText").classList.toggle("pid", !!id);
    $("#pidCopy").hidden = !id;
    $("#pidKeep").hidden = !id;
  }
  syncOptions();
  st.addEventListener("change", () => { state.prefs.sound = st.checked; save(); if (st.checked) sfx.place(); });
  lt.addEventListener("change", () => { state.prefs.labels = lt.checked; save(); setTiles(); });

  /* ---------- Restore from a player id ---------- */
  // Progress lives in one browser, so opening the game somewhere else starts from nothing. Pasting
  // the other browser's player id here fetches what the server holds under it (finished dishes with
  // each pin's country and distance, and Tasty/Bleh votes), and this browser then carries on under
  // that id. Favourites, "I cooked this" ticks, pin positions and options never leave a browser,
  // and the server has no results from before 19 Nov 2026 (when they were first sent) or older
  // than 12 months, so none of those come back.
  const PID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
  const nOf = (n, one, many) => `${n} ${plural(n, one, many)}`; // "1 dish", "3 dishes"

  // A server result as a saved one. It has no coordinates and none are made up, so the map shows
  // only the hometown for it. What each pin was is worked out from what is known: the last pin
  // of a solved dish found the hometown (the disputed one, if it was outside the main town's
  // circle), and a pin with the hometown's country code was in the right country.
  function restoredResult(d, i, r) {
    const o = d.origin, pins = Array.isArray(r.guesses) ? r.guesses : [], won = r.solved === true;
    if (!pins.length || pins.length > MAX_PINS || (!won && pins.length < MAX_PINS)) return null;
    if (!pins.every((g) => g && Number.isFinite(g.km) && g.km >= 0)) return null;
    const alt = won && !!d.alt && pins[pins.length - 1].km > winKm(o) + 0.5;
    const guesses = pins.map((g, n) => {
      const cc = g.cc == null ? null : String(g.cc);
      const status = won && n === pins.length - 1 ? "win" : cc === o.iso ? "country" : "miss";
      // A pin in open water was judged by the nearest land, which can't be known without its place.
      const tier = status === "miss" && cc !== null ? tierOf({ id: cc }, o.iso) : null;
      return { km: Math.round(g.km), cc, status, tier, ...(alt && status === "win" ? { alt: true } : {}) };
    });
    // A dish played on its own day is dated by that day; the server's date is UTC and can be a day off.
    const date = r.daily ? dateKey(dateOf(i)) : /^\d{4}-\d\d-\d\d$/.test(r.day) ? r.day : "";
    return { guesses, done: true, won, daily: !!r.daily, ...(date ? { date } : {}), ...(alt ? { alt: true } : {}), synced: true, restored: true };
  }

  // The streak is rebuilt from the dishes rather than left at 0, by updateStreak's own rules.
  // A dish won as that day's dish counts for its own release day, whatever date the server
  // filed it under, so a streak is a run of consecutive dishes each won on its day. A daily
  // loss, a day with nothing played, or a dish caught up on later from the cookbook ends the run.
  // Only a run that reaches yesterday or today is still alive; an older one shows as 0 and
  // counts towards Best only. This browser's own streak, if still alive, stands in for the
  // days before today when it is the longer one (saves from before dishes were marked "daily"
  // are judged by their saved date, and may hold less than the streak remembers). Best never drops.
  function rebuildStreak() {
    const s = state.streak, T = dayNum(), today = dateKey(), y = new Date();
    y.setDate(y.getDate() - 1);
    const yKey = dateKey(y);
    const daily = (i) => {
      const r = i >= 0 && i < N ? state.results[DISHES[i].id] : null;
      return r && r.done && (r.daily != null ? r.daily : r.date === dateKey(dateOf(i))) ? r : null;
    };
    const won = (i) => !!(daily(i) || {}).won;
    let best = s.best || 0, before = 0;
    for (let i = 0, run = 0; i < N; i++) { run = won(i) ? run + 1 : 0; best = Math.max(best, run); }
    while (won(T - 1 - before)) before++;
    before = Math.max(before, s.last === yKey ? s.count : s.last === today ? s.count - 1 : 0);
    const t = daily(T), count = t ? (t.won ? before + 1 : 0) : before;
    state.streak = { count, best: Math.max(best, count), last: t ? today : before ? yKey : s.last };
  }

  // Sends owed after a restore go out one at a time, spaced to stay under the server's
  // writes-per-minute limit. A result that doesn't get out is sent on the next visit anyway.
  // (A job answers false when it had nothing to send, and the next one goes straight away.)
  function trickle(jobs) {
    while (jobs.length && jobs.shift()() === false);
    if (jobs.length) setTimeout(() => trickle(jobs), 2500);
  }

  // Merge the server's rows into this browser, then make their id this browser's own. Rows for
  // dishes that aren't out yet by this browser's clock (played somewhere a day ahead) are left out.
  function mergeRestored(pid, data) {
    const had = playerId(false), theirs = new Set(), theirVote = {}, owed = [];
    let added = 0, found = 0, votes = 0;
    for (const r of data.results) {
      const i = r ? OUT.findIndex((d) => d.id === r.dish) : -1, d = OUT[i];
      if (!d) continue;
      theirs.add(d.id);
      const mine = state.results[d.id];
      // Finished here too: this browser's copy stays, since it also knows where each pin went.
      if (mine && mine.done) { mine.synced = true; continue; }
      const res = restoredResult(d, i, r);
      if (!res) continue;
      state.results[d.id] = res;
      added++; if (res.won) found++;
    }
    state.taste = { ...(state.taste || {}) };
    for (const v of data.votes) {
      if (!v || !OUT.some((d) => d.id === v.dish) || (v.vote !== "tasty" && v.vote !== "bleh")) continue;
      theirVote[v.dish] = v.vote;
      if (!state.taste[v.dish]) { state.taste[v.dish] = v.vote; votes++; }
    }
    try { localStorage.setItem(PID_KEY, pid); } catch (e) {}
    pidMem = pid;
    // Dishes finished only in this browser, and its votes on dishes the id has no vote for, are
    // sent again under the adopted id, so that one id holds everything for the next restore.
    // (They stay on the server under the old id as well, until those rows are folded into
    // totals.) Rows the id already has are never changed by a restore.
    DISHES.forEach((d) => {
      const r = state.results[d.id];
      if (!r || !r.done || theirs.has(d.id)) return;
      if (pid !== had) delete r.synced;
      if (!r.synced && r.guesses.length && r.guesses.every((g) => "cc" in g)) owed.push(() => pidMem === pid && sendResult(d));
    });
    Object.keys(state.taste).forEach((id) => { if (!theirVote[id]) owed.push(() => pidMem === pid && sendVote(id)); });
    const resent = owed.length;
    rebuildStreak();
    save();
    trickle(owed);
    return { had, added, found, votes, resent };
  }

  const rIn = $("#restoreInput"), rBtn = $("#restoreBtn"), rMsg = $("#restoreMsg");
  // What went wrong is written under the box, where it stays put and screen readers announce it.
  function restoreSay(msg, bad) {
    rMsg.textContent = msg;
    if (bad) rIn.setAttribute("aria-invalid", "true"); else rIn.removeAttribute("aria-invalid");
  }
  async function restore() {
    if (rBtn.disabled) return;
    const pid = rIn.value.trim().toLowerCase();
    const invalid = "That isn't a player id. It is 36 letters, digits and dashes, as shown under Your player id in the other browser.";
    if (!PID_RE.test(pid)) { restoreSay(invalid, true); rIn.focus(); return; }
    restoreSay("");
    rBtn.disabled = true; rBtn.textContent = "Restoring…"; rIn.readOnly = true;
    let data = null, status = 0;
    try {
      const r = await fetch("/api/restore", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ pid }) });
      status = r.status;
      if (r.ok) data = await r.json();
    } catch (e) { /* offline, or no server: handled below */ }
    rBtn.disabled = false; rBtn.textContent = "Restore"; rIn.readOnly = false;
    if (!data || !Array.isArray(data.results) || !Array.isArray(data.votes)) {
      restoreSay(status === 400 ? invalid : status === 429 ? "Too many tries just now. Wait a minute, then try again."
        : "Couldn't reach the server, so nothing was changed. Check your connection and try again.", status === 400);
      return;
    }
    if (!data.results.length && !data.votes.length) {
      restoreSay("Nothing is stored under that id. Check it against Your player id in the other browser; an id with no finished dish or vote in the last 12 months has nothing to bring back.");
      return;
    }
    const m = mergeRestored(pid, data);
    rIn.value = "";
    // Everything that shows progress is redrawn, so the numbers are right straight away.
    syncOptions(); loadDish(curIdx); renderCookbook(); renderStats();
    if (curView === "atlas") renderAtlas();
    if (!m.added && !m.votes && m.had === pid) { toast("Already up to date"); return; }
    const s = state.streak;
    const what = m.added ? `<b>${nOf(m.added, "dish", "dishes")}</b> brought back: ${m.found} found, ${m.added - m.found} missed${m.votes ? `, with ${nOf(m.votes, "Tasty or Bleh vote")}` : ""}.`
      : m.votes ? `<b>${nOf(m.votes, "Tasty or Bleh vote")}</b> brought back. Every dish under that id was already in this browser.`
      : "Nothing new to bring back: every dish and vote under that id was already in this browser.";
    openSheet(`<h2>Progress restored</h2>
      <p>${what} Your daily streak is ${s.count}, and your best ${s.best}.</p>
      <p>This browser ${m.had === pid ? "already" : "now"} plays under that player id${m.resent ? `, and what was finished or voted on only here (${nOf(m.resent, "record")}) is being added to it` : ""}.</p>
      <p class="datanote">Not brought back, because they never leave a browser: favourites, "I cooked this" ticks, exact pin positions and options. Dishes finished before 19 November 2026, or more than 12 months ago, aren't on our server either. A restored dish shows its hometown on the map, without your pins.</p>
      ${m.had && m.had !== pid ? `<p class="datanote">This browser's earlier id, <code>${esc(m.had)}</code>, is no longer used. What it sent stays on our server until it is folded into totals after 12 months; note it down if you may want that deleted sooner.</p>` : ""}
      <p class="sheetbtns"><button class="btn primary" data-action="restored-book">Open my cookbook</button><button class="btn" data-action="close">Done</button></p>`);
  }
  $("#restoreForm").addEventListener("submit", (e) => { e.preventDefault(); restore(); });
  rIn.addEventListener("input", () => { if (rMsg.textContent) restoreSay(""); });

  /* ---------- Start ---------- */
  // Reloaded with a sheet open: the sheet is gone, so step back off its entry.
  if (onSheet()) { backing = true; history.back(); }
  route(); // today's dish, or wherever the address points (#stats, #dish-12)
  if (!state.prefs.seenHow) { openSheet(howHTML()); state.prefs.seenHow = state.prefs.seenData = state.prefs.seenDays = true; save(); }
  else if (!state.prefs.seenData) { openSheet(DATA_NOTE); state.prefs.seenData = state.prefs.seenDays = true; save(); }
  else if (!state.prefs.seenDays) { openSheet(DAYS_NOTE); state.prefs.seenDays = true; save(); }
  // Results finished while offline (or while the server was down) go out on the next visit.
  OUT.forEach((d) => { if (d !== cur) sendResult(d); });
})();
