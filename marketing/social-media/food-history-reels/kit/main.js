import { THREE, loadCast, clamp, mix, ss, out, back, tick, rng } from './lib.js';
import { T, BAR, BEAT, HITS, CAPS, DUR, isLoud } from '@score';
const q = new URLSearchParams(location.search), S = +(q.get('scale') || 1), W = Math.round(1080 * S), H = Math.round(1920 * S), G = +(q.get('gl') || .6667);
const cv = document.getElementById('out'), x = cv.getContext('2d', { willReadFrequently: true }); cv.width = W; cv.height = H;
const R = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); R.setPixelRatio(1); R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap; R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.15; R.setClearColor(0);
const small = new OffscreenCanvas(W >> 2, H >> 2), sx = small.getContext('2d'), tmp = new OffscreenCanvas(W, H), tx = tmp.getContext('2d');
const grain = [0, 1, 2, 3].map(k => { const c = new OffscreenCanvas(270, 480), g = c.getContext('2d'), d = g.createImageData(270, 480), r = rng(k + 1); for (let i = 0; i < d.data.length; i += 4) { const v = r() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; } g.putImageData(d, 0, 0); return c; });
export const kick = t => { let s = 0, z = 0, f = 0, c = 0; for (const [h, a, b, d, e] of HITS) { const u = t - h; if (u < -.0001 || u > .9) continue; s += a * Math.exp(-u * 7); z += b * Math.exp(-u * 6); f = Math.max(f, d * Math.exp(-u * 13)); c += e * Math.exp(-u * 8); } return { s, z, f, c }; };
let shots, cur = null;
const free = s => s.scene.traverse(o => { o.geometry?.dispose(); o.material?.dispose?.(); o.dispose?.(); });
function get(i) { if (cur?.i === i) return cur; if (cur) { cur.views.forEach(v => free(v)); R.renderLists.dispose(); } const def = shots[i], v = def.init(); cur = { i, def, views: Array.isArray(v) ? v : [v] }; return cur; }
function draw3d(view, u, t, k, w, h) { R.setSize(Math.round(w * G), Math.round(h * G), false); view.cam.aspect = w / h; view.cam.clearViewOffset(); if (view.freeze) t = Math.min(t, view.freeze); view.update(u, t); tick(view.scene, t); view.scene.traverse(o => o.tick?.(t)); view.cam.zoom = 1 + k.z; view.cam.updateProjectionMatrix(); const n = Math.sin(t * 83) * .6 + Math.sin(t * 47) * .4, m = Math.cos(t * 71) * .6 + Math.sin(t * 59 + 1) * .4; view.cam.rotateZ(n * k.s * .012); view.cam.rotateX(m * k.s * .011); view.cam.rotateY(n * k.s * .008); view.scene.updateMatrixWorld(); R.render(view.scene, view.cam); }
function text(str, cx, y, size, col, u, o = {}) { // slam in: over-scale, settle, slight skew
  if (u < 0) return; const e = clamp(u / .13), s = mix(1.55, 1, out(e)); x.save(); x.translate(cx, y); x.scale(s, s); x.globalAlpha = clamp(u / .05) * (o.a ?? 1); x.font = o.font || `${size}px Anton`; x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.letterSpacing = (o.ls ?? .5) + 'px'; x.lineJoin = 'round';
  x.shadowColor = 'rgba(0,0,0,.85)'; x.shadowBlur = size * .22; x.shadowOffsetY = size * .05; x.strokeStyle = 'rgba(4,8,8,.9)'; x.lineWidth = size * .1; x.strokeText(str, 0, 0); x.shadowColor = o.glow || 'transparent'; x.shadowBlur = o.glow ? size * .35 : 0; x.shadowOffsetY = 0; x.fillStyle = col; x.fillText(str, 0, 0); x.restore(); }
function captions(t) { for (const c of CAPS) { if (t < c.a - 1e-4 || t >= c.b - 1e-4) continue; const base = (c.y ?? .665) * 1920; let y = base; x.save(); x.scale(S, S);
    if (c.tag) text(c.tag.toUpperCase(), 540, y - 122, 38, '#d9e2df', t - c.a + 1, { font: '600 40px BC', ls: 2 });
    c.l.forEach(([s, at, hot], i) => { const S0 = s.toUpperCase(); x.font = '100px Anton'; let size = hot ? 124 : 100; const w = x.measureText(S0).width / 100; if (c.y === .5) size *= .88; size = Math.min(size, 850 / w); if (c.y === .5) y = 960 + (i ? 118 : -14); else y = base + i * (c.l.length > 2 ? 118 : 132); text(S0, 540, y, size, hot ? '#ffb02e' : '#fbf7ec', t - at, { glow: hot ? 'rgba(255,110,10,.55)' : null }); });
    x.restore(); } }
