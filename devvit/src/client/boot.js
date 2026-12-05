// Runs first in the full-size game view. Asks the server for today's dish number and the
// player's saved progress, hands both to the game (window.MAPETITE, read by app.js), then
// loads the website's own scripts in order.
import { canRunAsUser, context, showShareSheet } from "@devvit/web/client";

const KEY = "miseenmap.v2"; // the key app.js keeps progress under

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = src; s.onload = resolve; s.onerror = () => reject(new Error(src));
    document.body.appendChild(s);
  });
}

// Progress goes to the server a moment after the last change, and once more if the view closes.
let pending = null, timer = null;
function pushState() {
  clearTimeout(timer); timer = null;
  if (!pending) return;
  const body = JSON.stringify({ state: pending });
  pending = null;
  fetch("/api/state", { method: "POST", headers: { "content-type": "application/json" }, body, keepalive: true }).catch(() => {});
}
addEventListener("pagehide", pushState);
document.addEventListener("visibilitychange", () => { if (document.hidden) pushState(); });

async function onShare(text, dish, toast, event) {
  // Post the result under this post as the player. If Reddit won't (no permission yet, or
  // logged out), fall back to the share sheet, which copies it on desktop.
  try {
    if (event && !(await canRunAsUser(event))) throw new Error("no permission");
    const r = await fetch("/api/comment", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ text, dish }) });
    if (!r.ok) throw new Error(String(r.status));
    toast("Result posted as a comment");
  } catch {
    try { await showShareSheet({ title: "My Mapetite result", text }); } catch { toast("Could not share right now"); }
  }
}

async function start() {
  let init = {};
  try { const r = await fetch("/api/init"); if (r.ok) init = await r.json(); } catch { /* play offline */ }
  // The account's saved progress wins; a logged-out player keeps whatever this device has.
  if (init.state) { try { localStorage.setItem(KEY, JSON.stringify(init.state)); } catch {} }
  window.MAPETITE = {
    reddit: true,
    // The player's snoovatar is the figure they drag onto the map (app.js falls back to the pin).
    avatar: (() => { try { return context.snoovatar || null; } catch { return null; } })() || init.avatar || new URLSearchParams(location.search).get("avatar"),
    day: Number.isInteger(init.day) ? init.day : undefined,
    postDish: Number.isInteger(init.postDish) ? init.postDish : undefined,
    onSave: init.loggedIn ? (state) => { pending = state; clearTimeout(timer); timer = setTimeout(pushState, 800); } : null,
    onShare
  };
  // Shows in the playtest terminal: which avatar (if any) the figure will use, and whether it loads.
  const av = window.MAPETITE.avatar;
  console.log("[mapetite] avatar", { fromContext: (() => { try { return context.snoovatar || null; } catch { return "error"; } })(), fromServer: init.avatar || null, using: av || "pin" });
  // Tell the server (it logs it) whether the image could be shown, to tell a missing avatar from a blocked one.
  const report = (loaded) => fetch("/api/log", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ event: "avatar", source: av ? (av === init.avatar ? "server" : "context") : "none", loaded }) }).catch(() => {});
  if (av) { const probe = new Image(); probe.onload = () => report(true); probe.onerror = () => report(false); probe.src = av; }
  else report(false);
  for (const src of ["geo.js", "data.js", "dishes-local.js", "ownmap.js", "app.js"]) await loadScript(src);
  // A player whose progress was only on this device gets it saved to their account.
  if (init.loggedIn && !init.state) { try { const s = JSON.parse(localStorage.getItem(KEY)); if (s) { pending = s; pushState(); } } catch {} }
}

start();
