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
    if kind in ('man', 'woman'):
        for s in 'LR':
            e = J['up' + s] + (J['lo' + s] - J['up' + s]) * .92; c.add(cap(p, J['up' + s], e, .068, .07), T, .03)
    if kind == 'man':
        B = C['bot']; c.add(ell(p, V(0, .95, 0), (.155, .12, .118)), B, .03)
        for s in 'LR':
            e = J['sh' + s] + V(0, -.12, 0); c.add(cap(p, J['th' + s], J['sh' + s], .092, .076), B, .03); c.add(cap(p, J['sh' + s], e, .076, .07), B, .02)
        c.add(cap(p, V(.12, 1.42, .03), V(-.13, .98, .05), .022), C['strap'], .008); c.add(cap(p, V(.12, 1.42, -.05), V(-.13, .98, -.06), .02), C['strap'], .008)
        r = np.hypot(x / .158, z / .122); c.add(np.maximum(np.abs(r - 1) * .12 - .014, np.abs(y - 1.0) - .022), C['strap'], .008)
    if kind == 'woman':
        B = C['bot']; h = np.clip((1.03 - y) / .72, 0, 1); an = np.arctan2(x, z); R = .135 + .15 * h ** .8 + .012 * h * np.sin(an * 9 + y * 5)
        c.add(np.maximum((np.hypot(x, z * 1.18) - R) * .8, np.maximum(y - 1.05, .3 - y)), B, .025)
        r = np.hypot(x / .15, z / .118); c.add(np.maximum(np.abs(r - 1) * .12 - .02, np.abs(y - 1.03) - .035), C['strap'], .01)
        c.add(ell(p, V(.07, 1.28, .085), (.07, .065, .05)), T, .04); c.add(ell(p, V(-.07, 1.28, .085), (.07, .065, .05)), T, .04)
    if kind == 'red':
        B = C['bot']; W = C['white']; K = C['black']; F = C['face']
        for s in 'LR':
            sg = 1 if s == 'L' else -1
            c.add(cap(p, J['up' + s], J['lo' + s], .069, .064), T, .02); c.add(cap(p, J['lo' + s], J['lo' + s] + (J['ha' + s] - J['lo' + s]) * .5, .064, .056), T, .02)
            c.add(cap(p, J['lo' + s] + (J['ha' + s] - J['lo' + s]) * .52, J['lo' + s] + (J['ha' + s] - J['lo' + s]) * .8, .07, .074), F, .006)
            c.add(cap(p, J['th' + s], J['sh' + s] + V(0, .06, 0), .09, .066), B, .02); c.add(cap(p, J['sh' + s] + V(0, .05, 0), J['ft' + s], .066, .046), K, .008)
            f = J['ft' + s]; c.add(cap(p, f + V(0, -.04, -.035), f + V(0, -.048, .14), .046, .042), K, .02)
        h = np.clip((1.05 - y) / .5, 0, 1); an = np.arctan2(x, z); R = .15 + .13 * h + .008 * h * np.sin(an * 10); q = np.hypot(x, z * 1.12)
        skirt = np.maximum(np.abs(q - R) - .013, np.maximum(y - 1.07, .56 - y)); skirt = np.maximum(skirt, -(np.maximum(np.abs(x) - (.05 + .13 * h), -z)))
        c.add(skirt, T, .02); c.add(cap(p, V(0, 1.43, -.005), V(0, 1.485, 0), .068, .062), F, .01)
        c.paint((y < .985) & (y > .66) & (q < R - .02), B)
        fr = (z > .04) & (y > .98) & (y < 1.43) & (np.abs(x) < .05 + (y - 1.0) * .1); c.paint(fr & (c.best > -.05), F)
        for sg in (1, -1): c.paint((np.abs(x * sg - (y - 1.2) * .62) < .021) & (y > .98) & (y < 1.44) & (np.abs(z) > .03), W)
        c.paint((np.abs(y - 1.0) < .02) & (np.abs(x) < .16), W)
    dark = np.minimum(T * .45, .2)
    if kind in ('man', 'woman'):
        d = (1.47 - y) / (.15 if kind == 'man' else .1); wd = .062 if kind == 'man' else .088 # open neckline, stitched edge
        nk = (z > .035) & (d > 0) & (d < 1); edge = np.abs(x) - wd * np.clip(1 - d, 0, 1) ** (1 if kind == 'man' else .5)
        c.paint(nk & (edge < .008) & (c.best > -.04), dark); c.paint(nk & (edge < 0) & (c.best > -.04), sk)
        for sg in (1, -1):
            for s in 'LR': e = J['up' + s] + (J['lo' + s] - J['up' + s]) * .9; c.paint((np.abs(((p - e) @ (J['lo' + s] - J['up' + s])) / .27) < .012) & (ln(p - e) < .1), dark) # cuff seam
    if kind == 'man':
        for s in 'LR': c.paint((np.abs(y - J['sh' + s][1] + .1) < .007) & (np.abs(x - J['sh' + s][0]) < .11), np.minimum(B * .5, .2))
        c.add(ell(p, V(.15, .9, .06), (.05, .062, .034)), C['strap'] * 1.7, .006); c.add(ell(p, V(.155, .93, .072), (.045, .028, .03)), C['strap'] * 1.1, .003) # belt pouch
        c.add(cap(p, V(-.155, .98, .03), V(-.18, .7, .0), .02, .013), C['strap'] * 1.3, .004); c.add(cap(p, V(-.152, 1.05, .035), V(-.155, .99, .03), .012), hexc('c9b083'), .003) # knife and sheath
    if kind == 'red':
        br = hexc('e0b04a')
        for sg in (1, -1):
            for k in range(6): yy = 1.03 + .072 * k; c.paint((np.abs(y - yy) < .006) & (x * sg > .035 + (yy - 1) * .1) & (x * sg < .1 + (yy - 1) * .1) & (z > .03) & (c.best > -.04), W); c.add(sph(p, V(sg * (.058 + (yy - 1) * .1), yy, .112 - .055 * max(0, yy - 1.3) * 4), .0105), br, .002)
            c.add(np.maximum(np.maximum(np.abs(x - sg * .185) - .05, np.abs(y - .86) - .022), np.abs(z - .155) - .06) * .8, T * .8, .004)
        for s in 'LR':
            for k in range(3): e = J['lo' + s] + (J['ha' + s] - J['lo' + s]) * .66; c.add(sph(p, e + V(0, (k - 1) * .03, .07), .009), br, .002)
            for k in range(7): c.add(sph(p, V(J['sh' + s][0] + (.058 if s == 'L' else -.058), .46 - .05 * k, .01), .0065), hexc('8a8f92'), .001) # gaiter buttons
        c.add(ell(p, V(0, 1.215, .122), (.024, .03, .01)), br, .002); c.add(np.maximum(np.maximum(np.abs(x + .19) - .03, np.abs(y - .93) - .05), np.abs(z + .06) - .07) * .8, K, .006); c.add(ell(p, V(0, 1.44, .07), (.03, .045, .022)), W, .01)
        c.paint((np.abs(q - R) < .03) & (y < .59) & (y > .55), W)
    v, f, col = c.mesh(); o, w = skin(v, 1.6 if kind == 'woman' else 1.); return v, f, col, o, w

