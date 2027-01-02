"""Sculpts the cast as signed-distance shapes and writes skinned meshes to assets/cast.json + cast.bin.
Figures face +z, y is up, +x is the figure's left. Units are metres."""
import sys, json, sys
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

def tor(p, a, R=.04, r=.006): q = p - a; return np.hypot(np.hypot(q[..., 0], q[..., 2]) - R, q[..., 1]) - r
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
    if kind in ('town', 'cook', 'robe'):
        for s in 'LR':
            if s + 'x' != C.get('bare', '') + 'x': c.add(cap(p, J['lo' + s], J['lo' + s] + (J['ha' + s] - J['lo' + s]) * (.35 if kind == 'cook' else .86 if kind == 'robe' else .8), .056, .078 if kind == 'robe' else .05), T, .02)
        for s in 'LR':
            e = J['up' + s] + (J['lo' + s] - J['up' + s]) * .92; c.add(cap(p, J['up' + s], e, .068, .07), T, .03)
    an = np.arctan2(x, z); dark = np.minimum(T * .45, .2)
    def skirt(y0, y1, r0, r1, n, amp, col, k=.025): h = np.clip((y0 - y) / (y0 - y1), 0, 1); Q = r0 + (r1 - r0) * h ** .85 + amp * h * np.sin(an * n + y * 5); c.add(np.maximum((np.hypot(x, z * 1.16) - Q) * .8, np.maximum(y - y0 - .02, y1 - y)), col, k)
    def belt(y0, r=.158, t=.014, h=.02, col=None): q = np.hypot(x / r, z / (r * .775)); c.add(np.maximum(np.abs(q - 1) * .12 - t, np.abs(y - y0) - h), C['strap'] if col is None else col, .008)
    if kind == 'cook':
        skirt(1.03, .16, .135, .3, 9, .012, C['bot']); belt(1.03, .152, .018, .028)
        c.add(ell(p, V(.07, 1.28, .085), (.07, .065, .05)), T, .04); c.add(ell(p, V(-.07, 1.28, .085), (.07, .065, .05)), T, .04)
        q = np.hypot(x, z * 1.16); ap = (z > .03) & (np.abs(x) < .085 + .12 * np.clip((1.0 - y) / .6, 0, 1)) & (y < 1.02) & (y > .33)
        if C.get('style') != 10: c.paint(ap & (q > .1), C['apron'])
        c.paint((z > .03) & (np.abs(x) < .075) & (y > 1.05) & (y < 1.33) & (c.best > -.05), C['apron']); c.paint((z > .03) & (np.abs(np.abs(x) - .068) < .012) & (y > 1.3) & (y < 1.47) & (c.best > -.04), C['apron'])
        nk = (z > .035) & (y > 1.385) & (y < 1.5) & (np.abs(x) < .078 * np.sqrt(np.clip((y - 1.385) / .06, 0, 1))); c.paint(nk & (c.best > -.04), sk)
    if kind == 'town':
        B = C['bot']
        for s in 'LR': c.add(cap(p, J['th' + s], J['sh' + s], .084, .064), B, .03); c.add(cap(p, J['sh' + s], J['ft' + s] + V(0, .05, 0), .064, .044), B, .02); f = J['ft' + s]; c.add(cap(p, f + V(0, -.04, -.035), f + V(0, -.05, .15), .045, .038), C['strap'], .012); c.add(cap(p, f + V(0, .08, 0), f, .05, .05), C['strap'], .012)
        skirt(1.03, .62, .15, .215, 8, .01, T); belt(1.0); c.add(ell(p, V(.15, .93, .06), (.046, .058, .032)), C['strap'] * 1.6, .006)
        q = np.hypot(x, z * 1.16); c.paint((q > .15) & (np.abs(y - .655) < .009), dark)
        if C.get('apr'): # shirt, braces and a long apron
            c.paint((z > .02) & (np.abs(x) < .1) & (y > .6) & (y < 1.3) & (c.best > -.05), C['apr'])
        if C.get('brace'): c.paint((np.abs(np.abs(x) - .075) < .013) & (y > 1.02) & (y < 1.47) & (c.best > -.04), C['brace_c'])
        if 'ruff' in C: an2 = np.arctan2(x, z); c.add(np.maximum(np.abs(y - 1.475 - .016 * np.sin(an2 * 22)) - .015, np.hypot(x, z * 1.08) - .142) * .8, C['ruff'], .003); c.paint((np.abs(x) < .008) & (z > .05) & (y > 1.05) & (y < 1.42), C['strap'] * 2)
        else: c.add(np.maximum(ell(p, V(0, 1.41, -.005), (.205, .1, .135)), 1.375 - y + .1 * np.abs(x)), C['hood'], .012); c.paint((np.abs(y - 1.39 - .1 * np.abs(x)) < .008) & (c.best > -.03), C['hood'] * .5)
    if kind == 'robe': # long gown, side-fastened, black boots
        for s in 'LR': f = J['ft' + s]; c.add(cap(p, J['sh' + s], f, .07, .056), C['strap'], .01); c.add(cap(p, f + V(0, -.04, -.035), f + V(0, -.05, .15), .046, .04), C['strap'], .012)
        skirt(1.03, .2, .15, .235, 6, .009, C['bot']); belt(1.02, .158, .012, .016)
        c.add(np.maximum(ell(p, V(0, 1.44, -.005), (.1, .075, .09)), 1.43 - y), C.get('trim', C['strap']), .006); fr = c.best > -.04
        if 'rope' in C:
            for yy in (1.14, 1.2, 1.26, 1.32): c.paint((np.abs(y - yy - .02 * np.sin(x * 9 + yy * 40)) < .011) & (c.best > -.03), C['rope'])
        if 'badge' in C: sq = (z > .03) & (np.abs(x) < .078) & (np.abs(y - 1.24) < .078) & fr; c.paint(sq, C['trim']); c.paint(sq & (np.abs(x) < .066) & (np.abs(y - 1.24) < .066), C['badge']); c.paint(sq & (np.hypot(x - .02 * np.sin(y * 90), (y - 1.24) * 1.2) < .036), C['trim'] * 1.3)
        else: c.paint((z > .02) & (np.abs(x - .045 - (1.43 - y) * .5) < .008) & (y > 1.18) & (y < 1.43) & fr, C.get('trim', dark))
    if kind == 'spa': # morion, breastplate, red sash, slashed breeches
        S = C['steel']; R = C['top']
        for s in 'LR':
            c.add(cap(p, J['up' + s], J['lo' + s], .074, .06), R, .02); c.add(cap(p, J['lo' + s], J['ha' + s], .054, .045), R, .02); c.add(ell(p, J['up' + s] + V(0, -.015, 0), (.1, .085, .095)), S, .008)
            m = (J['th' + s] + J['sh' + s]) / 2; c.add(ell(p, m + V(0, .1, 0), (.115, .19, .12)) - .006 * np.sin(np.arctan2(x - m[0], z) * 9), C['bot'], .02); c.paint((np.sin(np.arctan2(x - m[0], z) * 9) > .55) & (y > .52) & (y < .9) & (c.best > -.03), R)
            c.add(cap(p, J['sh' + s], J['ft' + s], .06, .045), C['hose'], .01); f = J['ft' + s]; c.add(cap(p, f + V(0, -.04, -.035), f + V(0, -.05, .15), .046, .04), C['strap'], .012)
        c.add(ell(p, V(0, 1.27, .006), (.182, .205, .135)), S, .01); c.add(np.maximum(ell(p, V(0, 1.2, .075), (.03, .2, .085)), .0), S, .03); skirt(1.08, .94, .165, .2, 10, .006, S, .006); belt(1.06, .172); c.paint((c.best > -.04) & (np.abs(y - 1.24 - x * .9) < .032) & (y > 1.04) & (np.hypot(x, z) > .07) & (y < 1.44), C['sash'])
        c.add(np.maximum(np.abs(y - 1.462 - .01 * np.sin(np.arctan2(x, z) * 16)) - .012, np.hypot(x, z * 1.08) - .105) * .8, C['white'], .003); c.add(cap(p, V(-.17, 1.02, .04), V(-.25, .48, -.22), .012, .008), S, .003); c.add(tor(p, V(-.165, 1.05, .05)), S, .002)
    if kind == 'uni': # buttoned tunic, belt and straps, boots
        B = C['bot']
        for s in 'LR': c.add(cap(p, J['up' + s], J['lo' + s], .066, .056), T, .02); c.add(cap(p, J['lo' + s], J['ha' + s], .054, .043), T, .02); c.add(cap(p, J['th' + s], J['sh' + s], .086, .066), B, .02); c.add(cap(p, J['sh' + s], J['ft' + s], .064, .05), C['black'], .01); f = J['ft' + s]; c.add(cap(p, f + V(0, -.04, -.035), f + V(0, -.05, .15), .046, .04), C['black'], .012); c.paint((np.linalg.norm(p - J['ha' + s], axis=-1) < .05), C.get('trim', T))
        c.add(ell(p, V(0, 1.27, 0), (.17, .2, .118)), T, .012); skirt(1.04, .74, .152, .19, 6, .005, T); belt(1.01, .162, .012, .022, C['black']); c.add(np.maximum(ell(p, V(0, 1.44, -.005), (.09, .07, .085)), 1.43 - y), C.get('trim', T), .006); fr = (c.best > -.05) & (y > 1.03) & (y < 1.43)
        c.paint(fr & (np.abs(y - 1.24 + x * 1.1) < .024) & (np.hypot(x, z) > .07), C.get('xb', C['black']))
        if 'xb' in C: c.paint(fr & (np.abs(y - 1.24 - x * 1.1) < .024) & (np.hypot(x, z) > .07), C['xb'])
        if 'sash' in C: c.add(np.maximum(np.abs(np.hypot(x / .166, z / .129) - 1) * .12 - .016, np.abs(y - 1.04) - .045), C['sash'], .008)
        if 'ep' in C:
            for s in 'LR': c.add(ell(p, J['up' + s] + V(0, .05, 0), (.075, .022, .06)) - .004 * np.sin(np.arctan2(x - J['up' + s][0], z) * 14), C['ep'], .004)
        for k in range(5): c.add(sph(p, V(0, 1.08 + k * .07, .118 - .012 * abs(k - 2)), .0085), C['brass'], .001)
    if kind == 'eng':
        M = C['mail']; W = C['white']; X = C['cross']
        for s in 'LR':
            c.add(cap(p, J['up' + s], J['lo' + s], .07, .062), M, .02); c.add(cap(p, J['lo' + s], J['ha' + s], .06, .047), M, .02); c.add(sph(p, J['lo' + s], .071), C['steel'], .006); c.add(sph(p, J['up' + s] + V(0, .012, 0), .09), C['steel'], .008)
            c.add(cap(p, J['th' + s], J['sh' + s], .088, .066), M, .02); c.add(cap(p, J['sh' + s], J['ft' + s], .064, .048), C['steel'] * .8, .008); c.add(sph(p, J['sh' + s] + V(0, 0, .012), .074), C['steel'], .006); f = J['ft' + s]; c.add(cap(p, f + V(0, -.04, -.035), f + V(0, -.05, .15), .046, .04), C['black'], .012)
        skirt(1.04, .58, .158, .225, 7, .009, W); c.add(ell(p, V(0, 1.27, 0), (.178, .2, .128)), W, .012); belt(1.01, .166)
        b = c.best > -.05; fr = (np.abs(z) > .028) & (y > .58) & (y < 1.47); c.paint(fr & b & (np.abs(x) < .034) & (np.linalg.norm(c.col - W, axis=-1) < .05), X); c.paint(fr & b & (np.abs(y - 1.26) < .034) & (np.linalg.norm(c.col - W, axis=-1) < .05), X)
        c.add(np.maximum(ell(p, V(0, 1.43, -.005), (.15, .085, .125)), 1.39 - y), M, .01); c.add(cap(p, V(-.17, 1.0, .02), V(-.24, .5, -.2), .017, .012), C['strap'], .004); c.add(cap(p, V(-.163, 1.1, .05), V(-.17, 1.0, .02), .013), C['steel'], .003); c.add(cap(p, V(-.115, 1.035, .06), V(-.215, 1.025, .02), .011), C['steel'], .003)
    v, f, col = c.mesh(); o, w = skin(v, 1.6 if kind == 'cook' else 1.3 if kind in ('town', 'eng', 'spa', 'robe', 'uni') else 1.); return v, f, col, o, w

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
    if kind == 'cook' and C.get('style') == 10: # hair wound in a velvet band, centre parting
        H = C['hair']; w = np.maximum(ell(p, V(0, .17, -.03), (.116, .126, .133)) + hz, np.maximum(z - .02 - .55 * (y - .16) - .25 * np.abs(x), .035 - y)); c.add(w, H, .004); q2 = np.hypot(x / .112, (z + .03) / .125); c.add(np.hypot((q2 - 1) * .118, y - .215 - .12 * (z + .03)) - .03 - .0015 * np.sin(np.arctan2(x, z) * 16 + y * 60), C['hood'], .004)
    elif kind == 'cook': # linen coif with a turned-back edge, a little hair at the temples
        H = C['coif']; c.add(np.maximum(ell(p, V(0, .17, -.02), (.113, .125, .128)) + hz, np.maximum(.17 - y + .5 * np.clip(-z + .03, -1, .12), z - .09)), C['hair'], .004)
        w = np.maximum(ell(p, V(0, .185, -.04), (.13, .138, .142)) - .003 * np.sin(y * 70 + z * 50), np.maximum(z - .035 - .28 * (y - .18), .03 - y)); c.add(w, H, .005); d = z - .035 - .28 * (y - .18); c.add(np.maximum(np.abs(ell(p, V(0, .185, -.04), (.136, .144, .148))) - .008, np.abs(d + .012) - .016), H * .93, .004); c.add(ell(p, V(0, .2, -.17), (.07, .075, .05)), H, .03)
    if kind in ('town', 'robe', 'spa', 'uni'):
        st = C.get('style', 0)
        if C.get('beard'): c.add(np.maximum(ell(p, V(0, .032, .055), (.086, .082, .086)) + hz, np.maximum(y - .075 + np.clip(z - .09, 0, 1) * 1.1, -ell(p, V(0, .05, .13), (.036, .018, .05)))), C['hair'], .004)
        if st == 0: hair(C['hair'])
        if st == 1: # hood up, with its long tail
            hair(C['hair'], .06); H = C['hood']; w = np.maximum(ell(p, V(0, .15, -.035), (.142, .165, .155)), -(ell(p, V(0, .11, .13), (.098, .128, .11)))); w = np.maximum(w, -.06 - y); c.add(w, H, .008); c.add(cap(p, V(0, .25, -.14), V(.03, .1, -.24), .045, .016), H, .03)
        if st == 2: # felt cap
            hair(C['hair']); H = C['hood']; c.add(np.maximum(ell(p, V(0, .235, -.025), (.126, .08, .136)), .215 - y), H, .004); q2 = np.hypot(x / .134, (z + .025) / .146); c.add(np.maximum(np.abs(q2 - 1) * .13 - .012, np.abs(y - .222) - .016), H * .8, .004)
        if st == 3: # Qing summer-court hat: black turned-up brim, red silk crown, a button on top
            H = C['hood']; q2 = np.hypot(x / .138, (z + .022) / .15); c.add(np.maximum(np.abs(q2 - 1 - .9 * np.clip(y - .2, 0, .1)) * .14 - .011, np.abs(y - .235) - .04), H, .004); c.add(np.maximum(ell(p, V(0, .25, -.022), (.128, .095, .138)) - .004 * np.sin(np.arctan2(x, z + .02) * 26), .235 - y), C['silk'], .003); c.add(sph(p, V(0, .36, -.022), .016), C['trim'] * 1.5, .003); c.add(cap(p, V(0, .33, -.1), V(0, .12, -.27), .012, .02), C['hair'], .01)
        if st == 7: # court lady: black hair swept over a wide flat crosspiece, flowers and tassels
            H = C['hair']; w = np.maximum(ell(p, V(0, .175, -.03), (.118, .128, .135)) + hz * .6, np.maximum(z + .0 - .62 * (y - .13), .04 - y)); c.add(w, H, .004); c.add(cap(p, V(0, .29, -.03), V(0, .33, -.03), .04), H, .02); c.add(np.maximum(np.abs(x) - .15, np.maximum(np.abs(y - .345) - .032, np.abs(z + .03) - .024)) - .006, H, .006)
            for a, b, r in ((-.1, .35, .026), (.1, .35, .026), (0, .37, .034), (-.055, .335, .018), (.055, .335, .018)): c.add(ell(p, V(a, b, .0), (r, r, .018)) - .003 * np.sin(np.arctan2(y - b, x - a) * 5), C['silk'], .002); c.add(sph(p, V(a, b, .016), .009), C['trim'] * 1.5, .002)
            c.add(cap(q, V(.148, .33, -.01), V(.15, .2, .0), .006), C['silk'], .002)
        if st == 8: # conical leaf hat
            hair(C['hair'], .05); qh = np.hypot(x, z + .02); c.add(np.maximum(np.abs(y - .395 + qh * .74) - .006, qh - .29) * .8 - .0008 * np.sin(qh * 190), C['hood'], .003); c.add(np.maximum(np.abs(np.hypot(x, z + .01) - .112) - .003, np.maximum(np.abs(y - .07) - .09, -.02 - z)), C['strap'], .001)
        if st == 9: # sun helmet
            hair(C['hair'], .05); S = C['hood']; c.add(np.maximum(ell(p, V(0, .2, -.02), (.135, .155, .155)), .19 - y), S, .004); e2 = np.hypot(x / .17, (z + .03) / .225); c.add(np.maximum(np.abs(y - .195 + .22 * np.clip(e2 - .72, 0, 1)) - .009, (e2 - 1) * .18), S, .008); q3 = np.hypot(x / .138, (z + .02) / .158); c.add(np.maximum(np.abs(q3 - 1) * .14 - .006, np.abs(y - .222) - .014), S * .6, .002); c.add(sph(p, V(0, .357, -.02), .016), S * .7, .003)
        if st == 11: # bicorne, worn across, with a cockade
            hair(C['hair'], .05); H = C['hood']; hy = .215 + .175 * np.sqrt(np.clip(1 - (x / .235) ** 2, 0, 1)) * 1.0 - .02 * np.cos(x * 9); w = np.maximum(np.abs(z + .02) - (.15 * np.clip(1 - (y - .2) / .26, .12, 1)), np.maximum(y - hy, .2 - y + .25 * np.abs(x) ** 1.5)); w = np.maximum(w, np.abs(x) - .225); c.add(w * .75, H, .008); c.add(ell(p, V(.0, .32, .085), (.028, .028, .012)), C['cock'], .002); c.add(cap(p, V(0, .34, .06), V(.0, .47, .04), .018, .026) - .004 * np.sin(y * 120), C['plume'], .004)
        if st == 12: # shako
            hair(C['hair'], .05); H = C['hood']; rr = np.hypot(x / 1., (z + .02) / 1.1); c.add(np.maximum(rr - (.116 + .06 * (y - .2)), np.maximum(.19 - y, y - .4)) * .9, H, .004); c.add(np.maximum(np.abs(y - .2 + .3 * np.clip(z - .1, 0, .1)) - .008, np.maximum(np.hypot(x / .12, (z - .06) / .135) * .12 - .12, .02 - z)), H * .8, .004); c.add(ell(p, V(0, .29, .125), (.032, .036, .012)), C['brass'], .002); c.add(cap(p, V(0, .4, .09), V(0, .5, .09), .016, .02), C['plume'], .003)
        if st == 13: # knotted headcloth
            hair(C['hair'], .05); H = C['hood']; w = np.maximum(ell(p, V(0, .185, -.03), (.123, .135, .14)) - .0035 * np.sin(y * 75 + x * 22), .2 - y + .28 * np.clip(-z, -.1, .2)); c.add(w, H, .004); c.add(sph(p, V(.02, .2, -.175), .026), H, .01); c.add(cap(p, V(.03, .19, -.18), V(.07, .1, -.2), .018, .008), H, .006)
        if st == 15: # peaked uniform cap with a badge
            hair(C['hair'], .05); H = C['hood']; c.add(np.maximum(ell(p, V(0, .255, -.02), (.155, .05, .165)), .235 - y), H, .004); qq = np.hypot(x / .122, (z + .02) / .138); c.add(np.maximum((qq - 1) * .12, np.maximum(.2 - y, y - .25)), H * .8, .006); c.add(np.maximum(np.abs(y - .2 + .55 * np.clip(z - .09, 0, .1)) - .006, np.maximum(np.hypot(x / .1, (z - .075) / .1) * .1 - .1, .07 - z)), C['black'], .003); c.add(ell(p, V(0, .232, .12), (.022, .022, .01)), C['brass'], .002)
        if st == 16: # flat cap
            hair(C['hair'], .05); H = C['hood']; c.add(np.maximum(ell(p, V(0, .215, -.005), (.15, .062, .168)), .19 - y + .12 * np.clip(-z, 0, .2)), H, .004); c.add(ell(p, V(0, .2, .125), (.085, .012, .05)), H * .85, .01)
        if C.get('mus'): c.add(ell(q, V(.022, .068, .118), (.026, .0085, .011)) - .0012 * np.sin(x * 240), C['hair'], .002)
        if st in (3, 4): c.add(cap(p, V(0, .2, -.13), V(0, .0, -.165), .024, .02) - .003 * np.sin(y * 150), C['hair'], .012)
        if st == 4: w = np.maximum(ell(p, V(0, .165, -.03), (.117, .13, .135)) + hz, np.maximum(z + .045 - .1 * (y - .2), .03 - y)); c.add(w, C['hair'], .004)
        if st == 5: hair(C['hair'], .05, .235) # close-cropped
        if st == 6: # morion: tall comb, brim swept to points front and back
            hair(C['hair'], .06); S = C['steel']; c.add(np.maximum(ell(p, V(0, .2, -.02), (.13, .15, .145)), .2 - y), S, .004); c.add(np.maximum(np.abs(x) - .008, np.maximum(ell(p, V(0, .22, -.02), (.5, .2, .165)), .24 - y)), S, .006); e = z + .02; c.add(np.maximum(np.abs(y - .195 - 2.0 * e * e) - .008, np.hypot(x / .165, e / .225) * .17 - .17), S * .9, .006)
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
# the Netherlands, 1574
 'mayor': ('town', dict(skin=hexc('d2a07e'), lip=hexc('ad6a5c'), top=hexc('2c3038'), bot=hexc('24262c'), strap=hexc('3a2617'), ruff=hexc('d9d2c0'), hair=hexc('3a2a1c'), brow=hexc('2e1d12'), beard=1, style=5, bare='L', nose=1.05, lips=.72)),
 'spa': ('spa', dict(skin=hexc('c99472'), lip=hexc('a8655a'), top=hexc('7a1f18'), bot=hexc('5a3a22'), hose=hexc('8c7f66'), sash=hexc('b3241a'), white=hexc('c9c2b0'), strap=hexc('2e2118'), steel=hexc('868e92'), hair=hexc('2a1c12'), brow=hexc('2a1c12'), beard=1, style=6, nose=1.05, lips=.75)),
 'sea': ('town', dict(skin=hexc('c68a66'), lip=hexc('a8655a'), top=hexc('3c5a66'), bot=hexc('6a5638'), strap=hexc('2e2118'), hood=hexc('8a3426'), hair=hexc('8a5a2c'), brow=hexc('6a4523'), beard=1, style=2, nose=1.1, lips=.72)),
