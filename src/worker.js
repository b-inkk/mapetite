// Mapetite's Worker. Static files in ./public are served by Cloudflare as before; this script
// only answers /api/* (wrangler.jsonc sends just those paths here) and runs the nightly cleanup.
//
//   POST /api/vote          {pid, dish, vote: "tasty" | "bleh" | null}       -> dish stats
//   POST /api/result        {pid, dish, daily, solved, guesses: [{cc, km}]}  -> dish stats
//   GET  /api/dish/:id/stats                                                 -> dish stats
//   POST /api/restore       {pid}  -> {pid, results: [{dish, day, daily, solved, guesses: [{cc, km}]}],
//                                      votes: [{dish, vote}]}
//   POST /api/play          {pid, day}  the day's first pin                  -> {ok}
//   GET  /api/players       owner only: new and active players per day (shown at /players)
//
// What is stored, and what isn't, is spelled out in public/privacy.html. In short: the random
// player id, the days it played, the vote, and each pin's country code and distance. Never an IP address, name,
// email or map coordinates. The IP is used only, hashed, as the key of the in-memory rate limiter.
// The player id is the only key to a player's rows: /api/restore gives them to whoever sends it.

const MIN_PLAYERS = 10;          // a dish's numbers stay hidden until this many players are behind them
const KEEP_MONTHS = 12;          // raw rows older than this are folded into per-dish totals
const MAX_BODY = 2048;           // bytes
const MAX_KM = 20040;            // half the Earth's circumference
const STATS_TTL = 60;            // seconds the stats may be cached

const PID = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const SLUG = /^[a-z0-9-]{1,60}$/;
const CC = /^[A-Za-z0-9-]{1,6}$/;
const DAY = /^\d{4}-\d{2}-\d{2}$/;

const dayFrom = (n) => new Date(Date.now() + n * 864e5).toISOString().slice(0, 10);
const today = () => dayFrom(0);
// A player's own calendar date: never more than a day away from the UTC one.
const localDay = (s) => typeof s === "string" && DAY.test(s) && s >= dayFrom(-1) && s <= dayFrom(1);
const json = (body, status = 200, headers = {}) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...headers } });
const fail = (status, error) => json({ error }, status);

// The dish ids come from the game's own data.js, so votes for made-up dishes are refused.
// Read once per Worker instance; if it can't be read, the slug format check still applies.
let dishIds = null;
async function knownDish(env, id) {
  if (!SLUG.test(id)) return false;
  if (!dishIds && env.ASSETS) {
    try {
      const r = await env.ASSETS.fetch(new Request("https://assets.local/data.js"));
      if (r.ok) {
        const ids = [...(await r.text()).matchAll(/\bid:\s*"([a-z0-9-]+)"/g)].map((m) => m[1]);
        if (ids.length) dishIds = new Set(ids);
      }
    } catch (e) { /* fall back to the format check */ }
  }
  return dishIds ? dishIds.has(id) : true;
}

// Rate limit writes per visitor. The key is a hash of the IP and today's date, held only in
// Cloudflare's rate limiter memory for the length of its window; it is never written anywhere.
async function limited(request, env) {
  if (!env.WRITE_LIMIT) return false;
  const ip = request.headers.get("cf-connecting-ip") || "local";
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`mapetite|${today()}|${ip}`));
  const key = [...new Uint8Array(digest).slice(0, 16)].map((b) => b.toString(16).padStart(2, "0")).join("");
  const { success } = await env.WRITE_LIMIT.limit({ key });
  return !success;
}

async function readBody(request) {
  const type = request.headers.get("content-type") || "";
  if (!type.startsWith("application/json")) return null;
  const text = await request.text();
  if (text.length > MAX_BODY) return null;
  try { const b = JSON.parse(text); return b && typeof b === "object" && !Array.isArray(b) ? b : null; } catch (e) { return null; }
}

