// The small card shown in the feed: today's mystery dish photo, its number and date, and one
// button that opens the full game. Kept tiny so it shows at once; the map loads only on Play.
import { requestExpandedMode } from "@devvit/web/client";

const $ = (s) => document.querySelector(s);
const fmt = (n) => Math.round(n).toLocaleString("en-US");

$("#play").addEventListener("click", (e) => requestExpandedMode(e, "game"));

fetch("/api/splash").then((r) => (r.ok ? r.json() : null)).then((s) => {
  if (!s) return;
  $("#photo").src = s.photo;
  $("#credit").textContent = s.credit || "";
  $("#kicker").textContent = `Dish No. ${s.no} · ${s.date}`;
  $("#course").textContent = s.course;
  const m = s.mine;
  let line = s.plays ? `${fmt(s.plays)} cook${s.plays === 1 ? "" : "s"} have played this dish` : "Be the first to find its hometown";
  if (m && m.done) line = m.won ? `You found it in ${m.pins} pin${m.pins === 1 ? "" : "s"}` : "Still hungry: you were out of pins";
  else if (m && m.pins) line = `${m.pins} of 5 pins used · carry on`;
  if (m && m.streak > 1) line += ` · 🔥 ${m.streak}-day streak`;
  $("#status").textContent = line;
  $("#play").textContent = m && m.done ? "Open the cookbook" : m && m.pins ? "Keep guessing" : "Play";
  document.body.classList.add("ready");
}).catch(() => {});