# China, 1869
# Hanoi, 1871-1908
 'her': ('cook', dict(skin=hexc('d3a47e'), lip=hexc('b0685a'), top=hexc('6a3a22'), bot=hexc('1e1a1c'), strap=hexc('a8281c'), apron=hexc('d8ceb8'), hood=hexc('1c181c'), hair=hexc('16120f'), brow=hexc('1c1714'), style=10, nose=.95, lips=.78)),
 'him': ('town', dict(skin=hexc('cf9c74'), lip=hexc('a8685a'), top=hexc('2a2628'), bot=hexc('b8b0a0'), strap=hexc('2e2118'), hood=hexc('1c181c'), hair=hexc('16120f'), brow=hexc('1c1714'), style=2, nose=1., lips=.78)),
 'vn': ('town', dict(skin=hexc('d0a078'), lip=hexc('a8685a'), top=hexc('3c4c5c'), bot=hexc('a8a090'), strap=hexc('2e2118'), hood=hexc('2c3844'), hair=hexc('16120f'), brow=hexc('1c1714'), style=5, nose=1., lips=.78)),
 'reb': ('town', dict(skin=hexc('c89268'), lip=hexc('a0604e'), top=hexc('4a3424'), bot=hexc('2a2422'), strap=hexc('2a1c12'), hood=hexc('b89a5c'), hair=hexc('16120f'), brow=hexc('1c1714'), style=8, nose=1.05, lips=.78)),
 'fre': ('uni', dict(skin=hexc('dcae8c'), lip=hexc('b0756a'), top=hexc('b8ab8a'), bot=hexc('b8ab8a'), strap=hexc('2e2118'), black=hexc('241c18'), brass=hexc('c09a44'), trim=hexc('7c2420'), hood=hexc('c8bc9c'), hair=hexc('5a3c22'), brow=hexc('4a3220'), mus=1, style=9, nose=1.1, lips=.7)),
