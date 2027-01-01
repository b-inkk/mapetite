"""Sculpts the cast as signed-distance shapes and writes skinned meshes to assets/cast.json + cast.bin.
Figures face +z, y is up, +x is the figure's left. Units are metres."""
import json, sys
import numpy as np
from skimage.measure import marching_cubes
V = lambda *a: np.array(a, float)
def ln(v): return np.sqrt((v ** 2).sum(-1))
def sph(p, c, r): return ln(p - c) - r
def ell(p, c, r):
    r = np.asarray(r, float); q = (p - c) / r; k = ln(q); k2 = ln(q / r); return k * (k - 1) / np.maximum(k2, 1e-6)
def cap(p, a, b, ra, rb=None):
    rb = ra if rb is None else rb; ab = b - a; h = np.clip(((p - a) @ ab) / (ab @ ab), 0, 1); return ln(p - a - h[..., None] * ab) - (ra + (rb - ra) * h)
def smin(a, b, k):
    h = np.clip(.5 + .5 * (b - a) / k, 0, 1); return b * (1 - h) + a * h - k * h * (1 - h)
class Clay:
    def __init__(s, lo, hi, step):
        s.lo, s.step = np.array(lo, float), step
        ax = [np.arange(l, h, step) for l, h in zip(lo, hi)]
        s.p = np.stack(np.meshgrid(*ax, indexing='ij'), -1).astype(np.float32); s.d = np.full(s.p.shape[:3], 9., np.float32); s.best = s.d.copy(); s.col = np.zeros(s.p.shape, np.float32)
    def add(s, d, col, k=.02):
        d = d.astype(np.float32); m = d < s.best; s.best[m] = d[m]; s.col[m] = col; s.d = smin(s.d, d, k) if k else np.minimum(s.d, d)
    def cut(s, d, k=.01): s.d = -smin(-s.d, d.astype(np.float32), k)
    def paint(s, m, col): s.col[m] = col
    def mesh(s):
        v, f, n, _ = marching_cubes(s.d, 0, spacing=(s.step,) * 3); i = np.clip(np.round(v / s.step).astype(int), 0, np.array(s.d.shape) - 1)
        c = s.col[i[:, 0], i[:, 1], i[:, 2]]
        # soften colour stair-steps
        for _ in range(1):
            acc = c.copy(); w = np.ones(len(c))
            for a, b in ((0, 1), (1, 2), (2, 0)):
                np.add.at(acc, f[:, a], c[f[:, b]]); np.add.at(w, f[:, a], 1); np.add.at(acc, f[:, b], c[f[:, a]]); np.add.at(w, f[:, b], 1)
            c = acc / w[:, None]
        return v + s.lo, f, c
def hexc(h): return (np.array([int(h[i:i + 2], 16) for i in (0, 2, 4)]) / 255.) ** 2.2

J = dict(pelvis=V(0, .93, 0), spine=V(0, 1.08, 0), chest=V(0, 1.24, 0), neck=V(0, 1.46, -.01), head=V(0, 1.535, .0),
         upL=V(.175, 1.405, -.01), loL=V(.335, 1.185, -.01), haL=V(.475, .985, .01), thL=V(.095, .9, 0), shL=V(.105, .5, .01), ftL=V(.11, .085, -.01))
for k in list(J):
    if k.endswith('L'): J[k[:-1] + 'R'] = J[k] * V(-1, 1, 1)
PAR = dict(pelvis=None, spine='pelvis', chest='spine', neck='chest', head='neck')
for s in 'LR': PAR.update({'up' + s: 'chest', 'lo' + s: 'up' + s, 'ha' + s: 'lo' + s, 'th' + s: 'pelvis', 'sh' + s: 'th' + s, 'ft' + s: 'sh' + s})
BN = list(PAR); SEG = dict(pelvis=(J['pelvis'], J['spine']), spine=(J['spine'], J['chest']), chest=(J['chest'], J['neck']), neck=(J['neck'], J['head']), head=(J['head'], J['head'] + V(0, .2, 0)))
for s in 'LR':
    SEG.update({'up' + s: (J['up' + s], J['lo' + s]), 'lo' + s: (J['lo' + s], J['ha' + s]), 'ha' + s: (J['ha' + s], J['ha' + s] + (J['ha' + s] - J['lo' + s]) * .5), 'th' + s: (J['th' + s], J['sh' + s]), 'sh' + s: (J['sh' + s], J['ft' + s]), 'ft' + s: (J['ft' + s], J['ft' + s] + V(0, -.03, .14))})
