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
bed(0, T(2), np.stack([filt(nz(T(2)), 60, 260)] * 2, 1), .25, .05, .3); bed(0, T(1), crackle(T(1)), .55, .02); [heart(T(0, k), .5) for k in (0, 1, 2, 3)]; whoosh(T(0, 2), .4, .3); slam(T(0, 2), .35)
slam(T(1), .45); [boots(T(1, k), .55) for k in range(4)]; slam(T(1, 2), .4); riser(T(0, 2), T(2) - .05, .5); whoosh(T(2), 1.0, .75, (150, 6000))
slam(T(2), 1.25, True); thunder(T(2), .8); bed(T(2), T(4), rain(T(2)), 1.1); [step(T(2) + i * .139, .32, (-1) ** i * .3, True) for i in range(int(2 * BAR / .139))]
for b in (T(2, 2), T(3), T(3, 2), T(4, 2), T(5, 2)): whoosh(b, .32, .5)
slam(T(2, 2), .6); slam(T(3), .6); slam(T(3, 2), .75); thunder(T(3, 2), .45)
whoosh(T(4), .4, .5); slam(T(4), .95); [boots(T(4, k), 1.0) for k in range(4)]; slam(T(4, 1), .35); slam(T(4, 2), .9); [metal(T(4, k) + .01, (2100, 3170, 4480), .25, .1, 20) for k in range(4)]
slam(T(5), 1.0); bed(T(5), T(6), crackle(BAR, 40), 1.0); bed(T(5), T(6), filt(nz(BAR), 80, 500), .35); [boots(T(5, k), .6) for k in (0, 1)]; slam(T(5, 2), .8)
for k in range(5): whoosh(T(5, 2) + .22 + k * .22, .14, .3, (500, 2600), (-.2, .4)) # flag snaps
for k in range(4): rustle(T(6, k) - .06, .3, .4, (-.5, .3, .6, -.2)[k]); slam(T(6, k), .32 + k * .1); metal(T(6, k), (1320, 1985, 2640), .5, .09, 9)
whoosh(T(7), .3, .5); slam(T(7), .7); [thud(T(7) + i * .11, .3, 60) for i in range(11)]; rustle(T(7), 1.1, .5)
metal(T(7, 2), (1480, 2930, 4410, 6100), .6, .5, 9); thud(T(7, 2), .8, 60, False); slam(T(7, 2), .7); thud(T(7, 3), 1.0, 44); slam(T(7, 3), .8); [metal(T(7, 3) + .05 + rs.rand() * .35, (rs.uniform(1500, 3800),), .06, .12, 60) for _ in range(26)]
for k in range(4): whoosh(T(8, k), .22, .28, (200, 1800)); thud(T(8, k), 1.05, 42); slam(T(8, k), .45)
bed(T(8, 3), T(9, 2), crackle(3 * BT, 34), 1.0)
for k, g in ((0, .9), (1, .8), (2, 1.25)): thud(T(9, k), g, 40); slam(T(9, k), .5 + .15 * k)
bed(T(9, 2) - .05, T(9, 3), filt(nz(BT), 400, 3500), .5, .02, .4); [boots(T(8) + i * BT, .22) for i in range(8)]
# the breath: everything gone but pulse, hiss and one thin note
hole = T(9, 3); L = T(11, 1.6) - hole; x = tt(L); air = sweep(nz(L), 3200, 7200, .25) * np.linspace(.15, 1, len(x)) ** 1.5; bed(hole, T(11), air, .3, .2, .05)
n = sum(np.sin(2 * np.pi * f * x * (1 + .0)) * a for f, a in ((1174.7, .5), (1181, .4), (2349, .12))) * np.linspace(.2, 1, len(x)) ** 1.6; bed(hole, T(11), n, .16, .4, .03, 'tone'); [heart(T(10, k), .8 + .1 * k) for k in (0, 1, 2, 3)]; bed(T(10, 2), T(11), crackle(2 * BT, 14), .6)
metal(T(10, 3), (880, 1244, 1760), .9, .2, 5); whoosh(T(10, 3), .18, .35, (400, 2400)); whoosh(T(11), .25, .5, (200, 1500)); thud(T(11), 1.5, 36); slam(T(11), .6)
bed(T(11), T(11, 1.5), filt(nz(1.5 * BT), 2500, 9000) * np.exp(-tt(1.5 * BT) * 5), .7, .005, .2); heart(T(11, 1), .45); put(boom(90, 44, .5, 9, 0), T(11, 3), .5, 'tone')
# second drop
r = sweep(nz(.5), 300, 9000) * np.linspace(0, 1, int(.5 * SR)) ** 3; put(r, T(12) - .5, .6, 'fx')
slam(T(12), 1.5, True); thunder(T(12), .7); [rustle(T(12) + k * .07, .8, .6, (-.8, .7, 0, -.4, .5)[k]) for k in range(5)]; whoosh(T(12, 2), .35, .6); slam(T(12, 2), .85); rustle(T(12, 2), 1.1, .55)
horn(T(13) + .02, [(0, .34, 233.1), (.37, 1.3, 311.1)], .62); horn(T(13) + .02, [(0, .34, 116.5), (.37, 1.3, 155.6)], .3); slam(T(13), .55); whoosh(T(13, 2), .4, .7); slam(T(13, 2), 1.15); slam(T(13, 3), .6); bed(T(13, 2), T(14), rain(2 * BT), .8); [step(T(13, 2) + i * .135, .4, (-1) ** i * .5, True) for i in range(9)]; metal(T(13, 2) + .62, (900, 2210, 3330), .4, .3, 14)
for k in range(4): whoosh(T(14, k), .2, .45, (600, 6000)); slam(T(14, k), (.9, .55, .7, .7)[k]); metal(T(14, k), (74, 148, 222, 391), 1.2, .5, 3.5)
thunder(T(14, 2), .8); slam(T(15), .8); [boots(T(15, k), .8 - .3 * k) for k in (0, 1)]; whoosh(T(15, 2), .5, .5, (900, 200)); slam(T(15, 2), 1.35, True); metal(T(15, 2), (310, 742, 1180, 2050, 3160), 1.3, .6, 5); thud(T(15, 2), .9, 40); metal(T(15, 2) + .2, (742, 1180, 2050), .5, .2, 10)
# dawn, today
x = tt(2 * BAR + .6); pad = sum(np.sin(2 * np.pi * f * x + i) * (.6 + .4 * np.sin(x * .9 + i)) for i, f in enumerate((116.5, 174.6, 233.1, 293.7, 349.2))) / 5; bed(T(16), T(18, 1), pad, .3, .9, .7, 'tone')
def bird(t, g, pan): 
    for k in range(rs.randint(2, 5)): x = tt(.09); put(np.sin(2 * np.pi * np.cumsum(rs.uniform(2600, 3600) * (1 + .25 * np.sin(x * 50))) / SR) * np.sin(np.pi * x / .09), t + k * .13, g, 'foley', pan, .5)
