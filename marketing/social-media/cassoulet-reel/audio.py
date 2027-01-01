"""python3 audio.py song.mp3 score.json out.wav   Song edit + synthesised layers, all timed from score.js."""
import sys, json, subprocess, numpy as np
from scipy.signal import butter, sosfilt, fftconvolve, sosfiltfilt
SR = 48000; song_f, score_f, out_f = sys.argv[1:4]; S = json.load(open(score_f)); BT, BAR, DUR = S['BEAT'], S['BAR'], S['DUR']; N = int((DUR + .02) * SR); rs = np.random.RandomState(7)
T = lambda b, k=0.: b * BAR + k * BT
def load(f): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ar', str(SR), '-ac', '2', '-f', 'f32le', '-'], capture_output=True).stdout, np.float32).reshape(-1, 2).astype(float)
def filt(x, lo=None, hi=None, o=2):
    if lo: x = sosfilt(butter(o, lo, 'high', fs=SR, output='sos'), x, axis=0)
    if hi: x = sosfilt(butter(o, hi, 'low', fs=SR, output='sos'), x, axis=0)
    return x
tt = lambda d: np.arange(int(d * SR)) / SR
nz = lambda d: rs.randn(int(d * SR))
def sweep(x, f0, f1, q=.5): # band-passed noise whose centre moves
    out = np.zeros(len(x)); B = 24; L = len(x) // B + 1; w = np.hanning(2 * L)
    for i in range(B + 1):
        a, b = max(0, (i - 1) * L), min(len(x), (i + 1) * L)
        if b <= a: continue
        c = f0 * (f1 / f0) ** (i / B); y = filt(x[max(0, a - 2000):b], c * (1 - q * .5), min(c * (1 + q), 20000))[-(b - a):]; out[a:b] += y * w[(0 if i else L):][:b - a]
    return out
buses = {k: np.zeros((N + 6 * SR, 2)) for k in ('hit', 'fx', 'foley', 'bed', 'tone')}; send = np.zeros((N + 6 * SR, 2))
def put(x, t, g=1., bus='fx', pan=0., rv=0.):
    i = int(round(t * SR)); x = np.asarray(x, float)
    if i < 0: x = x[-i:]; i = 0
    if x.ndim == 1: a = (pan + 1) * np.pi / 4; x = np.stack([x * np.cos(a), x * np.sin(a)], 1) * 1.2
    n = min(len(x), len(send) - i); buses[bus][i:i + n] += x[:n] * g; send[i:i + n] += x[:n] * g * rv
def boom(f0=120, f1=34, d=1.1, k=9, click=.5):
    t = tt(d); ph = 2 * np.pi * np.cumsum(f1 + (f0 - f1) * np.exp(-t * 22)) / SR; x = np.tanh(np.sin(ph) * 1.7) * np.exp(-t * k / d * .5) * np.minimum(1, t * 900); c = filt(nz(d), 1200, 7000) * np.exp(-t * 130); return x + click * c * .5
def crash(d=1.6, lo=500, hi=9000, k=4.): t = tt(d); return filt(nz(d), lo, hi) * np.exp(-t * k) * .35
def slam(t, g=1., big=False): # the layer under every picture hit
    put(boom(150 if big else 130, 30 if big else 38, 1.9 if big else .9), t, .95 * g, 'hit', rv=.18 if big else .06); put(crash(2.2 if big else .5, 300, 8000, 2.6 if big else 9), t, .55 * g, 'hit', rv=.3)
    x = tt(.5); put(sum(np.sin(2 * np.pi * f * x) * np.exp(-x * k) for f, k in ((181, 14), (243, 17), (397, 22), (611, 30))) * .16, t, g, 'hit', rv=.35) # low iron ring
def whoosh(t, d=.45, g=.5, f=(300, 4200), pan=(-.6, .6)): # peaks exactly at t
    x = sweep(nz(d), *f) * (np.linspace(0, 1, int(d * SR)) ** 2.4); a = np.linspace(*pan, len(x)); y = np.stack([x * np.cos((a + 1) * np.pi / 4), x * np.sin((a + 1) * np.pi / 4)], 1) * 1.6; put(y, t - d, g, 'fx', rv=.12)