def skin(v, legsoft=1.):
    d = np.stack([cap(v, *SEG[b], 0.) for b in BN], 1)
    # never let one side's limb drag the other's
    for i, b in enumerate(BN):
        if b[-1] in 'LR' and b[:2] in ('up', 'lo', 'ha', 'th', 'sh', 'ft'):
            sg = 1 if b[-1] == 'L' else -1; d[:, i] += np.clip(-v[:, 0] * sg, 0, None) * 3
        if b[:2] in ('lo', 'ha'): d[:, i] += np.clip(.19 - np.abs(v[:, 0]), 0, None) * 4
        if b[:2] == 'up': d[:, i] += np.clip(.13 - np.abs(v[:, 0]), 0, None) * 4 + np.clip(1.14 - v[:, 1], 0, None) * (np.abs(v[:, 0]) < .2) * 4
    s = .035 * legsoft; w = np.exp(-(d - d.min(1, keepdims=True)) / s); o = np.argsort(-w, 1)[:, :4]; ww = np.take_along_axis(w, o, 1); return o, ww / ww.sum(1, keepdims=True)

def body(kind, C, step=.0082):
    c = Clay((-.62, -.01, -.36), (.62, 1.56, .4), step); p = c.p; x, y, z = p[..., 0], p[..., 1], p[..., 2]; sk = C['skin']
    c.add(cap(p, J['neck'] - V(0, .06, 0), J['head'], .052, .05), sk)
    for s in 'LR':
        c.add(cap(p, J['up' + s], J['lo' + s], .05, .04), sk); c.add(cap(p, J['lo' + s], J['ha' + s], .042, .028), sk)
        c.add(cap(p, J['th' + s], J['sh' + s], .08, .056), sk); c.add(cap(p, J['sh' + s] + V(0, -.03, 0), J['ft' + s], .056, .034), sk)
        f = J['ft' + s]; c.add(cap(p, f + V(0, -.045, -.03), f + V(0, -.055, .13), .036, .032), sk, .03)
    T = C['top']
    c.add(ell(p, V(0, 1.3, -.005), (.17, .2, .115)), T, .04); c.add(ell(p, V(0, 1.06, 0), (.145, .2, .105)), T, .05)
    c.add(cap(p, J['upL'] + V(-.02, 0, 0), J['upR'] + V(.02, 0, 0), .066), T, .05)
    if kind in ('town', 'cook'):
        for s in 'LR': c.add(cap(p, J['lo' + s], J['lo' + s] + (J['ha' + s] - J['lo' + s]) * (.35 if kind == 'cook' else .8), .056, .05), T, .02)
        for s in 'LR':
            e = J['up' + s] + (J['lo' + s] - J['up' + s]) * .92; c.add(cap(p, J['up' + s], e, .068, .07), T, .03)
    an = np.arctan2(x, z); dark = np.minimum(T * .45, .2)
    def skirt(y0, y1, r0, r1, n, amp, col, k=.025): h = np.clip((y0 - y) / (y0 - y1), 0, 1); Q = r0 + (r1 - r0) * h ** .85 + amp * h * np.sin(an * n + y * 5); c.add(np.maximum((np.hypot(x, z * 1.16) - Q) * .8, np.maximum(y - y0 - .02, y1 - y)), col, k)
    def belt(y0, r=.158, t=.014, h=.02, col=None): q = np.hypot(x / r, z / (r * .775)); c.add(np.maximum(np.abs(q - 1) * .12 - t, np.abs(y - y0) - h), C['strap'] if col is None else col, .008)
    if kind == 'cook':
        skirt(1.03, .16, .135, .3, 9, .012, C['bot']); belt(1.03, .152, .018, .028)
        c.add(ell(p, V(.07, 1.28, .085), (.07, .065, .05)), T, .04); c.add(ell(p, V(-.07, 1.28, .085), (.07, .065, .05)), T, .04)
        q = np.hypot(x, z * 1.16); ap = (z > .03) & (np.abs(x) < .085 + .12 * np.clip((1.0 - y) / .6, 0, 1)) & (y < 1.02) & (y > .33); c.paint(ap & (q > .1), C['apron'])
        c.paint((z > .03) & (np.abs(x) < .075) & (y > 1.05) & (y < 1.33) & (c.best > -.05), C['apron']); c.paint((z > .03) & (np.abs(np.abs(x) - .068) < .012) & (y > 1.3) & (y < 1.47) & (c.best > -.04), C['apron'])
        nk = (z > .035) & (y > 1.385) & (y < 1.5) & (np.abs(x) < .078 * np.sqrt(np.clip((y - 1.385) / .06, 0, 1))); c.paint(nk & (c.best > -.04), sk)
    if kind == 'town':
        B = C['bot']
        for s in 'LR': c.add(cap(p, J['th' + s], J['sh' + s], .084, .064), B, .03); c.add(cap(p, J['sh' + s], J['ft' + s] + V(0, .05, 0), .064, .044), B, .02); f = J['ft' + s]; c.add(cap(p, f + V(0, -.04, -.035), f + V(0, -.05, .15), .045, .038), C['strap'], .012); c.add(cap(p, f + V(0, .08, 0), f, .05, .05), C['strap'], .012)
        skirt(1.03, .62, .15, .215, 8, .01, T); belt(1.0); c.add(ell(p, V(.15, .93, .06), (.046, .058, .032)), C['strap'] * 1.6, .006)
        q = np.hypot(x, z * 1.16); c.paint((q > .15) & (np.abs(y - .655) < .009), dark)
        c.add(np.maximum(ell(p, V(0, 1.41, -.005), (.205, .1, .135)), 1.375 - y + .1 * np.abs(x)), C['hood'], .012); c.paint((np.abs(y - 1.39 - .1 * np.abs(x)) < .008) & (c.best > -.03), C['hood'] * .5)
    if kind == 'eng':
        M = C['mail']; W = C['white']; X = C['cross']
        for s in 'LR':
            c.add(cap(p, J['up' + s], J['lo' + s], .07, .062), M, .02); c.add(cap(p, J['lo' + s], J['ha' + s], .06, .047), M, .02); c.add(sph(p, J['lo' + s], .071), C['steel'], .006); c.add(sph(p, J['up' + s] + V(0, .012, 0), .09), C['steel'], .008)
            c.add(cap(p, J['th' + s], J['sh' + s], .088, .066), M, .02); c.add(cap(p, J['sh' + s], J['ft' + s], .064, .048), C['steel'] * .8, .008); c.add(sph(p, J['sh' + s] + V(0, 0, .012), .074), C['steel'], .006); f = J['ft' + s]; c.add(cap(p, f + V(0, -.04, -.035), f + V(0, -.05, .15), .046, .04), C['black'], .012)
        skirt(1.04, .58, .158, .225, 7, .009, W); c.add(ell(p, V(0, 1.27, 0), (.178, .2, .128)), W, .012); belt(1.01, .166)
        b = c.best > -.05; fr = (np.abs(z) > .028) & (y > .58) & (y < 1.47); c.paint(fr & b & (np.abs(x) < .034) & (np.linalg.norm(c.col - W, axis=-1) < .05), X); c.paint(fr & b & (np.abs(y - 1.26) < .034) & (np.linalg.norm(c.col - W, axis=-1) < .05), X)
        c.add(np.maximum(ell(p, V(0, 1.43, -.005), (.15, .085, .125)), 1.39 - y), M, .01); c.add(cap(p, V(-.17, 1.0, .02), V(-.24, .5, -.2), .017, .012), C['strap'], .004); c.add(cap(p, V(-.163, 1.1, .05), V(-.17, 1.0, .02), .013), C['steel'], .003); c.add(cap(p, V(-.115, 1.035, .06), V(-.215, 1.025, .02), .011), C['steel'], .003)
    v, f, col = c.mesh(); o, w = skin(v, 1.6 if kind == 'cook' else 1.3 if kind in ('town', 'eng') else 1.); return v, f, col, o, w