# the Caribbean, 1791-1804
 'cap': ('uni', dict(skin=hexc('7a4a30'), lip=hexc('83493a'), top=hexc('24386c'), bot=hexc('c4bca6'), strap=hexc('2e2118'), black=hexc('1c1816'), brass=hexc('d0a448'), trim=hexc('a0281e'), sash=hexc('a8241c'), ep=hexc('d0a448'), hood=hexc('1a1a22'), cock=hexc('b02a20'), plume=hexc('c0322a'), hair=hexc('16110e'), brow=hexc('1c1310'), style=11, nose=1.12, lips=.86)),
 'capb': ('uni', dict(skin=hexc('7a4a30'), lip=hexc('83493a'), top=hexc('24386c'), bot=hexc('c4bca6'), strap=hexc('2e2118'), black=hexc('1c1816'), brass=hexc('d0a448'), trim=hexc('a0281e'), sash=hexc('a8241c'), ep=hexc('d0a448'), hood=hexc('1a1a22'), cock=hexc('b02a20'), plume=hexc('c0322a'), hair=hexc('16110e'), brow=hexc('1c1310'), style=5, nose=1.12, lips=.86)),
 'rebm': ('town', dict(skin=hexc('6e4229'), lip=hexc('7a4436'), top=hexc('b0a284'), bot=hexc('5c5344'), strap=hexc('3a2617'), hood=hexc('a8342a'), hair=hexc('16110e'), brow=hexc('1a120e'), beard=1, style=13, bare='L', nose=1.12, lips=.86)),
 'reb2': ('uni', dict(skin=hexc('82522f'), lip=hexc('884c3c'), top=hexc('2c4476'), bot=hexc('b8ae96'), strap=hexc('2e2118'), black=hexc('1c1816'), brass=hexc('c09a44'), trim=hexc('a0281e'), hood=hexc('c8b27c'), hair=hexc('16110e'), brow=hexc('1a120e'), style=13, nose=1.08, lips=.84)),
 'mam': ('cook', dict(skin=hexc('7c4c30'), lip=hexc('8a4a3c'), top=hexc('c09238'), bot=hexc('8c3a24'), strap=hexc('3a2617'), apron=hexc('d8ceb8'), hood=hexc('b8402c'), hair=hexc('16110e'), brow=hexc('1a120e'), style=10, nose=1.05, lips=.84)),
 'boy': ('town', dict(skin=hexc('84543a'), lip=hexc('8e5042'), top=hexc('5c7c5c'), bot=hexc('5c5344'), strap=hexc('3a2617'), hood=hexc('7c9c74'), hair=hexc('16110e'), brow=hexc('1a120e'), style=5, nose=.98, lips=.84)),
 'nap': ('uni', dict(skin=hexc('dcae8c'), lip=hexc('b0756a'), top=hexc('2c3a62'), bot=hexc('cfc8b6'), strap=hexc('2e2118'), black=hexc('1c1816'), xb=hexc('ded8c8'), brass=hexc('c8a04a'), trim=hexc('a0281e'), hood=hexc('1c1c22'), plume=hexc('b02a20'), hair=hexc('5a3c22'), brow=hexc('4a3220'), mus=1, style=12, nose=1.08, lips=.7)),
 'own': ('uni', dict(skin=hexc('e0b898'), lip=hexc('b87868'), top=hexc('b8a88c'), bot=hexc('d4ccb8'), strap=hexc('2e2118'), black=hexc('4a3424'), brass=hexc('c8a04a'), trim=hexc('e0dac8'), hair=hexc('d8d0c0'), brow=hexc('8c7c68'), style=0, nose=1.1, lips=.7)),