def riser(t0, t1, g=.5, f=(200, 7000), tone=True):
    d = t1 - t0; u = np.linspace(0, 1, int(d * SR)); x = sweep(nz(d), *f) * u ** 2 * 1.4
    if tone: fr = 110 * 2 ** (u * 2); x += .22 * np.tanh(3 * np.sin(2 * np.pi * np.cumsum(fr) / SR)) * u ** 3
    x *= np.clip((1 - u) * d * 60, 0, 1); put(x, t0, g, 'fx', rv=.2)
def boots(t, g=.3): # a rank landing together, never perfectly
    for _ in range(6): x = tt(.16); y = filt(nz(.16), 70, 900) * np.exp(-x * 38) + .8 * np.sin(2 * np.pi * 72 * x) * np.exp(-x * 30); put(y, t + rs.uniform(-.006, .016), g * rs.uniform(.3, .6), 'foley', rs.uniform(-.7, .7), .08)
def step(t, g=.25, pan=0., wet=False): x = tt(.14); put(filt(nz(.14), 250 if wet else 120, 5200 if wet else 1500) * np.exp(-x * 34), t, g, 'foley', pan, .06)
def thunder(t, g=.6): x = tt(3.2); put(filt(nz(3.2), 30, 420) * (np.exp(-x * 1.5) * (.5 + .5 * np.abs(np.sin(x * 7 + np.sin(x * 3)))) ) * 1.6 + filt(nz(3.2), 900, 7000) * np.exp(-x * 16) * .7, t, g, 'fx', rv=.25)
def rustle(t, d=.5, g=.3, pan=0.): x = tt(d); put(filt(nz(d), 1800, 9000) * (np.abs(filt(nz(d), None, 24)) * 14).clip(0, 1.4) * np.sin(np.pi * x / d) ** .5, t, g, 'foley', pan, .1)
def metal(t, fs, d=.9, g=.3, k=7): x = tt(d); put(sum(np.sin(2 * np.pi * f * x + i) * np.exp(-x * (k + i * 2.2)) for i, f in enumerate(fs)) / len(fs) * 2 + filt(nz(d), 3000, 12000) * np.exp(-x * 60) * .5, t, g, 'foley', rs.uniform(-.2, .2), .3)
def thud(t, g=.6, lo=46, dirt=True):
    put(boom(110, lo, .5, 7, .3), t, g, 'foley', rv=.08)
    if dirt: x = tt(.4); put(filt(nz(.4), 300, 3600) * np.exp(-x * 13) * (.4 + .6 * (rs.rand(len(x)) > .6)), t + .01, g * .5, 'foley', rs.uniform(-.3, .3), .05)
def heart(t, g=.6): put(boom(70, 42, .35, 8, 0), t, g, 'tone', rv=.05); put(boom(64, 38, .3, 8, 0), t + .19, g * .62, 'tone', rv=.05)
def bed(t0, t1, x, g, fi=.15, fo=.15, bus='bed'): n = int((t1 - t0) * SR); x = x[:n].copy(); u = np.arange(len(x)) / SR; e = np.minimum(1, np.minimum(u / fi, (len(x) / SR - u) / fo)).clip(0, 1); x = x * (e[:, None] if x.ndim == 2 else e); put(x, t0, g, bus)
rain = lambda d: np.stack([filt(nz(d), 1400, 9000), filt(nz(d), 1400, 9000)], 1) * .12 + np.stack([filt(nz(d), 200, 700)] * 2, 1) * .1
def crackle(d, rate=16): x = filt(nz(d), 90, 500) * .05; n = int(d * rate); [x.__setitem__(slice(i, i + 220), x[i:i + 220] + rs.randn(220) * np.exp(-np.arange(220) / 36) * rs.uniform(.1, .7)) for i in rs.randint(0, max(1, len(x) - 300), n)]; return filt(x, 120, 9000)
def horn(t, notes, g=.5): # animal-horn call: reedy harmonics, scooped attack, breath, slow bend
    for (o, d, f) in notes:
        x = tt(d); fr = f * (1 - .11 * np.exp(-x * 13)) * (1 + .006 * np.sin(2 * np.pi * 5.1 * x) * np.clip(x * 1.5, 0, 1)) * (1 + .03 * np.clip((x - d + .25) / .25, 0, 1) * -1); ph = 2 * np.pi * np.cumsum(fr) / SR; br = np.clip(x / .09, 0, 1) * np.clip((d - x) / .22, 0, 1)
        y = sum(np.sin(h * ph + h * .3) * np.exp(-((h * f - 720) / 620) ** 2 * .5 - h * .05) * (1 + .5 * np.exp(-x * 6) * (h > 3)) for h in range(1, 15)); y = np.tanh(y * 1.1) * br + filt(nz(d), 500, 2600) * .06 * br; put(y, t + o, g, 'tone', rv=.55)