def head(kind, C, step=.0046):
    """Origin is the head joint; skull centre about +0.13. Heads are a touch large so faces read on a phone."""
    c = Clay((-.24, -.09, -.25), (.24, .42, .27), step * (.86 if kind == 'cook' else 1)); p = c.p; x, y, z = p[..., 0], p[..., 1], p[..., 2]; q = p.copy(); q[..., 0] = np.abs(x); sk = C['skin']; fem = kind == 'cook'
    c.add(ell(p, V(0, .155, -.015), (.105, .125, .122)), sk); c.add(ell(p, V(0, .075, .03), (.075 if fem else .083, .082, .085)), sk, .05)
    c.add(ell(p, V(0, .018, .073), (.032 if fem else .042, .026, .028)), sk, .035)
    c.add(ell(q, V(.055, .088, .07), (.036, .03, .032)), sk, .03)                           # cheeks
    c.add(cap(q, V(.018, .165, .1), V(.066, .168, .078), .014 if fem else .018), sk, .02)       # brow
    c.cut(ell(q, V(.041, .133, .112), (.026, .016, .02)), .014)                               # sockets
    c.paint((cap(q, V(.021, .17, .114), V(.063, .1745, .088), .0062 if fem else .0088, .003) < 0), C.get('brow', sk * .22))   # eyebrows
    wide = C.get('nose', 1.)
    c.add(cap(p, V(0, .15, .105), V(0, .093, .133), .011, .016), sk, .016); c.add(ell(q, V(.017 * wide, .087, .12), (.014, .011, .014)), sk, .012)
    c.cut(ell(q, V(.012 * wide, .078, .132), (.0055, .005, .007)), .005)
    L = C['lip']; f = C.get('lips', 1.)
    c.add(ell(p, V(0, .056, .106), (.034, .0095 * f, .017)), L, .009); c.add(ell(p, V(0, .041, .103), (.029, .0105 * f, .017)), L, .009); c.cut(ell(p, V(0, .0485, .123), (.034, .0022, .013)), .004)
    c.add(ell(q, V(.107, .118, -.012), (.014, .033, .022)), sk, .012); c.add(cap(p, V(0, .05, -.02), V(0, -.06, -.012), .056, .052), sk, .03)
    c.cut(cap(p, V(0, .066, .137), V(0, .073, .139), .0035), .004); c.cut(cap(q, V(.034, .087, .116), V(.045, .055, .1), .0025), .008)   # philtrum, smile lines
    hz = np.sin(x * 210 + 30 * y) * .0016
    def hair(H, low=.02, bangs=.205): w = np.maximum(ell(p, V(0, .165, -.03), (.121, .132, .138)) + hz, -(np.minimum(y - (bangs - .9 * np.clip(.07 - z, 0, 1)), y - low) )); w = np.maximum(w, (z - .045) * (y < bangs)); c.add(w, H, .005)
    if kind == 'cook': # linen coif with a turned-back edge, a little hair at the temples
        H = C['coif']; c.add(np.maximum(ell(p, V(0, .17, -.02), (.113, .125, .128)) + hz, np.maximum(.17 - y + .5 * np.clip(-z + .03, -1, .12), z - .09)), C['hair'], .004)
        w = np.maximum(ell(p, V(0, .185, -.04), (.13, .138, .142)) - .003 * np.sin(y * 70 + z * 50), np.maximum(z - .035 - .28 * (y - .18), .03 - y)); c.add(w, H, .005); d = z - .035 - .28 * (y - .18); c.add(np.maximum(np.abs(ell(p, V(0, .185, -.04), (.136, .144, .148))) - .008, np.abs(d + .012) - .016), H * .93, .004); c.add(ell(p, V(0, .2, -.17), (.07, .075, .05)), H, .03)
    if kind == 'town':
        st = C.get('style', 0)
        if C.get('beard'): c.add(np.maximum(ell(p, V(0, .032, .055), (.086, .082, .086)) + hz, np.maximum(y - .075 + np.clip(z - .09, 0, 1) * 1.1, -ell(p, V(0, .05, .13), (.036, .018, .05)))), C['hair'], .004)
        if st == 0: hair(C['hair'])
        if st == 1: # hood up, with its long tail
            hair(C['hair'], .06); H = C['hood']; w = np.maximum(ell(p, V(0, .15, -.035), (.142, .165, .155)), -(ell(p, V(0, .11, .13), (.098, .128, .11)))); w = np.maximum(w, -.06 - y); c.add(w, H, .008); c.add(cap(p, V(0, .25, -.14), V(.03, .1, -.24), .045, .016), H, .03)
        if st == 2: # felt cap
            hair(C['hair']); H = C['hood']; c.add(np.maximum(ell(p, V(0, .235, -.025), (.126, .08, .136)), .215 - y), H, .004); q2 = np.hypot(x / .134, (z + .025) / .146); c.add(np.maximum(np.abs(q2 - 1) * .13 - .012, np.abs(y - .222) - .016), H * .8, .004)
    if kind == 'eng':
        M = C['mail']; S = C['steel']; w = np.maximum(ell(p, V(0, .13, -.02), (.128, .165, .145)), -(ell(p, V(0, .105, .13), (.074, .098, .1)))); w = np.maximum(w, -.07 - y); c.add(w, M, .004)
        c.add(np.maximum(ell(p, V(0, .215, -.02), (.133, .128, .147)), .2 - y), S, .004); q2 = np.hypot(x, z + .02); c.add(np.maximum(np.abs(y - .208 + .28 * (q2 - .13)) - .0075, q2 - .205) * .8, S, .006); c.add(np.maximum(np.abs(x) - .008, np.abs(ell(p, V(0, .215, -.02), (.137, .133, .151))) - .004) * .9 + (y < .2) * .05, S * .8, .003)
        for k in range(12): a = k / 12 * 6.283; c.add(sph(p, V(.136 * np.sin(a), .222, -.02 + .149 * np.cos(a)), .006), S * .7, .001)
    return c.mesh()