def head(kind, C, step=.0046):
    """Origin is the head joint; skull centre about +0.13. Heads are a touch large so faces read on a phone."""
    c = Clay((-.24, -.09, -.25), (.24, .42, .27), step * (.86 if kind == 'woman' else 1)); p = c.p; x, y, z = p[..., 0], p[..., 1], p[..., 2]; q = p.copy(); q[..., 0] = np.abs(x); sk = C['skin']; fem = kind == 'woman'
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
    if fem:
        for sg in (1, -1): c.add(sph(p, V(sg * .115, .072, -.008), .0125), hexc('e0b04a'), .002); c.add(sph(p, V(sg * .116, .05, -.008), .0085), hexc('b8331c'), .002)
        H = C['wrap']; w = ell(p, V(0, .205, -.035), (.128, .118, .14)); band = (y > .178 + .25 * (-(z)) * .35)
        w = np.maximum(w - .004 * np.sin((y * 1.1 + z * .7 + .25 * np.abs(x)) * 105), .178 - (y + z * .16) + .0); c.add(w, H, .004)
        c.add(ell(p, V(.02, .305, -.03), (.072, .06, .07)) - .005 * np.sin(np.arctan2(x - .02, z + .03) * 5 + y * 40), H, .02); c.add(ell(p, V(-.045, .315, .01), (.045, .035, .04)), C['wrap2'], .012)
        c.paint((np.sin((y * 1.1 + z * .7 + .25 * np.abs(x)) * 52) > .55) & (y > .19) & (np.abs(c.best) < .1) & (w < .012), C['wrap2'])
    if kind == 'man':
        H = C['hair']; n = .0036 * np.sin(x * 300) * np.sin(y * 300) * np.sin(z * 300); s = C.get('style', 0)
        w = np.maximum(ell(p, V(0, .17, -.025), (.114, .125, .128)) + n, .19 - y + np.clip(z + .02, -.3, .2) * .32 - np.clip(-z, 0, .1) * .9); c.add(w, H, .004)
        if s == 1: c.add(np.maximum(ell(p, V(0, .035, .055), (.085, .075, .085)) + n, np.maximum(y - .075 + np.clip(z - .09, 0, 1) * 1.1, -ell(p, V(0, .05, .13), (.036, .018, .05)))), H, .004)
        if s == 2:
            c.add(np.maximum(ell(p, V(0, .17, -.022), (.124, .137, .138)), np.abs(y - .205 + z * .12) - .021), C['wrap'], .005); c.add(cap(p, V(.03, .2, -.16), V(.07, .1, -.19), .014, .02), C['wrap'], .01)
    if kind == 'red':
        sk2 = C['skin']; rosy = ell(q, V(.06, .09, .085), (.03, .024, .04)) < 0; c.paint(rosy & (c.best > -.02), sk2 * V(1.06, .78, .74)); c.add(ell(p, V(.12, .262, .1), (.022, .022, .012)), hexc('0c0b0d'), .002); c.add(sph(p, V(.122, .262, .112), .007), hexc('e0b04a'), .001)
        H = C['hair']; w = np.maximum(ell(p, V(0, .165, -.03), (.119, .125, .128)), .15 - y - np.clip(-z, 0, .1) * 1.2 + np.clip(z, 0, .1) * .5); c.add(w, H, .004)
        c.add(cap(p, V(0, .09, -.14), V(0, -.05, -.15), .022, .016), H, .01)
        for sg in (1, -1): c.add(cap(p, V(sg * .118, .125, -.03), V(sg * .118, .125, .015), .019), H, .006)
        K = C['black']; W = C['white']; c.add(np.maximum(ell(p, V(0, .225, -.02), (.127, .115, .14)), .2 - y), K, .004)
        an = np.arctan2(x, z + .015); tri = .5 + .5 * np.cos(3 * an); r = np.hypot(x, z + .015); Ro = .158 + .05 * tri ** 1.5
        wall = np.maximum(np.abs(r - Ro + .3 * (y - .2) * (1 - tri) * .3) - .009, np.maximum(.2 - y, y - (.235 + .075 * (1 - tri)))) * .75
        flat = np.maximum(np.abs(y - .205) - .01, r - Ro) * .85
        c.add(np.minimum(wall, flat), K, .006); c.paint((r > Ro - .02) & (y > .222 + .075 * (1 - tri)) & (r < Ro + .03), W)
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
def hog():
    c = Clay((-.3, -.01, -.75), (.3, .95, .8), .0125); p = c.p; q = p.copy(); q[..., 0] = np.abs(p[..., 0]); H, D = hexc('4a3a30'), hexc('2a1f1a')
    n = .006 * np.sin(p[..., 1] * 90 + p[..., 2] * 60) * np.sin(p[..., 0] * 120)
    c.add(ell(p, V(0, .55, -.08), (.19, .22, .45)) + n, H, .05); c.add(ell(p, V(0, .6, .2), (.17, .22, .22)) + n, H, .08); c.add(cap(p, V(0, .56, .35), V(0, .42, .68), .13, .055), H, .08); c.add(ell(p, V(0, .41, .705), (.05, .045, .022)), hexc('8a5f55'), .01)
    c.add(ell(q, V(.09, .72, .38), (.035, .075, .025)), D, .015); c.add(cap(q, V(.055, .42, .6), V(.085, .5, .64), .011, .004), hexc('e8dcc0'), .004); c.add(cap(p, V(0, .8, .3), V(0, .76, -.25), .035, .02) + n * 2, D, .04)
    for z in (.2, -.36): c.add(cap(q, V(.1, .42, z), V(.11, .24, z + .02), .065, .04), H, .04); c.add(cap(q, V(.11, .24, z + .02), V(.11, .03, z), .036, .03), D, .02)
    c.add(cap(p, V(0, .6, -.5), V(.05, .4, -.6), .014, .01), D, .02); return c.mesh()