# ---- the spots ----
loud = lambda t: t < T(9, 3) - .01 or T(12) - .01 < t < S['STOP'] - .01
def knock(t, g=1.): # the ram on an oak gate: sub, body of the wood, rattle of the iron, splinters
    put(boom(96, 31, 1.2, 7, .2), t, 1.1 * g, 'foley', rv=.25); x = tt(.5); put(sum(np.sin(2 * np.pi * f * x + i) * np.exp(-x * k) for i, (f, k) in enumerate(((112, 13), (167, 16), (231, 21), (342, 28), (505, 40)))) * .3 + filt(nz(.5), 150, 1800) * np.exp(-x * 24) * .7, t, .9 * g, 'foley', rv=.3); metal(t + .012, (410, 655, 1030, 1690), .4, .16 * g, 12); [metal(t + .03 + rs.rand() * .16, (rs.uniform(900, 2600),), .05, .05 * g, 70) for _ in range(7)]
def bubbles(t0, t1, g=.3, rate=26):
    for _ in range(int((t1 - t0) * rate)): d = rs.uniform(.03, .08); x = tt(d); f0 = rs.uniform(260, 820); put(np.sin(2 * np.pi * np.cumsum(f0 * (1 + 1.3 * x / d)) / SR) * np.sin(np.pi * x / d), rs.uniform(t0, t1 - .1), g * rs.uniform(.2, .6), 'foley', rs.uniform(-.5, .5), .05)
def yell(t, d=1.1, g=.3, n=9): # a crowd without words
    x = tt(d); e = np.clip(x / .08, 0, 1) * np.clip((d - x) / .5, 0, 1); y = 0
    for _ in range(n): f0 = rs.uniform(130, 330); ph = 2 * np.pi * np.cumsum(f0 * (1 + .12 * np.sin(x * rs.uniform(2, 5) + rs.rand() * 6) + .05 * x)) / SR; y = y + sum(np.sin(h * ph) * np.exp(-((h * f0 - 820) / 520) ** 2) for h in range(1, 12))
    put((filt(y / n, 250, 4200) * 1.5 + filt(nz(d), 500, 3000) * .05) * e, t, g, 'fx', rv=.5)
for h in S['HITS']:
    if loud(h[0]): slam(h[0], .24 + .6 * h[1] if h[1] < 1.35 else h[1] * .95, h[1] >= 1.35); whoosh(h[0], .2, .14 + .18 * h[1], (500, 5200), (-.5, .5) if int(h[0] / BT) % 2 else (.5, -.5))