def hand(C, grip, step=.0036):
    """Palm hangs along -y from the wrist, thumb toward +z, fingers curl toward -x (the body)."""
    c = Clay((-.09, -.21, -.07), (.05, .04, .08), step); p = c.p; sk = C['skin']
    c.add(ell(p, V(0, -.05, 0), (.02, .048, .038)), sk, .01); c.add(cap(p, V(0, .03, 0), V(0, -.02, 0), .027, .026), sk, .015)
    for i, zz in enumerate((.029, .0095, -.0095, -.028)):
        L = (.036, .041, .038, .03)[i]; a = V(-.002, -.088, zz); an = .35; pts = [a]
        for j, seg in enumerate((L, L * .72, L * .55)):
            an2 = an + j * (1.25 if grip else .38) + (.75 if grip else 0); a = a + seg * V(-np.sin(an2), -np.cos(an2), 0); pts.append(a)
        an3 = an + 2 * (1.25 if grip else .38) + (.75 if grip else 0); tipn = pts[3] + .0062 * V(np.cos(an3), -np.sin(an3), 0) * (1 if True else 1)
        for j in range(3): c.add(cap(p, pts[j], pts[j + 1], .0102 - .0008 * j, .0095 - .0008 * j), sk, .004)
        c.add(ell(p, tipn, (.0045, .0075, .006)), np.minimum(sk * 1.55 + .03, 1), .001); c.add(sph(p, pts[1] + V(.002, 0, 0), .0104), sk * .9, .004)
    t = [V(0, -.03, .03), V(-.018, -.062, .058), V(-.036, -.09, .054 if not grip else .035)]
    for j in range(2): c.add(cap(p, t[j], t[j + 1], .0125, .0105), sk, .012)
    return c.mesh()