# the Banda Islands, 1616-1667
 'voc': ('spa', dict(skin=hexc('d8ac8a'), lip=hexc('b0756a'), top=hexc('b0661c'), bot=hexc('2c3a4c'), hose=hexc('8c8470'), sash=hexc('c8701c'), white=hexc('c9c2b0'), strap=hexc('2e2118'), steel=hexc('6c7478'), hair=hexc('8a6434'), brow=hexc('6a4c28'), beard=1, style=6, nose=1.1, lips=.72)),
 'cour': ('town', dict(skin=hexc('d2a07e'), lip=hexc('ad6a5c'), top=hexc('5c3024'), bot=hexc('3c3830'), strap=hexc('2e2118'), ruff=hexc('d9d2c0'), hair=hexc('5a3a1e'), brow=hexc('4a3018'), beard=1, style=5, nose=1.05, lips=.72)),
 'ban': ('town', dict(skin=hexc('95623f'), lip=hexc('935547'), top=hexc('b89a5c'), bot=hexc('6c2c24'), strap=hexc('3a2617'), hood=hexc('8c2c24'), hair=hexc('16110e'), brow=hexc('1a120e'), style=13, bare='L', nose=1.06, lips=.84)),
 'elder': ('robe', dict(skin=hexc('8f5c3c'), lip=hexc('8a5042'), top=hexc('34506c'), bot=hexc('7c2c28'), strap=hexc('3a2617'), trim=hexc('b08a3c'), hood=hexc('d8ccb0'), hair=hexc('a8a098'), brow=hexc('8c847c'), beard=1, style=13, nose=1.08, lips=.8)),
 'banw': ('cook', dict(skin=hexc('9a6644'), lip=hexc('96584a'), top=hexc('2c6c68'), bot=hexc('8c3a28'), strap=hexc('b08a3c'), apron=hexc('2c6c68'), hood=hexc('1a1412'), hair=hexc('16110e'), brow=hexc('1a120e'), style=10, nose=1., lips=.84)),
 'bboy': ('town', dict(skin=hexc('9c6846'), lip=hexc('985c4c'), top=hexc('3c6c5c'), bot=hexc('6c2c24'), strap=hexc('3a2617'), hood=hexc('c0a468'), hair=hexc('16110e'), brow=hexc('1a120e'), style=5, nose=.96, lips=.84)),