bed(0, T(2), crackle(T(2), 20), .6, .01); bed(0, T(2), np.stack([filt(nz(T(2)), 60, 260)] * 2, 1), .3, .03, .3); [knock(T(0, k), 1.25) for k in range(4)]; [knock(T(1, k), .7) for k in range(4)]; yell(0, 2.2, .26); [heart(T(1, k), .5) for k in range(4)]; riser(T(0, 2), T(2) - .05, .6); whoosh(T(2), 1.0, .8, (150, 6000))
[knock(T(2, k), 1.1) for k in (0, 1)]; yell(T(2), 1.5, .5, 12); [boots(T(2, 2 + k), 1.0) for k in (0, 1)]; [metal(T(2, 2 + k) + .01, (2100, 3170, 4480), .25, .12, 20) for k in (0, 1)]
for k in range(4): whoosh(T(3, k) + .18, .34, .5, (4200, 260)); metal(T(3, k), (49 + 9 * k, 98, 147), .9, .3, 4); yell(T(3, k), .7, .12 + .05 * k)
for k in (0, 1): whoosh(T(4, k), .7, .7, (300, 2600), (-.8, .2) if k else (.8, -.2)); thunder(T(4, k), .7); bed(T(4, k), T(4, k) + .55, crackle(.55, 60), 1.3, .01, .3)
put(boom(70, 40, 1.4, 4, 0), T(4, 2), .5, 'tone', rv=.4); [heart(T(4, 2 + k), .8) for k in (0, 1)]
for k, (g, f) in enumerate(((.9, 74), (1.1, 62), (1.1, 58), (1.4, 46))): put(boom(120, f, .7, 6, .2), T(5, k) + .3, .6 * g, 'foley', rv=.3); metal(T(5, k) + .3, (196, 311, 523, 830), .9, .22, 6)
[metal(T(5) + .2 + rs.rand() * .5, (rs.uniform(900, 2400),), .05, .12, 70) for _ in range(40)]; x = tt(.9); put(filt(nz(.9), 300, 4200) * np.exp(-x * 5), T(5, 3) + .1, .8, 'foley', 0, .2)
[metal(T(6) + rs.rand() * 1.1, (rs.uniform(1100, 3300),), .045, .15, 75) for _ in range(90)]; metal(T(6, 2), (1480, 2930, 4410, 6100), .6, .6, 9); thud(T(6, 2), .9, 60, False); thud(T(6, 3), 1.1, 46, False); put(filt(nz(.8), 350, 5200) * np.exp(-tt(.8) * 6), T(6, 3), .9, 'foley', 0, .2)
bubbles(T(6, 3), T(9, 3), .3); [knock(T(7, k), .8 + .08 * k) for k in range(4)]; bed(T(7), T(9, 3), crackle(T(2, 3), 24), .6, .05)
for k in range(7): knock(T(8, k), .9 + .11 * k); heart(T(8, k), .3 + .06 * k); yell(T(8, k) + .05, .5, .07 + .035 * k); [metal(T(8, k) + .04 + rs.rand() * .25, (rs.uniform(700, 2200),), .06, .05 + .012 * k, 50) for _ in range(6 + 2 * k)]
riser(T(8, 1), T(9, 3) - .02, .85, (120, 5200))
# the quiet supper: no beat, a pot, a few breaths, one note that will not resolve
hole = T(9, 3); L = T(11) - hole; x = tt(L); u = x / L; bubbles(hole, T(11), .5, 15); bed(hole, T(11, 1), crackle(L + BT, 12), .7, .1, .3); fr = 293.7 * 2 ** (u * 1.0); ph = 2 * np.pi * np.cumsum(fr) / SR; bed(hole, T(11), (np.sin(ph) * .5 + np.sin(ph * 1.005) * .45 + .12 * np.sin(3 * ph)) * (.15 + .85 * u ** 1.6), .22, .4, .01, 'tone'); [heart(T(9, 3 + k), .6 + .12 * k) for k in range(5)]
for t, g in ((T(9, 3) + .5, .5), (T(10, .6), .45), (T(10, 2), .5)): y = tt(.5); put(filt(nz(.5), 900, 3600) * np.sin(np.pi * y / .5) ** 2, t, .35 * g, 'foley', rs.uniform(-.4, .4), .1); metal(t + .55, (1240, 1985), .2, .1, 18)
slam(T(11), .9); put(boom(84, 38, 1.4, 5, 0), T(11), .7, 'tone', rv=.3); rustle(T(11), .5, .5); metal(T(11) + .08, (880, 1318, 2093), .8, .2, 6); put(boom(90, 44, .5, 9, 0), T(11, 3), .6, 'tone')
# second drop
r = sweep(nz(.5), 300, 9000) * np.linspace(0, 1, int(.5 * SR)) ** 3; put(r, T(12) - .5, .6, 'fx'); knock(T(12), 1.5); thunder(T(12), .7); yell(T(12), 2.3, .75, 16); metal(T(12), (62, 124, 187, 311), 1.6, .6, 3)
[step(T(12) + i * BT / 2, .5 if i % 2 == 0 else .3, (-1) ** i * .4) for i in range(16)]; horn(T(12, 2), [(0, .3, 233.1), (.33, 1.0, 311.1)], .5); yell(T(13), 2.2, .6, 14); metal(T(13) + .55, (900, 2210, 3330), .4, .35, 14); w = tt(2 * BT); put(filt(nz(2 * BT), 250, 3800) * np.sin(np.pi * w / (2 * BT)) ** 1.2, T(13, 2), .7, 'fx', rv=.2)
yell(T(14), 2 * BT, .9, 18); [metal(T(14, k) + .02, (1480 * (1 + .1 * k), 2930, 4410), .7, .4, 7) for k in range(2)]; [metal(T(14) + rs.rand() * 1.1, (rs.uniform(1800, 5200),), .25, .07, 12) for _ in range(18)]
# the record stops; the picture burns
st = S['STOP']; x = tt(.16); put(filt(nz(.16), 500, 7000) * np.sin(x * 90) * np.exp(-x * 12), st, .9, 'fx'); bed(st + .25, T(16), crackle(T(16) - st - .25, 46) * np.interp(np.linspace(0, 1, int((T(16) - st - .25) * SR)), [0, .3, .6, 1], [.3, 1.2, .8, .1]), 1.1, .1, .5); bed(st + .3, T(15, 2), filt(nz(T(15, 2) - st - .3), 90, 700) * .5, .5, .3, .5); put(boom(58, 31, 2.6, 3.5, 0), T(15), 1.1, 'tone', rv=.5)
# what really happened: wind, ash, a far bell
L = T(18) - T(15, 2); w = tt(L); bed(T(15, 2), T(18), np.stack([sweep(nz(L), 260, 420, .8), sweep(nz(L), 380, 240, .8)], 1) * (.6 + .4 * np.sin(w * 1.1))[:, None], .5, .9, .8); bed(T(16), T(18), crackle(2 * BAR, 7), .5, .2, .5)
for t in (T(16), T(17)): metal(t, (196, 392.5, 466.2, 588, 784, 1046), 3.6, .32, 1.3)
# morning, and the walls going back up
x = tt(3 * BAR); pad = sum(np.sin(2 * np.pi * f * x + i) * (.6 + .4 * np.sin(x * .9 + i)) for i, f in enumerate((116.5, 174.6, 233.1, 293.7, 349.2))) / 5; bed(T(18), T(20, 2), pad, .3, .9, .8, 'tone')
def bird(t, g, pan):
    for k in range(rs.randint(2, 5)): x = tt(.09); put(np.sin(2 * np.pi * np.cumsum(rs.uniform(2600, 3600) * (1 + .25 * np.sin(x * 50))) / SR) * np.sin(np.pi * x / .09), t + k * .13, g, 'foley', pan, .5)