FA, RO = hexc('cc9370'), hexc('b96f5c')
PEOPLE = {
 'cook': ('cook', dict(skin=FA, lip=hexc('ad7260'), top=hexc('b8481c'), bot=hexc('a83f18'), strap=hexc('4a2e1a'), apron=hexc('d8c9a6'), coif=hexc('c4b798'), hair=hexc('4a2a18'), brow=hexc('4a2a18'), nose=.95, lips=.78)),
 'man1': ('town', dict(skin=hexc('c98f6b'), lip=hexc('a8655a'), top=hexc('5f6b47'), bot=hexc('4a3c2c'), strap=hexc('3a2617'), hood=hexc('6b4a2c'), hair=hexc('2e1d12'), brow=hexc('2e1d12'), beard=1, style=1, nose=1.1, lips=.72)),
 'man2': ('town', dict(skin=hexc('d39a76'), lip=hexc('ad6a5c'), top=hexc('7a5a34'), bot=hexc('3c4048'), strap=hexc('3a2617'), hood=hexc('3f5560'), hair=hexc('6a4523'), brow=hexc('5a3a1e'), style=2, nose=1.1, lips=.72)),
 'kid': ('town', dict(skin=hexc('dfab88'), lip=hexc('b87066'), top=hexc('8c7b52'), bot=hexc('53483a'), strap=hexc('3a2617'), hood=hexc('7a4a30'), hair=hexc('7a5228'), brow=hexc('6a4523'), style=0, nose=.9, lips=.75)),
 'eng': ('eng', dict(skin=hexc('d4a07f'), lip=hexc('b0756a'), top=hexc('6d7276'), bot=hexc('3a3a3c'), strap=hexc('2e2118'), white=hexc('c9c2b0'), cross=hexc('a51f1a'), mail=hexc('5d6468'), steel=hexc('8f989c'), black=hexc('1b1a1c'), hair=hexc('5a4028'), brow=hexc('4a3220'), nose=1.05, lips=.8)),
}
out, blob = {}, []; off = 0
def put(a, t):
    global off
    b = np.ascontiguousarray(a, t).tobytes(); b += b'\0' * (-len(b) % 4); r = [off, int(np.prod(a.shape)), np.dtype(t).name]; blob.append(b); off += len(b); return r
