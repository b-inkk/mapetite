// Mapetite's server on Reddit (Devvit Web). It plays the part of the website's Cloudflare Worker
// (../../src/worker.js) with Redis in place of D1, and adds what a Reddit post needs:
//
//   GET  /api/init               -> { day, postDish, loggedIn, state }  (state: the player's saved progress)
//   POST /api/state  {state}     -> saves progress to the player's account, refreshes their flair
//   GET  /api/splash             -> what the small in-feed card shows
//   POST /api/vote   {dish, vote: "tasty" | "bleh" | null}       -> dish stats
//   POST /api/result {dish, daily, solved, guesses: [{cc, km}]}  -> dish stats
//   GET  /api/dish/:id/stats                                     -> dish stats
//   POST /api/comment {text}     -> posts the player's result under the post, as them
//
//   /internal/...: the daily post (scheduler), the post made on install, and the mod menu item.
//
// Players are keyed by their Reddit user id; nothing is stored for logged-out players.
import { context, createServer, getServerPort, reddit, redis } from "@devvit/web/server";
import DISHES from "./dishes.gen.json";

const MIN_PLAYERS = 10;      // a dish's numbers stay hidden until this many players are behind them
const MAX_KM = 20040;        // half the Earth's circumference
const MAX_BODY = 64 * 1024;  // bytes; saved progress is the largest thing sent
const CC = /^[A-Za-z0-9-]{1,6}$/;
const IDS = new Set(DISHES.map((d) => d.id));
// Dish No. 1 came out on 26 Oct 2026, the same day as on the website (EPOCH in public/app.js).
// On Reddit "today" is counted in UTC, so everyone shares one daily dish and one daily post.
const EPOCH = Date.UTC(2026, 9, 26);
const dayNow = () => Math.floor((Date.now() - EPOCH) / 864e5);
const dishOfDay = (day) => Math.max(0, Math.min(DISHES.length - 1, day));
const dateOfDay = (day) => new Date(EPOCH + day * 864e5).toLocaleDateString("en-GB", { day: "numeric", month: "long", timeZone: "UTC" });

/* ---------- Plumbing ---------- */
// Devvit needs every reply to say its length up front (no chunked replies).
function send(res, status, body) {
  // Header values as strings: Devvit's server is Node-like, not Node, and reads them as text.
  const data = JSON.stringify(body);
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Content-Length", String(Buffer.byteLength(data, "utf8")));
  res.setHeader("Cache-Control", "no-store");
  res.end(data);
}
const fail = (res, status, error) => send(res, status, { error });
async function readBody(req) {
  let text = "";
  for await (const chunk of req) { text += chunk; if (text.length > MAX_BODY) return null; }
  try { const b = JSON.parse(text || "{}"); return b && typeof b === "object" && !Array.isArray(b) ? b : null; } catch { return null; }
}
// The dish a post is about: set when the post is made; older posts without it fall back to today.
function postDish() {
  const d = context.postData && context.postData.dish;
  return Number.isInteger(d) ? d : null;
}

/* ---------- Crowd numbers ---------- */
// votes:<dish>   hash  userId -> "tasty" | "bleh"
// dish:<dish>    hash  tasty, bleh, plays, solved, won1..won5
// done:<dish>    hash  userId -> "1" once their result has been counted (first finish only)
// pins:<dish>    hash  "<pin no>|<country code>|<100 km band>" -> count
async function dishStats(dish) {
  const t = await redis.hGetAll(`dish:${dish}`);
  const n = (k) => Math.max(0, +(t[k] || 0));
  const tasty = n("tasty"), bleh = n("bleh"), plays = n("plays");
  return {
    dish,
    votes: tasty + bleh >= MIN_PLAYERS ? { tasty, bleh } : null,
    results: plays >= MIN_PLAYERS ? { plays, solved: n("solved"), wonIn: [1, 2, 3, 4, 5].map((p) => n("won" + p)) } : null
  };
}

async function postVote(req, res, user) {
  const b = await readBody(req);
  if (!b || !IDS.has(b.dish)) return fail(res, 400, "unknown dish");
  const { dish, vote } = b;
  if (vote !== null && vote !== "tasty" && vote !== "bleh") return fail(res, 400, "bad vote");
  const before = await redis.hGet(`votes:${dish}`, user);
  if (before !== vote) {
    if (before) await redis.hIncrBy(`dish:${dish}`, before, -1);
    if (vote) { await redis.hSet(`votes:${dish}`, { [user]: vote }); await redis.hIncrBy(`dish:${dish}`, vote, 1); }
    else await redis.hDel(`votes:${dish}`, [user]);
  }
  send(res, 200, await dishStats(dish));
}