[bird(t, .07, p) for t, p in ((T(18) + .3, -.6), (T(18, 2), .6), (T(20) + .2, .4))]; [metal(T(18) + t, (1150, 1830, 2720), .18, .2, 26) for t in (.35, .8, 1.25)]; thud(T(18, 2.5), .7, 62); siz = lambda d: filt(nz(d), 4200, 13000) * (.5 + .5 * np.abs(filt(nz(d), None, 30) * 12).clip(0, 1)); bubbles(T(19), T(20), .45, 20); bed(T(19), T(20), siz(BAR), .22, .05, .3); x = tt(.3); put(filt(nz(.3), 1600, 7600) * (rs.rand(len(x)) > .93) * np.exp(-x * 9) * 3, T(19, 2), .8, 'foley', 0, .1); thud(T(19, 2), .5, 80, False)
def pluck(t, f, g): x = tt(1.6); put(np.sin(2 * np.pi * f * x) * np.exp(-x * 4) + .3 * np.sin(2 * np.pi * f * 3.93 * x) * np.exp(-x * 18), t, g, 'tone', rs.uniform(-.4, .4), .5)
# follow the smoke: air rising, through the cloud, out over the island
whoosh(T(20), .6, .35, (200, 2600)); bed(T(20), T(20, 2), siz(2 * BT), .25, .05, .8); bed(T(20), T(20, 2), crackle(2 * BT, 18), .5, .02, .6); L = T(21, 2) - T(20, 1); u = np.linspace(0, 1, int(L * SR)); bed(T(20, 1), T(21, 2), sweep(nz(L), 260, 1900, .7) * np.sin(np.pi * u ** 1.5) ** 2, .75, .2, .4); put(boom(60, 40, 2.4, 4, 0), T(21), .42, 'tone', rv=.5)
w = tt(3 * BAR); bed(T(21), T(24), np.stack([filt(nz(3 * BAR), 180, 1100), filt(nz(3 * BAR), 180, 1100)], 1) * (.45 + .55 * np.sin(w * 1.25) ** 2)[:, None], .17, .8, 1.6)
x = tt(3 * BAR); pad = sum(np.sin(2 * np.pi * f * x + i) * (.6 + .4 * np.sin(x * .7 + i)) for i, f in enumerate((116.5, 174.6, 233.1, 293.7, 349.2))) / 5; bed(T(21), T(24), pad, .34, 1.2, 1.8, 'tone')
for k, f in enumerate((233.1, 293.7, 349.2, 466.2, 587.3, 698.5)): pluck(T(21, 2 + k), f, .3)
[pluck(T(23), f, .26) for f in (233.1, 349.2, 466.2, 587.3)]; put(boom(58, 36, 2.2, 4, 0), T(23), .5, 'tone', rv=.5)
# ---- song edit, ducked a touch under the big hits ----
src = load(song_f); song = np.zeros((N + 6 * SR, 2))
for c in S['SONG']:
    f = int(c['from'] * SR); n = int(c['len'] * SR); pre = int(.006 * SR); i = int(round(c['at'] * SR)); x = src[f:f + n].copy(); m = min(pre, n); x[:m] *= np.linspace(0, 1, m)[:, None] if c['at'] else 1; fo = int(c.get('fade', .006) * SR); x[-fo:] *= np.linspace(1, 0, fo)[:, None]; song[i:i + len(x)] += x