// Totals for one dish: live rows plus whatever older rows were folded into dish_totals.
// Each half comes back as null until enough players are behind it.
async function dishStats(env, dish) {
  const [v, r, t] = await env.DB.batch([
    env.DB.prepare("SELECT SUM(vote = 'tasty') AS tasty, SUM(vote = 'bleh') AS bleh FROM votes WHERE dish = ?1").bind(dish),
    env.DB.prepare(`SELECT COUNT(*) AS plays, SUM(solved) AS solved,
        SUM(solved AND pins = 1) AS won1, SUM(solved AND pins = 2) AS won2, SUM(solved AND pins = 3) AS won3,
        SUM(solved AND pins = 4) AS won4, SUM(solved AND pins = 5) AS won5
      FROM results WHERE dish = ?1`).bind(dish),
    env.DB.prepare("SELECT * FROM dish_totals WHERE dish = ?1").bind(dish)
  ]);
  const live = { ...v.results[0], ...r.results[0] }, old = t.results[0] || {};
  const n = (k) => (live[k] || 0) + (old[k] || 0);
  const tasty = n("tasty"), bleh = n("bleh"), plays = n("plays");
  return {
    dish,
    votes: tasty + bleh >= MIN_PLAYERS ? { tasty, bleh } : null,
    results: plays >= MIN_PLAYERS ? { plays, solved: n("solved"), wonIn: [1, 2, 3, 4, 5].map((p) => n("won" + p)) } : null
  };
}

async function postVote(request, env) {
  const b = await readBody(request);
  if (!b) return fail(400, "bad body");
  const { pid, dish, vote } = b;
  if (!PID.test(pid || "")) return fail(400, "bad pid");
  if (!(await knownDish(env, dish || ""))) return fail(400, "unknown dish");
  if (vote === null) {
    await env.DB.prepare("DELETE FROM votes WHERE pid = ?1 AND dish = ?2").bind(pid, dish).run();
  } else if (vote === "tasty" || vote === "bleh") {
    await env.DB.prepare(`INSERT INTO votes (pid, dish, vote, day) VALUES (?1, ?2, ?3, ?4)
      ON CONFLICT (pid, dish) DO UPDATE SET vote = excluded.vote, day = excluded.day`).bind(pid, dish, vote, today()).run();
  } else return fail(400, "bad vote");
  return json(await dishStats(env, dish));
}

async function postResult(request, env) {
  const b = await readBody(request);
  if (!b) return fail(400, "bad body");
  const { pid, dish, guesses } = b;
  if (!PID.test(pid || "")) return fail(400, "bad pid");
  if (!(await knownDish(env, dish || ""))) return fail(400, "unknown dish");
  if (!Array.isArray(guesses) || guesses.length < 1 || guesses.length > 5) return fail(400, "bad guesses");
  const pins = [];
  for (const g of guesses) {
    const km = g && Number.isFinite(g.km) ? Math.round(g.km) : -1;
    const cc = g && g.cc != null ? String(g.cc) : null;
    if (km < 0 || km > MAX_KM || (cc !== null && !CC.test(cc))) return fail(400, "bad guess");
    pins.push({ km, cc });
  }
  const solved = b.solved === true;
  if (!solved && pins.length !== 5) return fail(400, "unfinished");
  const day = today();
  // INSERT OR IGNORE: only the first finish per player and dish counts. If the result row
  // already exists, its pins already exist too, so the pin inserts are ignored as well.
  await env.DB.batch([
    env.DB.prepare("INSERT OR IGNORE INTO results (pid, dish, day, daily, solved, pins) VALUES (?1, ?2, ?3, ?4, ?5, ?6)")
      .bind(pid, dish, day, b.daily === true ? 1 : 0, solved ? 1 : 0, pins.length),
    ...pins.map((p, i) => env.DB.prepare("INSERT OR IGNORE INTO guesses (pid, dish, n, cc, km) VALUES (?1, ?2, ?3, ?4, ?5)")
      .bind(pid, dish, i + 1, p.cc, p.km))
  ]);
  return json(await dishStats(env, dish));
}