PEOPLE = {
 'woman': ('woman', dict(skin=hexc('855236'), lip=hexc('874b38'), top=hexc('2f6274'), bot=hexc('7d3f22'), strap=hexc('c98a2c'), wrap=hexc('c4561f'), wrap2=hexc('e9b23c'), nose=1.15, lips=1.0)),
 'man1': ('man', dict(skin=hexc('784a30'), lip=hexc('744331'), top=hexc('94835f'), bot=hexc('4c4a3a'), strap=hexc('3b2a1c'), hair=hexc('17110e'), wrap=hexc('a93f1f'), style=1, nose=1.2, lips=.95)),
 'man2': ('man', dict(skin=hexc('663e29'), lip=hexc('63392a'), top=hexc('6f6044'), bot=hexc('5a4632'), strap=hexc('2e2118'), hair=hexc('120d0b'), wrap=hexc('d08a26'), style=2, nose=1.15, lips=1.0)),
 'kid': ('man', dict(skin=hexc('7a4b31'), lip=hexc('7c4835'), top=hexc('a8763a'), bot=hexc('5b5138'), strap=hexc('3b2a1c'), hair=hexc('17110e'), wrap=hexc('a93f1f'), style=0, nose=1.0, lips=.95)),
 'red': ('red', dict(skin=hexc('ecb597'), lip=hexc('c98a76'), top=hexc('a81f1b'), bot=hexc('a89e84'), white=hexc('e9e3d2'), black=hexc('17161a'), face=hexc('b9ab82'), hair=hexc('cfc8ba'), strap=hexc('e9e3d2'), nose=.9, lips=.8)),
}
out, blob = {}, []; off = 0
def put(a, t):
    global off
    b = np.ascontiguousarray(a, t).tobytes(); b += b'\0' * (-len(b) % 4); r = [off, int(np.prod(a.shape)), np.dtype(t).name]; blob.append(b); off += len(b); return r