q = int((S['SONG'][2]['from'] + S['SONG'][2]['len']) * SR); dd = .85; u = np.linspace(0, 1, int(dd * SR)); pos = q + dd * SR * (u - u * u / 2); ip = pos.astype(int); fr_ = (pos - ip)[:, None]; stop = (src[ip] * (1 - fr_) + src[ip + 1] * fr_) * (1 - u ** 3)[:, None]; a_ = int(S['STOP'] * SR); song[a_:a_ + len(stop)] += stop # tape-stop
dk = np.ones(len(song)); t_ = np.arange(len(song)) / SR
for h in S['HITS']:
    i = int(h[0] * SR); n = int(.32 * SR); a = min(.72, .6 * h[1]); dk[i:i + n] = np.minimum(dk[i:i + n], 1 - a * np.exp(-np.arange(n) / SR * 10))
calm = np.interp(t_, [0, T(2) - .05, T(2), T(9, 3), T(12), T(16), T(16) + .4, DUR], [1.75, 1.6, 1, 1, 1, 1, 1.9, 1.9]); song *= (dk * calm * np.interp(t_, [0, T(22), T(23, 2), DUR], [1, 1, .35, .1]))[:, None] # the song sinks under the sea instead of stopping
ir = np.stack([filt(nz(2.6), 180, 6500) for _ in 'lr'], 1) * np.exp(-tt(2.6) * 2.9)[:, None]; ir /= np.sqrt((ir ** 2).sum(0)); wet = np.stack([fftconvolve(send[:, c], ir[:, c])[:len(send)] for c in (0, 1)], 1)
G = dict(hit=.72, fx=.56, foley=.66, bed=.55, tone=.6); layers = sum(buses[k] * G[k] for k in G) + wet * .5
g = np.ones(len(song)); g[int(T(11, 2) * SR):int(T(11, 3) * SR) - 200] = 0; k = int(.12 * SR); i = int(T(11, 2) * SR); g[i - k:i] = np.linspace(1, 0, k); layers *= g[:, None] # real silence before the eyes open
mx = song * .8 + layers; e = np.interp(t_, [0, DUR - 1.3, DUR - .02], [1, 1, 0]); mx *= e[:, None]; mx = filt(mx, 26)
def limit(x, c=.79): # look-ahead peak limiter
    from scipy.ndimage import maximum_filter1d, uniform_filter1d
    p = np.abs(x).max(1); g = np.minimum(1, c / np.maximum(maximum_filter1d(p, 480), 1e-6)); return x * uniform_filter1d(g, 480)[:, None]
mx = limit(mx * .78)[:N]
import soundfile as sf
for nme, x in (('', mx), ('.song', song[:N] * .8), ('.layers', layers[:N])): sf.write(out_f.replace('.wav', nme + '.wav'), x, SR, subtype='FLOAT')
db = lambda x: 20 * np.log10(np.sqrt((x ** 2).mean()) + 1e-9)
for b in range(24): a, z = int(T(b) * SR), int(T(b + 1) * SR); print(f"bar {b:2d}  song {db(song[a:z]*.8):6.1f}  layers {db(layers[a:z]):6.1f}  mix {db(mx[a:z]):6.1f}")
L2 = [(round(h[0], 2), round(db(layers[int(h[0]*SR):int((h[0]+.14)*SR)]) - db(song[int(h[0]*SR):int((h[0]+.14)*SR)] * .8), 1)) for h in S['HITS']]; print('layer minus song, first 140 ms of each hit:', L2)
print('hole', db(mx[int(T(11, 2.3) * SR):int(T(11, 2.9) * SR)]), 'peak', np.abs(mx).max())