// "Restore from a player id" in Options: everything held under one id, so another browser can
// carry on as that player. It is a POST so the id never sits in an address or a log. An id with
// no rows gets empty lists, not an error. All three lookups walk the tables' primary keys,
// which start with pid, so no extra index is needed.
async function postRestore(request, env) {
  const b = await readBody(request);
  if (!b) return fail(400, "bad body");
  const { pid } = b;
  if (typeof pid !== "string" || !PID.test(pid)) return fail(400, "bad pid");
  const [r, g, v] = await env.DB.batch([
    env.DB.prepare("SELECT dish, day, daily, solved FROM results WHERE pid = ?1 ORDER BY dish").bind(pid),
    env.DB.prepare("SELECT dish, cc, km FROM guesses WHERE pid = ?1 ORDER BY dish, n").bind(pid),
    env.DB.prepare("SELECT dish, vote FROM votes WHERE pid = ?1 ORDER BY dish").bind(pid)
  ]);
  const pins = new Map();
  for (const p of g.results) pins.set(p.dish, [...(pins.get(p.dish) || []), { cc: p.cc, km: p.km }]);
  // No top-level "dish" here: the game files any reply that has one under that dish's stats.
  return json({
    pid,
    results: r.results.map((x) => ({ dish: x.dish, day: x.day, daily: !!x.daily, solved: !!x.solved, guesses: pins.get(x.dish) || [] })),
    votes: v.results.map((x) => ({ dish: x.dish, vote: x.vote }))
  });
}

// The first pin a player drops on a day. Repeats change nothing, so the game may send it again.
async function postPlay(request, env) {
  const b = await readBody(request);
  if (!b) return fail(400, "bad body");
  const { pid, day } = b;
  if (typeof pid !== "string" || !PID.test(pid)) return fail(400, "bad pid");
  if (!localDay(day)) return fail(400, "bad day");
  await env.DB.prepare(`INSERT OR IGNORE INTO play_days (pid, day, fresh)
    SELECT ?1, ?2, NOT EXISTS (SELECT 1 FROM play_days WHERE pid = ?1)`).bind(pid, day).run();
  return json({ ok: true });
}

// The numbers behind /players. Only for the owner: the key is the Worker secret STATS_KEY, and
// without that secret the address doesn't exist. Counts only, never a player id.
async function getPlayers(request, env, url) {
  if (!env.STATS_KEY) return fail(404, "not found");
  const hash = async (s) => new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)));
  const [a, b] = await Promise.all([hash(request.headers.get("authorization") || ""), hash("Bearer " + env.STATS_KEY)]);
  if (a.reduce((d, x, i) => d | (x ^ b[i]), 0)) return fail(401, "wrong key");
  const day = localDay(url.searchParams.get("day")) ? url.searchParams.get("day") : today();
  const back = (n) => new Date(Date.parse(day) - n * 864e5).toISOString().slice(0, 10);
  const range = "SELECT COUNT(DISTINCT pid) AS n FROM play_days WHERE day BETWEEN ?1 AND ?2";
  const [days, week, month, all] = await env.DB.batch([
    env.DB.prepare(`SELECT day, SUM(active) AS active, SUM(fresh) AS fresh FROM (
        SELECT day, COUNT(*) AS active, SUM(fresh) AS fresh FROM play_days GROUP BY day
        UNION ALL SELECT day, active, fresh FROM day_totals) GROUP BY day ORDER BY day`),
    env.DB.prepare(range).bind(back(6), day),
    env.DB.prepare(range).bind(back(29), day),
    env.DB.prepare("SELECT (SELECT COALESCE(SUM(fresh), 0) FROM play_days) + (SELECT COALESCE(SUM(fresh), 0) FROM day_totals) AS n")
  ]);
  return json({ day, days: days.results, week: week.results[0].n, month: month.results[0].n, all: all.results[0].n });
}

async function getStats(request, env, ctx, dish) {
  if (!(await knownDish(env, dish))) return fail(404, "unknown dish");
  // Everyone sees the same totals, so they can be cached at the edge for a minute.
  const cache = typeof caches !== "undefined" ? caches.default : null;
  const key = new Request(new URL(request.url).origin + "/api/dish/" + dish + "/stats");
  const hit = cache && (await cache.match(key));
  if (hit) return hit;
  const res = json(await dishStats(env, dish), 200, { "cache-control": `public, max-age=${STATS_TTL}` });
  if (cache) ctx.waitUntil(cache.put(key, res.clone()));
  return res;
}