def cloth(c, C): # 0 skin, 1 everything worn
    d0 = np.min([((c - C[k]) ** 2).sum(1) for k in ('skin', 'lip')] + [((c - C['skin'] * m) ** 2).sum(1) for m in (.9, .22, .6)], 0); d1 = np.min([((c - C[k]) ** 2).sum(1) for k in C if k not in ('skin', 'lip', 'nose', 'lips', 'style', 'brow')], 0); return (d1 < d0).astype(np.float32)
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
    if kind == 'woman': h = np.clip((1.0 - y) / .6, 0, 1); an = np.arctan2(x, z); d += .013 * h * np.sin(an * 13 + 2 * np.sin(y * 7)) * (y < 1.02) * (np.hypot(x, z) > .11)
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
n = 'red.xlo'; k, C = PEOPLE['red']; pack(n + '.body', *body(k, C, .03), C=C); pack(n + '.head', *head(k, C, .021), C=C); pack(n + '.open', *hand(C, 0, .0125), C=C); pack(n + '.grip', *hand(C, 1, .0125), C=C)
pack('hog', *hog())
json.dump(dict(meshes=out, bones=BN, parents=PAR, joints={k: v.tolist() for k, v in J.items()}), open('assets/cast.json', 'w')); open('assets/cast.bin', 'wb').write(b''.join(blob)); print(off / 1e6, 'MB')
