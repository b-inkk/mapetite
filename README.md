# Mapetite

![Mapetite: every recipe starts somewhere](public/brand/share.jpg)

A daily geography game about food. Each day there is one mystery dish, and you have five pins to
find the town it was born in.

**Play it at [mapetite.fun](https://mapetite.fun).** It's free and there is no account.

## How to play

1. Look at the dish and drop a pin on the map where you think it comes from.
2. Each pin tells you how far away you are. Each miss adds another recipe hint.
3. Find the hometown to win the recipe and add it to your cookbook.

You can play past dishes from the cookbook at any time.

## Run it locally

You need Python 3. There is nothing to install or build.

```bash
python3 tools/serve.py
```

Then open <http://localhost:8000>. Votes and crowd numbers don't work locally, but the game does.
Add `?profile=test` to the address to play with a separate save.

## What's in here

| Path | What it is |
| --- | --- |
| `public/` | The whole site, in plain HTML, CSS and JavaScript |
| `public/app.js` | The game |
| `public/data.js` | The dishes, in the order they come out |
| `public/map/` | Map data, made by `tools/build-map.mjs`, then `tools/build-fill.mjs` |
| `src/worker.js` | The small Cloudflare Worker behind votes and crowd numbers |
| `migrations/` | The database tables the Worker uses |
| `public/players.html` | New and active players per day, at mapetite.fun/players (needs the owner's key) |
| `new-dishes.md` | Sources for the dishes' origin stories |
| `marketing/` | Videos, post text and where to post them (not part of the site) |

## Add a dish

Add it to the end of the list in `public/data.js`, in the same format as the others. One dish comes
out per day in list order, so don't reorder the ones already there.

## Reddit version

A version that runs inside Reddit, made for a Reddit hackathon, is on the
[`devvit-port`](https://github.com/b-inkk/mapetite/tree/devvit-port) branch.

## Credits and privacy

Map data, libraries and their licences are listed in [CREDITS.md](CREDITS.md). Dish photos come from
Wikimedia Commons and are credited in the game. What the game stores is explained in the
[privacy policy](https://mapetite.fun/privacy.html).