[bird(t, .07, p) for t, p in ((T(16) + .7, -.6), (T(16, 3), .6), (T(17, 2), -.4), (T(18) + .3, .7))]; bed(T(16), T(18), np.stack([filt(nz(2 * BAR), 300, 1600), filt(nz(2 * BAR), 300, 1600)], 1), .05, .8, .3)
w = tt(BAR); bed(T(18), T(19), filt(nz(BAR), 250, 2600) * (.4 + .6 * np.sin(w * 1.5) ** 2), .22, .1, .3); siz = lambda d: filt(nz(d), 4200, 13000) * (.5 + .5 * np.abs(filt(nz(d), None, 30) * 12).clip(0, 1)); bed(T(18), T(19), siz(BAR), .18, .05); bed(T(19), T(20), siz(BAR), .5, .02, .25); bed(T(19), T(20), crackle(BAR, 30), .7)
slam(T(18), .4); whoosh(T(18), .6, .4, (300, 5000)); whoosh(T(19), .4, .4); slam(T(19), .45); metal(T(19, 2), (1480, 2930, 4410), .7, .5, 8); thud(T(19, 2), 1.1, 50, False); slam(T(19, 2), .8)
def pluck(t, f, g): x = tt(.8); put(np.sin(2 * np.pi * f * x) * np.exp(-x * 9) + .35 * np.sin(2 * np.pi * f * 3.93 * x) * np.exp(-x * 24), t, g, 'tone', rs.uniform(-.3, .3), .3)
whoosh(T(20), .4, .4)
for k, f in enumerate((233.1, 293.7, 349.2, 466.2)): pluck(T(20, k), f, .5); thud(T(20, k), .45, 70, False); k and whoosh(T(20, k), .28, .22, (500, 3000))
slam(T(20, 2), .35); whoosh(T(21), .45, .5); slam(T(21), 1.0, True); [pluck(T(21), f, .42) for f in (233.1, 349.2, 466.2, 587.3)]; horn(T(21) + .03, [(0, 1.5, 233.1)], .22)
# ---- song edit, ducked a touch under the big hits ----
src = load(song_f); song = np.zeros((N + 6 * SR, 2))
for c in S['SONG']:
    f = int(c['from'] * SR); n = int(c['len'] * SR); pre = int(.006 * SR); i = int(round(c['at'] * SR)); x = src[f:f + n].copy(); m = min(pre, n); x[:m] *= np.linspace(0, 1, m)[:, None] if c['at'] else 1; fo = int(c.get('fade', .006) * SR); x[-fo:] *= np.linspace(1, 0, fo)[:, None]; song[i:i + len(x)] += x