window.renderAt = t => {
  let i = shots.findIndex(s => t < s.b - 1e-4); if (i < 0) i = shots.length - 1; const c = get(i), u = clamp((t - c.def.a) / (c.def.b - c.def.a)), k = kick(t);
  x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1; x.filter = 'none'; x.fillStyle = '#000'; x.fillRect(0, 0, W, H); x.imageSmoothingQuality = 'high';
  if (c.views.length == 2) { const h = Math.round(H * .43); draw3d(c.views[0], u, t, k, W, h); x.drawImage(R.domElement, 0, 0, W, h); draw3d(c.views[1], u, t, k, W, h); x.drawImage(R.domElement, 0, H - h, W, h); }
  else { const f = t / BEAT + 1e-4, since = (f - Math.floor(f)) * BEAT, n = isLoud(t) && c.def.blur !== 0 && since > .01 && since < .2 && c.views[0].stepped ? 6 : 1; // shutter blur while the camera is snapping
    for (let j = 0; j < n; j++) { const tt = t - j / n / 55; draw3d(c.views[0], u, tt, k, W, H); x.globalAlpha = 1 / (j + 1); x.drawImage(R.domElement, 0, 0, W, H); } x.globalAlpha = 1; }
  if (isLoud(t)) { const f = t / BEAT + 1e-4, e = .2 * Math.exp(-(f - Math.floor(f)) * BEAT * 9); if (e > .01) { x.globalCompositeOperation = 'color-dodge'; x.fillStyle = `rgba(150,150,140,${e})`; x.fillRect(0, 0, W, H); x.globalCompositeOperation = 'source-over'; } }
  // bloom
  sx.filter = 'brightness(.95) contrast(2.3) blur(' + 5 * S + 'px)'; sx.globalCompositeOperation = 'copy'; sx.drawImage(cv, 0, 0, small.width, small.height); x.globalCompositeOperation = 'screen'; x.globalAlpha = c.def.bloom ?? .55; x.drawImage(small, 0, 0, W, H); sx.filter = 'blur(' + 16 * S + 'px)'; sx.drawImage(small, 0, 0); x.globalAlpha = (c.def.bloom ?? .55) * .6; x.drawImage(small, 0, 0, W, H);
  // colour split on hits
  if (k.c > .04) { const d = k.c * 11 * S; tx.globalCompositeOperation = 'copy'; tx.drawImage(cv, 0, 0); tx.globalCompositeOperation = 'multiply'; tx.fillStyle = '#f00'; tx.fillRect(0, 0, W, H); x.globalAlpha = .55 * clamp(k.c); x.globalCompositeOperation = 'lighten'; x.drawImage(tmp, d, 0); x.globalAlpha = 1; }
  // grade, vignette, grain
  x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; const g = x.createRadialGradient(W / 2, H * .45, H * .2, W / 2, H * .47, H * .68); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,4,6,${c.def.vig ?? .72})`); x.fillStyle = g; x.fillRect(0, 0, W, H); x.globalCompositeOperation = 'overlay'; x.globalAlpha = c.def.grain ?? .075; const f = Math.round(t * 30); x.drawImage(grain[f & 3], 0, 0, W, H); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
  if (c.def.over) c.def.over(x, u, t, { W, H, S, text, back, out, clamp, mix, ss });
  if (k.f > .01) { x.fillStyle = `rgba(255,244,224,${k.f})`; x.fillRect(0, 0, W, H); }
  captions(t); return 1;
};
window.frame = (t, ql = .94) => { renderAt(t); return cv.toDataURL('image/jpeg', ql); };
await loadCast(`./${q.get('story')}/`); await Promise.all(['100px Anton', '600 38px BC', '100px Fell'].map(f => document.fonts.load(f)));
const mod = await import(q.get('cover') ? '@cover' : '@shots'); shots = await mod.default(); window.DUR = DUR; window.ready = 1;