def cloth(c, C): # 0 skin, 1 everything worn
    d0 = np.min([((c - C[k]) ** 2).sum(1) for k in ('skin', 'lip')] + [((c - C['skin'] * m) ** 2).sum(1) for m in (.9, .22, .6)], 0); d1 = np.min([((c - C[k]) ** 2).sum(1) for k in C if k not in ('skin', 'lip', 'nose', 'lips', 'style', 'brow', 'beard', 'hair')], 0); return (d1 < d0).astype(np.float32)
def blur(k, f, n):
    for _ in range(n):
        a = k.copy(); w = np.ones(len(k))
        for i, j in ((0, 1), (1, 2), (2, 0)): np.add.at(a, f[:, i], k[f[:, j]]); np.add.at(w, f[:, i], 1)
        k = a / w
    return k
def folds(v, f, kd, kind):
    n = np.zeros_like(v); a, b, c = v[f[:, 0]], v[f[:, 1]], v[f[:, 2]]; fn = np.cross(b - a, c - a)
    for i in range(3): np.add.at(n, f[:, i], fn)
    n /= np.linalg.norm(n, axis=1, keepdims=True) + 1e-9
    if (n * (v - v.mean(0))).sum() < 0: n = -n
    x, y, z = v.T; d = np.zeros(len(v)); wob = 3 * np.sin(x * 17 + 1) + 2 * np.sin(z * 21)
    d += .0052 * np.sin(y * 92 + wob) * np.exp(-((y - 1.1) / .065) ** 2)                                         # bunched at the belt
    d += .0042 * np.sin((y + np.abs(x) * .9) * 62 + wob * .6) * np.exp(-((y - 1.33) / .09) ** 2)                  # pull lines from the shoulder
    for s in 'LR':
        for j, r, k in (('lo', .07, 105), ('sh', .085, 88)):
            q = v - J[j + s]; ax = J[('up' if j == 'lo' else 'th') + s] - J[j + s]; ax = ax / np.linalg.norm(ax); d += .0058 * np.sin((q @ ax) * k + 2.4 * np.sin(np.arctan2(q[:, 2], q[:, 0]) * 2)) * np.exp(-(np.linalg.norm(q, axis=1) / r) ** 2)
    if kind == 'cook': h = np.clip((1.0 - y) / .6, 0, 1); an = np.arctan2(x, z); d += .013 * h * np.sin(an * 13 + 2 * np.sin(y * 7)) * (y < 1.02) * (np.hypot(x, z) > .11)
    return v + n * (d * kd)[:, None]
def pack(name, v, f, c, o=None, w=None, C=None, kind=None):
    kd = blur(cloth(c, C), f, 3) if C else None
    if kind and '.xlo' not in name: v = folds(v, f, kd, kind)
    e = dict(pos=put(v, 'f4'), col=put(c, 'f4'), idx=put(f, 'u4'))
    if kd is not None: e['kd'] = put(kd, 'f4')
    if o is not None: e.update(si=put(o, 'u2'), sw=put(w, 'f4'))
    out[name] = e; print(name, len(v), len(f), flush=True)
for n, (k, C) in PEOPLE.items():
    pack(n + '.body', *body(k, C), C=C, kind=k); pack(n + '.head', *head(k, C), C=C); pack(n + '.open', *hand(C, 0), C=C); pack(n + '.grip', *hand(C, 1), C=C)
    pack(n + '.lo.body', *body(k, C, .0165), C=C, kind=k); pack(n + '.lo.head', *head(k, C, .0098), C=C); pack(n + '.lo.open', *hand(C, 0, .0085), C=C); pack(n + '.lo.grip', *hand(C, 1, .0085), C=C)
n = 'eng.xlo'; k, C = PEOPLE['eng']; pack(n + '.body', *body(k, C, .03), C=C); pack(n + '.head', *head(k, C, .021), C=C); pack(n + '.open', *hand(C, 0, .0125), C=C); pack(n + '.grip', *hand(C, 1, .0125), C=C)
json.dump(dict(people={n: [float(v) for v in C['skin'] * .8] for n, (k, C) in PEOPLE.items()}, meshes=out, bones=BN, parents=PAR, joints={k: v.tolist() for k, v in J.items()}), open('assets/cast.json', 'w')); open('assets/cast.bin', 'wb').write(b''.join(blob)); print(off / 1e6, 'MB')
