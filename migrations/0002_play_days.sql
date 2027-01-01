-- Who played on which day, so new and active players can be counted (the private page at /players).
-- One row per player id per day, written when that day's first pin is dropped. No dish, no pin.
-- day is the player's own calendar date, the one the daily dish goes by.
CREATE TABLE play_days (
  pid   TEXT NOT NULL,
  day   TEXT NOT NULL,                -- YYYY-MM-DD
  fresh INTEGER NOT NULL,             -- 1 = the first day this id ever played
  PRIMARY KEY (pid, day)
);
CREATE INDEX play_days_day ON play_days (day);

-- What is left of play_days rows older than 12 months: two counts per day, no player id.
CREATE TABLE day_totals (
  day    TEXT PRIMARY KEY,
  active INTEGER NOT NULL DEFAULT 0,
  fresh  INTEGER NOT NULL DEFAULT 0
);

-- Days before this table existed are filled in from finished dishes (UTC dates), so players who
-- started a dish and gave up are missing from them.
INSERT OR IGNORE INTO play_days (pid, day, fresh)
  SELECT r.pid, r.day, r.day = (SELECT MIN(day) FROM results WHERE pid = r.pid)
  FROM results r GROUP BY r.pid, r.day;