async function postResult(req, res, user) {
  const b = await readBody(req);
  if (!b || !IDS.has(b.dish)) return fail(res, 400, "unknown dish");
  const { dish, guesses } = b;
  if (!Array.isArray(guesses) || guesses.length < 1 || guesses.length > 5) return fail(res, 400, "bad guesses");
  const pins = [];
  for (const g of guesses) {
    const km = g && Number.isFinite(g.km) ? Math.round(g.km) : -1;
    const cc = g && g.cc != null ? String(g.cc) : "";
    if (km < 0 || km > MAX_KM || (cc && !CC.test(cc))) return fail(res, 400, "bad guess");
    pins.push({ km, cc });
  }
  const solved = b.solved === true;
  if (!solved && pins.length !== 5) return fail(res, 400, "unfinished");
  // Only the first finish per player and dish counts.
  if (!(await redis.hGet(`done:${dish}`, user))) {
    await redis.hSet(`done:${dish}`, { [user]: "1" });
    await redis.hIncrBy(`dish:${dish}`, "plays", 1);
    if (solved) {
      await redis.hIncrBy(`dish:${dish}`, "solved", 1);
      await redis.hIncrBy(`dish:${dish}`, "won" + pins.length, 1);
      await addSolver(dish, user).catch((e) => console.warn("solver", e && e.message));
    }
    for (let i = 0; i < pins.length; i++) await redis.hIncrBy(`pins:${dish}`, `${i + 1}|${pins[i].cc}|${Math.floor(pins[i].km / 100) * 100}`, 1);
  }
  send(res, 200, await dishStats(dish));
}

// solvers:<dish>  the snoovatars of the last few players who found the hometown, newest first,
// for the row of faces on the feed card. Only the picture is kept, never the name.
const SOLVER_FACES = 6;
async function addSolver(dish, user) {
  const url = await avatarOf(user);
  if (!url) return;
  let list = [];
  try { list = JSON.parse((await redis.get(`solvers:${dish}`)) || "[]"); } catch { list = []; }
  list = [{ u: user, a: url }, ...list.filter((x) => x.u !== user)].slice(0, SOLVER_FACES);
  await redis.set(`solvers:${dish}`, JSON.stringify(list));
}

/* ---------- The player's own progress ---------- */
// state:<userId>  the game's saved state (the same object the website keeps in localStorage)
async function getInit(res, user) {
  const day = dayNow();
  let state = null;
  if (user) { try { state = JSON.parse((await redis.get(`state:${user}`)) || "null"); } catch { state = null; } }
  // The player's snoovatar, for the figure they drag onto the map. The client also gets it from
  // its own context; this is the fallback. Players without a custom snoovatar have none.
  const avatar = user ? await avatarOf(user) : null;
  send(res, 200, { day, postDish: postDish(), loggedIn: !!user, state, avatar });
}

// The player's snoovatar. Reddit doesn't always include it with a request, so try each way in
// turn and remember the last one found (avatar:<userId>) for the times every way comes up empty.
async function avatarOf(user) {
  let url = null, from = "none";
  const tries = [
    ["context", async () => context.snoovatar],
    ["user", async () => { const u = await reddit.getCurrentUser(); return u && u.getSnoovatarUrl(); }],
    ["username", async () => { const name = context.username || (await reddit.getCurrentUsername()); return name && reddit.getSnoovatarUrl(name); }]
  ];
  for (const [name, get] of tries) {
    try { url = (await get()) || null; } catch (e) { console.warn("avatar", name, e && e.message); }
    if (url) { from = name; break; }
  }
  if (url) await redis.set(`avatar:${user}`, url);
  else { url = (await redis.get(`avatar:${user}`)) || null; if (url) from = "saved"; }
  console.log("avatar lookup", { from, found: !!url });
  return url;
}

// The game reports here whether the avatar image could be shown, so it can be read in the logs.
async function postLog(req, res) {
  const b = await readBody(req);
  if (b && b.event === "avatar") console.log("avatar in game", { source: String(b.source).slice(0, 20), loaded: b.loaded === true });
  send(res, 200, { ok: true });
}

async function postState(req, res, user) {
  const b = await readBody(req);
  const s = b && b.state;
  if (!s || typeof s !== "object" || typeof s.results !== "object") return fail(res, 400, "bad state");
  await redis.set(`state:${user}`, JSON.stringify(s));
  await refreshFlair(user, s).catch((e) => console.warn("flair", e && e.message));
  send(res, 200, { ok: true });
}

// User flair shows how far the player has got: recipes collected and the current daily streak.
// Only changed when the numbers change.
async function refreshFlair(user, s) {
  const found = Object.values(s.results || {}).filter((r) => r && r.won).length;
  const streak = Math.max(0, Math.min(9999, +((s.streak && s.streak.count) || 0)));
  if (!found) return;
  const text = `🍽 ${found} recipe${found === 1 ? "" : "s"}${streak > 1 ? ` · 🔥 ${streak}-day streak` : ""}`;
  if ((await redis.get(`flair:${user}`)) === text) return;
  const username = await reddit.getCurrentUsername();
  if (!username) return;
  await reddit.setUserFlair({ subredditName: context.subredditName, username, text, backgroundColor: "#2e231c", textColor: "light" });
  await redis.set(`flair:${user}`, text);
}

