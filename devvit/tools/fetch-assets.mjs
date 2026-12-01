// One-off: copies the things the website loads from other sites into devvit/assets/, because a
// Reddit post can only load files from inside the app. Run again only when fonts or dishes change:
//   node tools/fetch-assets.mjs
// - fonts/: the Google Fonts the site uses (Latin subset only) and a fonts.css pointing at them
// - dishes/<id>.jpg: each dish photo, from the Wikimedia URL in ../public/data.js
import { mkdir, writeFile, access } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { loadDishes } from "./dishes.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "assets");
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36";
const exists = (p) => access(p).then(() => true, () => false);

async function get(url, as = "buffer") {
  for (let attempt = 1; ; attempt++) {
    const r = await fetch(url, { headers: { "user-agent": url.includes("wikimedia") ? "MapetiteAssetFetcher/1.0 (one-off photo copy)" : UA } });
    if (r.ok) return as === "text" ? r.text() : Buffer.from(await r.arrayBuffer());
    if (attempt >= 6 || (r.status !== 429 && r.status < 500)) throw new Error(`${r.status} ${url}`);
    await new Promise((res) => setTimeout(res, (+r.headers.get("retry-after") || 5) * 1000 * attempt));
  }
}

async function fonts() {
  const css = await get("https://fonts.googleapis.com/css2?family=Courier+Prime:ital,wght@0,400;0,700;1,400&family=Homemade+Apple&family=IM+Fell+English:ital@0;1&family=IM+Fell+English+SC&family=PT+Sans:wght@400;700&display=swap", "text");
  await mkdir(join(out, "fonts"), { recursive: true });
  // Keep only the Latin blocks; the game's text is English.
  const blocks = css.split(/(?=\/\* [a-z-]+ \*\/)/).filter((b) => b.startsWith("/* latin */"));
  let local = "/* Self-hosted copies of the Google Fonts the site uses (Latin subset). SIL Open Font License / Apache 2.0. */\n";
  for (const b of blocks) {
    const url = b.match(/url\((https:[^)]+\.woff2)\)/)[1];
    const fam = b.match(/font-family: '([^']+)'/)[1].replace(/\s+/g, "");
    const style = b.match(/font-style: (\w+)/)[1], weight = b.match(/font-weight: (\d+)/)[1];
    const file = `${fam}-${weight}${style === "italic" ? "i" : ""}.woff2`;
    await writeFile(join(out, "fonts", file), await get(url));
    local += b.replace(/\/\* latin \*\/\n?/, "").replace(url, file);
  }
  await writeFile(join(out, "fonts", "fonts.css"), local);
  console.log(`fonts: ${blocks.length} files`);
}

async function photos() {
  await mkdir(join(out, "dishes"), { recursive: true });
  let n = 0;
  for (const d of loadDishes()) {
    const file = join(out, "dishes", d.id + ".jpg");
    if (await exists(file)) continue;
    await writeFile(file, await get(d.image.url));
    n++;
    await new Promise((res) => setTimeout(res, 1500)); // be gentle with Wikimedia
  }
  console.log(`photos: ${n} downloaded`);
}

await fonts();
await photos();