// Nightly: fold rows older than KEEP_MONTHS into per-dish and per-day totals (no player id), then delete them.
async function foldOldRows(env) {
  const cutoff = new Date();
  cutoff.setUTCMonth(cutoff.getUTCMonth() - KEEP_MONTHS);
  const c = cutoff.toISOString().slice(0, 10);
  await env.DB.batch([
    env.DB.prepare(`INSERT INTO dish_totals (dish, tasty, bleh)
        SELECT dish, SUM(vote = 'tasty'), SUM(vote = 'bleh') FROM votes WHERE day < ?1 GROUP BY dish
      ON CONFLICT (dish) DO UPDATE SET tasty = tasty + excluded.tasty, bleh = bleh + excluded.bleh`).bind(c),
    env.DB.prepare("DELETE FROM votes WHERE day < ?1").bind(c),
    env.DB.prepare(`INSERT INTO guess_totals (dish, n, cc, band, count)
        SELECT g.dish, g.n, COALESCE(g.cc, ''), (g.km / 100) * 100, COUNT(*)
        FROM guesses g JOIN results r ON r.pid = g.pid AND r.dish = g.dish
        WHERE r.day < ?1 GROUP BY 1, 2, 3, 4
      ON CONFLICT (dish, n, cc, band) DO UPDATE SET count = count + excluded.count`).bind(c),
    env.DB.prepare("DELETE FROM guesses WHERE (pid, dish) IN (SELECT pid, dish FROM results WHERE day < ?1)").bind(c),
    env.DB.prepare(`INSERT INTO dish_totals (dish, plays, solved, won1, won2, won3, won4, won5)
        SELECT dish, COUNT(*), SUM(solved), SUM(solved AND pins = 1), SUM(solved AND pins = 2), SUM(solved AND pins = 3),
          SUM(solved AND pins = 4), SUM(solved AND pins = 5)
        FROM results WHERE day < ?1 GROUP BY dish
      ON CONFLICT (dish) DO UPDATE SET plays = plays + excluded.plays, solved = solved + excluded.solved,
        won1 = won1 + excluded.won1, won2 = won2 + excluded.won2, won3 = won3 + excluded.won3,
        won4 = won4 + excluded.won4, won5 = won5 + excluded.won5`).bind(c),
    env.DB.prepare("DELETE FROM results WHERE day < ?1").bind(c),
    env.DB.prepare(`INSERT INTO day_totals (day, active, fresh)
        SELECT day, COUNT(*), SUM(fresh) FROM play_days WHERE day < ?1 GROUP BY day
      ON CONFLICT (day) DO UPDATE SET active = active + excluded.active, fresh = fresh + excluded.fresh`).bind(c),
    env.DB.prepare("DELETE FROM play_days WHERE day < ?1").bind(c)
  ]);
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (!url.pathname.startsWith("/api/")) return env.ASSETS.fetch(request);
    try {
      const stats = url.pathname.match(/^\/api\/dish\/([^/]+)\/stats$/);
      if (stats) return request.method === "GET" ? await getStats(request, env, ctx, stats[1]) : fail(405, "method");
      if (url.pathname === "/api/players") return request.method === "GET" ? await getPlayers(request, env, url) : fail(405, "method");
      const route = { "/api/vote": postVote, "/api/result": postResult, "/api/restore": postRestore, "/api/play": postPlay }[url.pathname];
      if (!route) return fail(404, "not found");
      if (request.method !== "POST") return fail(405, "method");
      // Only the game's own pages may write, or ask for a player's rows.
      const origin = request.headers.get("origin");
      if (origin && origin !== url.origin) return fail(403, "origin");
      if (await limited(request, env)) return fail(429, "slow down");
      return await route(request, env);
    } catch (e) {
      console.error("api error", e && e.message);
      return fail(500, "server error");
    }
  },
  async scheduled(event, env, ctx) {
    ctx.waitUntil(foldOldRows(env));
  }
};
