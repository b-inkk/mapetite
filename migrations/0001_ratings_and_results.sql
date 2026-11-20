-- Mapetite's first server-side data: Tasty/Bleh votes and finished-dish results.
-- No IP addresses, names, emails or map coordinates are stored anywhere in here.
-- pid is the random id the player's browser made (crypto.randomUUID); it links to nothing else.
-- Rows older than 12 months are folded into the *_totals tables (no pid) by the daily cron
-- in src/worker.js, then deleted.

-- One Tasty/Bleh vote per player per dish. Changing it overwrites the row; taking it back deletes it.
CREATE TABLE votes (
  pid  TEXT NOT NULL,
  dish TEXT NOT NULL,
  vote TEXT NOT NULL CHECK (vote IN ('tasty', 'bleh')),
  day  TEXT NOT NULL,                 -- date of the latest change, YYYY-MM-DD (UTC)
  PRIMARY KEY (pid, dish)
);
CREATE INDEX votes_dish ON votes (dish);
CREATE INDEX votes_day ON votes (day);

-- The first time a player finishes a dish. Later replays are not stored.
CREATE TABLE results (
  pid    TEXT NOT NULL,
  dish   TEXT NOT NULL,
  day    TEXT NOT NULL,               -- date finished, YYYY-MM-DD (UTC)
  daily  INTEGER NOT NULL,            -- 1 = played on the dish's own day, 0 = from the cookbook later
  solved INTEGER NOT NULL,            -- 1 = found the hometown
  pins   INTEGER NOT NULL CHECK (pins BETWEEN 1 AND 5),
  PRIMARY KEY (pid, dish)
);
CREATE INDEX results_dish ON results (dish);
CREATE INDEX results_day ON results (day);

-- Each pin of a stored result: which country it landed in and how far from the hometown.
CREATE TABLE guesses (
  pid  TEXT NOT NULL,
  dish TEXT NOT NULL,
  n    INTEGER NOT NULL CHECK (n BETWEEN 1 AND 5),   -- pin number
  cc   TEXT,                          -- country code of the map's borders (ISO numeric), NULL = open water
  km   INTEGER NOT NULL,              -- whole kilometres from the hometown
  PRIMARY KEY (pid, dish, n)
);

-- What is left of rows older than 12 months: per-dish counts only.
CREATE TABLE dish_totals (
  dish   TEXT PRIMARY KEY,
  tasty  INTEGER NOT NULL DEFAULT 0,
  bleh   INTEGER NOT NULL DEFAULT 0,
  plays  INTEGER NOT NULL DEFAULT 0,
  solved INTEGER NOT NULL DEFAULT 0,
  won1 INTEGER NOT NULL DEFAULT 0, won2 INTEGER NOT NULL DEFAULT 0, won3 INTEGER NOT NULL DEFAULT 0,
  won4 INTEGER NOT NULL DEFAULT 0, won5 INTEGER NOT NULL DEFAULT 0
);
-- Old pins, counted by dish, pin number, country and 100 km band.
CREATE TABLE guess_totals (
  dish  TEXT NOT NULL,
  n     INTEGER NOT NULL,
  cc    TEXT NOT NULL,                -- '' = open water
  band  INTEGER NOT NULL,             -- km rounded down to the nearest 100
  count INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (dish, n, cc, band)
);