/* ---------- The small card in the feed ---------- */
async function getSplash(res, user) {
  const day = dayNow(), today = dishOfDay(day);
  const pd = postDish(), idx = pd != null && pd <= today ? pd : today;
  const d = DISHES[idx];
  let mine = null;
  if (user) {
    try {
      const s = JSON.parse((await redis.get(`state:${user}`)) || "null");
      const r = s && s.results && s.results[d.id];
      if (r) mine = { done: !!r.done, won: !!r.won, pins: (r.guesses || []).length };
      if (s && s.streak) mine = { ...(mine || {}), streak: s.streak.count || 0 };
    } catch { /* show the card without the player's line */ }
  }
  const plays = +((await redis.hGet(`dish:${d.id}`, "plays")) || 0);
  const solved = +((await redis.hGet(`dish:${d.id}`, "solved")) || 0);
  let faces = [];
  try { faces = JSON.parse((await redis.get(`solvers:${d.id}`)) || "[]").map((x) => x.a); } catch { faces = []; }
  send(res, 200, { no: idx + 1, today: idx === today, date: dateOfDay(idx), id: d.id, course: d.course, photo: `dishes/${d.id}.jpg`, credit: d.credit, plays, solved, faces, mine });
}

/* ---------- Comment your result ---------- */
// The result text the game builds: "Mapetite · Dish No. 12 · 3/5" then one emoji line per pin.
const SHARE = /^Mapetite · Dish No\. \d{1,4} · [1-5X]\/5(\n📍[^\n]{1,120}){1,5}$/u;
async function postComment(req, res, user) {
  const b = await readBody(req);
  const text = b && typeof b.text === "string" ? b.text.trim() : "";
  if (!SHARE.test(text) || !context.postId) return fail(res, 400, "bad result");
  // Each pin on its own line in Markdown, with the spoiler-free result only.
  const body = text.split("\n").join("  \n");
  try {
    await reddit.submitComment({ id: context.postId, text: body, runAs: "USER" });
    send(res, 200, { ok: true });
  } catch (e) {
    console.warn("comment", e && e.message);
    fail(res, 502, "comment failed");
  }
}

/* ---------- Daily posts ---------- */
// One post per day; post:day:<n> remembers the post made for day n so it is never made twice.
async function makeDailyPost(force) {
  const day = dayNow(), idx = dishOfDay(day);
  const key = `post:day:${day}`;
  const existing = await redis.get(key);
  if (existing && !force) return existing;
  const post = await reddit.submitCustomPost({
    subredditName: context.subredditName,
    title: `Dish No. ${idx + 1} · ${dateOfDay(day)}: where was this dish born?`,
    entry: "default",
    postData: { dish: idx, day },
    textFallback: { text: "Today's Mapetite dish: guess where it was born. Open this post in the Reddit app or on new Reddit to play." }
  });
  await redis.set(key, post.id);
  return post.id;
}

async function internal(req, res, path) {
  console.log("internal", path);
  // On install, reply straight away; the first post comes from the mod menu or the next daily run.
  if (path === "/internal/on/app/install") return send(res, 200, {});
  if (path === "/internal/scheduler/daily-post") { await makeDailyPost(false); return send(res, 200, { status: "ok" }); }
  if (path === "/internal/menu/new-post") {
    try {
      const id = await makeDailyPost(true);
      return send(res, 200, { navigateTo: `https://www.reddit.com/r/${context.subredditName}/comments/${id.replace(/^t3_/, "")}` });
    } catch (e) {
      console.error("new post", e && e.message);
      return send(res, 200, { showToast: "Could not create the post. Try again in a moment." });
    }
  }
  fail(res, 404, "not found");
}

/* ---------- Routes ---------- */
async function onReq(req, res) {
  const url = new URL(req.url || "/", "http://local");
  const path = url.pathname, user = context.userId || null;
  try {
    if (path.startsWith("/internal/")) return await internal(req, res, path);
    if (path === "/api/init" && req.method === "GET") return await getInit(res, user);
    if (path === "/api/splash" && req.method === "GET") return await getSplash(res, user);
    if (path === "/api/log" && req.method === "POST") return await postLog(req, res);
    const stats = path.match(/^\/api\/dish\/([^/]+)\/stats$/);
    if (stats && req.method === "GET") return IDS.has(stats[1]) ? send(res, 200, await dishStats(stats[1])) : fail(res, 404, "unknown dish");
    const route = { "/api/state": postState, "/api/vote": postVote, "/api/result": postResult, "/api/comment": postComment }[path];
    if (!route) return fail(res, 404, "not found");
    if (req.method !== "POST") return fail(res, 405, "method");
    if (!user) return fail(res, 401, "log in to save");
    return await route(req, res, user);
  } catch (e) {
    console.error("api error", path, e && e.stack);
    if (!res.headersSent) fail(res, 500, "server error");
  }
}

const server = createServer(onReq);
server.on("error", (err) => console.error(`server error; ${err.stack}`));
server.listen(getServerPort());