# New Orleans, 1929
 'con': ('uni', dict(skin=hexc('d8a888'), lip=hexc('b0756a'), top=hexc('2c3448'), bot=hexc('2c3448'), strap=hexc('2e2118'), black=hexc('1c1816'), xb=hexc('2c3448'), brass=hexc('c8a04a'), trim=hexc('3c465c'), hood=hexc('2c3448'), hair=hexc('4a3018'), brow=hexc('3c2614'), mus=1, style=15, nose=1.1, lips=.72)),
 'gua': ('uni', dict(skin=hexc('dcae8c'), lip=hexc('b0756a'), top=hexc('5c5a44'), bot=hexc('5c5a44'), strap=hexc('2e2118'), black=hexc('1c1816'), brass=hexc('d8b048'), trim=hexc('4a4838'), hood=hexc('4c4a38'), hair=hexc('3a2818'), brow=hexc('2e2014'), style=15, nose=1.12, lips=.7)),
 'wrk': ('town', dict(skin=hexc('cf9c7a'), lip=hexc('a86a5c'), top=hexc('8c8878'), bot=hexc('4a4038'), strap=hexc('2e2118'), hood=hexc('6a5440'), hair=hexc('3a2818'), brow=hexc('2e2014'), style=16, bare='L', nose=1.08, lips=.74)),
 'mart': ('town', dict(skin=hexc('d8a684'), lip=hexc('b0756a'), top=hexc('a8b4bc'), bot=hexc('3c4048'), strap=hexc('2e2118'), ruff0=hexc('d8d2c4'), hood=hexc('a8b4bc'), hair=hexc('2e1e12'), brow=hexc('2a1c10'), mus=1, style=5, bare='L', nose=1.12, lips=.74)),
 'lady': ('cook', dict(skin=hexc('dcae8c'), lip=hexc('b8584c'), top=hexc('4c6c78'), bot=hexc('4c6c78'), strap=hexc('8c3a2c'), apron=hexc('c8c0ac'), hood=hexc('7c3a30'), hair=hexc('4a2c18'), brow=hexc('3a2414'), style=10, nose=.95, lips=.78)),
 'lady2': ('cook', dict(skin=hexc('7c4c32'), lip=hexc('8e4c40'), top=hexc('a8823c'), bot=hexc('6c4a2c'), strap=hexc('3a2617'), apron=hexc('d0c8b4'), hood=hexc('5c3c6c'), hair=hexc('16110e'), brow=hexc('1a120e'), style=10, nose=1.04, lips=.84)),
 'wrk2': ('town', dict(skin=hexc('74462c'), lip=hexc('80493a'), top=hexc('5c7484'), bot=hexc('3c3830'), strap=hexc('2e2118'), hood=hexc('4a4038'), hair=hexc('16110e'), brow=hexc('1a120e'), style=16, nose=1.1, lips=.84)),
 'nkid': ('town', dict(skin=hexc('dfb090'), lip=hexc('b87066'), top=hexc('7c5c44'), bot=hexc('53483a'), strap=hexc('3a2617'), hood=hexc('5c4434'), hair=hexc('6a4523'), brow=hexc('5a3a1e'), style=16, nose=.92, lips=.76)),
 'an': ('robe', dict(skin=hexc('e0b692'), lip=hexc('b87066'), top=hexc('8a5a18'), bot=hexc('8a5a18'), strap=hexc('1c1a1c'), trim=hexc('d8b45c'), badge=hexc('2c4c6c'), silk=hexc('b02a1c'), hood=hexc('1a1a1e'), hair=hexc('1c1714'), brow=hexc('1c1714'), style=3, nose=.92, lips=.8)),
 'anp': ('robe', dict(skin=hexc('e0b692'), lip=hexc('b87066'), top=hexc('5f7482'), bot=hexc('55656f'), strap=hexc('8c7448'), rope=hexc('b09060'), trim=hexc('3c4a54'), hair=hexc('1c1714'), brow=hexc('1c1714'), style=4, nose=.92, lips=.8)),
 'emp': ('robe', dict(skin=hexc('e4bc9a'), lip=hexc('a83a34'), top=hexc('6c2430'), bot=hexc('6c2430'), strap=hexc('1c1a1c'), trim=hexc('d8b45c'), badge=hexc('24506c'), silk=hexc('c8404c'), hair=hexc('15110f'), brow=hexc('1c1714'), style=7, nose=.85, lips=.78)),
 'sol': ('robe', dict(skin=hexc('cf9c74'), lip=hexc('a8685a'), top=hexc('8c2018'), bot=hexc('24304a'), strap=hexc('1c1a1c'), trim=hexc('c8bfa8'), badge=hexc('d8ccb0'), silk=hexc('a8261c'), hood=hexc('1a1a1e'), hair=hexc('1c1714'), brow=hexc('1c1714'), style=3, nose=1.05, lips=.75)),
 'exe': ('town', dict(skin=hexc('c48c64'), lip=hexc('a0604e'), top=hexc('8c2018'), bot=hexc('2a2422'), strap=hexc('2e2118'), hood=hexc('5c1812'), hair=hexc('1c1714'), brow=hexc('1c1714'), beard=1, style=4, nose=1.15, lips=.75)),
 'vil': ('town', dict(skin=hexc('cf9c74'), lip=hexc('a8685a'), top=hexc('4a6478'), bot=hexc('3a3c44'), strap=hexc('2e2118'), hood=hexc('3c5468'), hair=hexc('1c1714'), brow=hexc('1c1714'), style=4, nose=1., lips=.78)),
 'vil2': ('town', dict(skin=hexc('d8a882'), lip=hexc('ad6e5c'), top=hexc('7a6a4a'), bot=hexc('4a4438'), strap=hexc('2e2118'), hood=hexc('6a5a3c'), hair=hexc('1c1714'), brow=hexc('1c1714'), style=5, nose=.92, lips=.8)),
 'ding': ('robe', dict(skin=hexc('d3a47e'), lip=hexc('ad6e5c'), top=hexc('24365c'), bot=hexc('24365c'), strap=hexc('1c1a1c'), trim=hexc('b08a3c'), badge=hexc('6c2a24'), silk=hexc('a8261c'), hood=hexc('1a1a1e'), hair=hexc('1c1714'), brow=hexc('1c1714'), beard=0, style=3, nose=1., lips=.75)),
}
ALL = PEOPLE; OUT, FOE = sys.argv[1], sys.argv[2]; PEOPLE = {n: ALL[n] for n in sys.argv[2:]} # python3 kit/sculpt.py leiden spa mayor cook ...
out, blob = {}, []; off = 0
def put(a, t):
    global off
    b = np.ascontiguousarray(a, t).tobytes(); b += b'\0' * (-len(b) % 4); r = [off, int(np.prod(a.shape)), np.dtype(t).name]; blob.append(b); off += len(b); return r
def cloth(c, C): # 0 skin, 1 everything worn
    d0 = np.min([((c - C[k]) ** 2).sum(1) for k in ('skin', 'lip')] + [((c - C['skin'] * m) ** 2).sum(1) for m in (.9, .22, .6)], 0); d1 = np.min([((c - C[k]) ** 2).sum(1) for k in C if k not in ('skin', 'lip', 'brow', 'hair') and isinstance(C[k], np.ndarray)], 0); return (d1 < d0).astype(np.float32)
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
n = FOE + '.xlo'; k, C = PEOPLE[FOE]; pack(n + '.body', *body(k, C, .03), C=C); pack(n + '.head', *head(k, C, .021), C=C); pack(n + '.open', *hand(C, 0, .0125), C=C); pack(n + '.grip', *hand(C, 1, .0125), C=C)
json.dump(dict(people={n: [float(v) for v in C['skin'] * .8] for n, (k, C) in PEOPLE.items()}, meshes=out, bones=BN, parents=PAR, joints={k: v.tolist() for k, v in J.items()}), open(OUT + '/cast.json', 'w')); open(OUT + '/cast.bin', 'wb').write(b''.join(blob)); print(off / 1e6, 'MB')