dk = np.ones(len(song)); t_ = np.arange(len(song)) / SR
for h in S['HITS']:
    i = int(h[0] * SR); n = int(.32 * SR); a = min(.72, .6 * h[1]); dk[i:i + n] = np.minimum(dk[i:i + n], 1 - a * np.exp(-np.arange(n) / SR * 10))
calm = np.interp(t_, [0, T(2) - .05, T(2), T(9, 3), T(12), T(16), T(16) + .4, DUR], [1.35, 1.3, 1, 1, 1, 1, 1.9, 1.9]); song *= (dk * calm)[:, None]
ir = np.stack([filt(nz(2.6), 180, 6500) for _ in 'lr'], 1) * np.exp(-tt(2.6) * 2.9)[:, None]; ir /= np.sqrt((ir ** 2).sum(0)); wet = np.stack([fftconvolve(send[:, c], ir[:, c])[:len(send)] for c in (0, 1)], 1)
G = dict(hit=.95, fx=.72, foley=.85, bed=.55, tone=.6); layers = sum(buses[k] * G[k] for k in G) + wet * .5
g = np.ones(len(song)); g[int(T(11, 2.1) * SR):int(T(11, 3) * SR) - 200] = 0; k = int(.12 * SR); i = int(T(11, 2.1) * SR); g[i - k:i] = np.linspace(1, 0, k); layers *= g[:, None] # real silence before the eyes open
mx = song * .8 + layers; e = np.interp(t_, [0, DUR - .9, DUR - .02], [1, 1, 0]); mx *= e[:, None]; mx = filt(mx, 26)
def limit(x, c=.79): # look-ahead peak limiter
    from scipy.ndimage import maximum_filter1d, uniform_filter1d
    p = np.abs(x).max(1); g = np.minimum(1, c / np.maximum(maximum_filter1d(p, 480), 1e-6)); return x * uniform_filter1d(g, 480)[:, None]
mx = limit(mx * .78)[:N]
import soundfile as sf
for nme, x in (('', mx), ('.song', song[:N] * .8), ('.layers', layers[:N])): sf.write(out_f.replace('.wav', nme + '.wav'), x, SR, subtype='FLOAT')
db = lambda x: 20 * np.log10(np.sqrt((x ** 2).mean()) + 1e-9)
for b in range(22): a, z = int(T(b) * SR), int(T(b + 1) * SR); print(f"bar {b:2d}  song {db(song[a:z]*.8):6.1f}  layers {db(layers[a:z]):6.1f}  mix {db(mx[a:z]):6.1f}")
L2 = [(round(h[0], 2), round(db(layers[int(h[0]*SR):int((h[0]+.14)*SR)]) - db(song[int(h[0]*SR):int((h[0]+.14)*SR)] * .8), 1)) for h in S['HITS']]; print('layer minus song, first 140 ms of each hit:', L2)
print('hole', db(mx[int(T(11, 2.3) * SR):int(T(11, 2.9) * SR)]), 'peak', np.abs(mx).max())
