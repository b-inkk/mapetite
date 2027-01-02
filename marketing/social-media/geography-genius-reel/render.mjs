// node render.mjs stills 0 1.2 5 ...      -> out/stills/*.png
// node render.mjs sheet 0 42 30 6         -> out/sheet.png (30 frames, 6 across)
// node render.mjs video [workers]         -> out/video.mp4 (silent)
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { spawn, execFileSync } from 'node:child_process'; import { createRequire } from 'node:module';
const require = createRequire(import.meta.url); const { chromium } = require('playwright'); const S = { DURATION: 34, FPS: 30 };
const here = path.dirname(new URL(import.meta.url).pathname), repo = path.resolve(here, '../../..'), out = path.join(here, 'out'); fs.mkdirSync(path.join(out, 'stills'), { recursive: true });
const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.woff2': 'font/woff2' };
const srv = http.createServer((q, r) => { const f = path.join(repo, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(repo) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
await new Promise((d) => srv.listen(0, '127.0.0.1', d)); const url = `http://127.0.0.1:${srv.address().port}/${path.relative(repo, here)}/src/index.html`;
const browser = await chromium.launch(); const page = async () => { const p = await browser.newPage(); p.on('pageerror', (e) => console.error('PAGE', e.message)); await p.goto(url); await p.evaluate(() => window.BOOT); const e = await p.evaluate(() => window.ERR); if (e) throw new Error(e); return p; };
const [mode, ...a] = process.argv.slice(2);
if (mode === 'stills' || mode === 'sheet') {
  const p = await page(); let ts = a.map(Number), cols = 6; if (mode === 'sheet') { const [t0, t1, n, k] = ts; cols = k || 6; ts = Array.from({ length: n }, (_, i) => t0 + ((t1 - t0) * (i + 0.5)) / n); fs.rmSync(path.join(out, 'sheet'), { recursive: true, force: true }); fs.mkdirSync(path.join(out, 'sheet')); }
  let i = 0; for (const t of ts) { const b = Buffer.from(await p.evaluate((t) => window.renderAt(t, 'image/png'), t), 'base64'); fs.writeFileSync(mode === 'sheet' ? path.join(out, 'sheet', `${String(i++).padStart(3, '0')}.png`) : path.join(out, 'stills', `${t.toFixed(2)}.png`), b); }
  if (mode === 'sheet') execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', path.join(out, 'sheet/%03d.png'), '-vf', `scale=324:-1,tile=${cols}x${Math.ceil(ts.length / cols)}:padding=6`, '-frames:v', '1', path.join(out, 'sheet.png')]);
} else if (mode === 'video') {
  const N = Math.round(S.DURATION * S.FPS), n = Number(a[0]) || 4, buf = new Map(); let next = 0, wr = 0, wake = () => {};
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(S.FPS), '-c:v', 'mjpeg', '-i', '-', '-vf', 'scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p', '-c:v', 'libx264', '-preset', 'slow', '-crf', '21', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', path.join(out, 'video.mp4')], { stdio: ['pipe', 'inherit', 'inherit'] });
  const work = async () => { const p = await page(); while (next < N) { const f = next++; while (f > wr + 60) await new Promise((r) => setTimeout(r, 30)); buf.set(f, Buffer.from(await p.evaluate((t) => window.renderAt(t), f / S.FPS), 'base64')); wake(); } };
  const all = Promise.all(Array.from({ length: n }, work)); all.catch((e) => { console.error(e); process.exit(1); });
  while (wr < N) { if (!buf.has(wr)) { await new Promise((r) => (wake = r)); continue; } const b = buf.get(wr); buf.delete(wr++); if (!ff.stdin.write(b)) await new Promise((r) => ff.stdin.once('drain', r)); if (wr % 150 === 0) console.log(wr, '/', N); }
  ff.stdin.end(); const code = await new Promise((r) => ff.on('close', r)); if (code) process.exit(code); console.log('video done', N, 'frames');
}
await browser.close(); srv.close();
