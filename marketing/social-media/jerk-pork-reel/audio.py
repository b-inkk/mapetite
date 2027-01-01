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
loud = lambda t: t < T(9, 3) - .01 or T(12) - .01 < t < T(16) - .01
def blow(t, g=.4): x = tt(.34); put(filt(nz(.34), 500, 2600) * np.sin(np.pi * np.clip(x / .34, 0, 1)) ** 1.5, t - .03, g, 'foley', 0, .05); put(crackle(.4, 60), t + .02, g * 1.6, 'foley')
for h in S['HITS']: # every picture hit gets a body in the sound; every camera snap gets air
    if loud(h[0]): slam(h[0], .28 + .72 * h[1] if h[1] < 1.35 else h[1] * .95, h[1] >= 1.35); whoosh(h[0], .2, .16 + .2 * h[1], (500, 5200), (-.5, .5) if int(h[0] / BT) % 2 else (.5, -.5))
bed(0, T(2), np.stack([filt(nz(T(2)), 60, 260)] * 2, 1), .3, .05, .3); bed(0, T(2), crackle(T(2), 22), .7, .01)
metal(0, (58, 117, 174, 311), 1.6, .8, 2.6); [boots(T(0, k), 1.0) for k in (0, 1)]; [heart(T(0, k), .7) for k in range(4)]; bed(0, T(1), filt(nz(BAR), 2200, 8000), .16, .02, .2); x = tt(BAR); bed(0, T(1), np.sin(2 * np.pi * 1174.7 * x) * (.4 + .6 * x / BAR), .07, .02, .05, 'tone')
[blow(T(1, k), .6) for k in range(4)]; riser(T(0, 2), T(2) - .05, .6); whoosh(T(2), 1.0, .8, (150, 6000))
thunder(T(2), .8); bed(T(2), T(4), rain(T(2)), 1.1); [step(T(2) + i * BT / 2, .6 if i % 2 == 0 else .35, (-1) ** i * .3, True) for i in range(16)]; thunder(T(3, 2), .5)
for k in range(4): whoosh(T(4, k) + .18, .34, .5, (4200, 260)); boots(T(4, k), .5 + .2 * k); metal(T(4, k), (49 + 9 * k, 98, 147), .9, .3, 4)
for k in range(3): thud(T(5, k), 1.5, 40 - 3 * k); whoosh(T(5, k), .2, .4, (200, 1600)); [metal(T(5, k) + .05 + rs.rand() * .3, (rs.uniform(700, 1700),), .05, .07, 70) for _ in range(14)]
whoosh(T(5, 3) + .1, .3, .7, (120, 1800)); bed(T(5, 3), T(6), crackle(BT, 50), 1.3, .02); put(boom(80, 40, .9, 5, 0), T(5, 3), .7, 'foley')
[thud(T(6) + i * .102, .34 if i % 3 else .5, 58) for i in range(12)]; rustle(T(6), 1.1, .5); metal(T(6, 2), (1480, 2930, 4410, 6100), .6, .6, 9); thud(T(6, 2), .9, 60, False); thud(T(6, 3), 1.2, 42); [metal(T(6, 3) + .05 + rs.rand() * .35, (rs.uniform(1500, 3800),), .06, .12, 60) for _ in range(26)]
thud(T(7), 1.0, 44); bed(T(7), T(7, 2), crackle(2 * BT, 40), 1.1); rustle(T(7, 1), .5, .7); thud(T(7, 2), 1.6, 36); bed(T(7, 2) - .03, T(7, 3), filt(nz(BT), 300, 3200), .7, .02, .4); [boots(T(7, k), .25) for k in range(4)]
# they come up over the bank: seven steps, each one heavier
for k in range(7): t = T(8, k); g = .5 + .2 * k; boots(t, g); boots(t + .03, g * .6); thud(t, .35 + .08 * k, 50); heart(t, .3 + .07 * k); metal(t, (55, 82, 110 + 6 * k), .8, .12 + .07 * k, 3.5); metal(t + .02, (2100, 3170, 4480), .2, .03 + .02 * k, 22)
bed(T(8), T(9, 3), crackle(7 * BT, 30) * np.linspace(.2, 1.3, int(7 * BT * SR)), .9, .1, .05); riser(T(8, 1), T(9, 3) - .02, .85, (120, 5200))
# the hole: crack, hiss, pulse, one note climbing with the camera
hole = T(9, 3); metal(hole + .1, (1900, 2750), .09, .5, 50); metal(hole + .34, (1500, 2300), .09, .4, 50); metal(hole + .47, (2100, 3100), .07, .3, 60); L = T(11) - hole; x = tt(L); u = x / L
bed(hole, T(11), sweep(nz(L), 2600, 7200, .25) * (.25 + .75 * u), .34, .1, .02); fr = 587.3 * 2 ** (u * 1.0); ph = 2 * np.pi * np.cumsum(fr) / SR; bed(hole, T(11), (np.sin(ph) * .5 + np.sin(ph * 1.006) * .45 + .15 * np.sin(2 * ph)) * (.15 + .85 * u ** 1.6), .2, .3, .01, 'tone')
[heart(T(9, 3 + k), .8 + .12 * k) for k in range(5)]; bed(T(10, 1), T(11), crackle(3 * BT, 18), .9); put(filt(nz(.5), 500, 1900) * np.sin(np.pi * tt(.5) / .5) ** 2, T(10, 2.2), .4, 'foley') # a sniff
slam(T(11), 1.25, True); metal(T(11), (880, 932, 1245, 1865), 1.2, .55, 3); whoosh(T(11), .2, .6, (400, 5000)); put(boom(90, 44, .5, 9, 0), T(11, 3), .6, 'tone')
# second drop
r = sweep(nz(.5), 300, 9000) * np.linspace(0, 1, int(.5 * SR)) ** 3; put(r, T(12) - .5, .6, 'fx')
thunder(T(12), .7); [rustle(T(12) + k * .07, .8, .6, (-.8, .7, 0, -.4, .5)[k]) for k in range(5)]; whoosh(T(12, 2), .35, .6); rustle(T(12, 2), 1.1, .55)
horn(T(13) + .02, [(0, .34, 233.1), (.37, 1.3, 311.1)], .62); horn(T(13) + .02, [(0, .34, 116.5), (.37, 1.3, 155.6)], .3); whoosh(T(13, 2), .4, .7); bed(T(13, 2), T(14), rain(2 * BT), .8); [step(T(13, 2) + i * .135, .4, (-1) ** i * .5, True) for i in range(9)]; metal(T(13, 2) + .62, (900, 2210, 3330), .4, .3, 14)
for k in range(4): whoosh(T(14, k), .2, .45, (600, 6000)); metal(T(14, k), (74, 148, 222, 391), 1.2, .5, 3.5)
thunder(T(14, 2), .8); [boots(T(15, k), .8 - .3 * k) for k in (0, 1)]; whoosh(T(15, 2), .5, .5, (900, 200)); metal(T(15, 2), (310, 742, 1180, 2050, 3160), 1.3, .6, 5); thud(T(15, 2), .9, 40); metal(T(15, 2) + .2, (742, 1180, 2050), .5, .2, 10)
# dawn, today
x = tt(2 * BAR + .6); pad = sum(np.sin(2 * np.pi * f * x + i) * (.6 + .4 * np.sin(x * .9 + i)) for i, f in enumerate((116.5, 174.6, 233.1, 293.7, 349.2))) / 5; bed(T(16), T(18, 1), pad, .3, .9, .7, 'tone')
def bird(t, g, pan): 
    for k in range(rs.randint(2, 5)): x = tt(.09); put(np.sin(2 * np.pi * np.cumsum(rs.uniform(2600, 3600) * (1 + .25 * np.sin(x * 50))) / SR) * np.sin(np.pi * x / .09), t + k * .13, g, 'foley', pan, .5)
[bird(t, .07, p) for t, p in ((T(16) + .7, -.6), (T(16, 3), .6), (T(17, 2), -.4), (T(18) + .3, .7))]; bed(T(16), T(18), np.stack([filt(nz(2 * BAR), 300, 1600), filt(nz(2 * BAR), 300, 1600)], 1), .05, .8, .3)
w = tt(BAR); bed(T(18), T(19), filt(nz(BAR), 250, 2600) * (.4 + .6 * np.sin(w * 1.5) ** 2), .22, .1, .3); siz = lambda d: filt(nz(d), 4200, 13000) * (.5 + .5 * np.abs(filt(nz(d), None, 30) * 12).clip(0, 1)); bed(T(18), T(19), siz(BAR), .18, .05); bed(T(19), T(20), siz(BAR), .5, .02, .25); bed(T(19), T(20), crackle(BAR, 30), .7)
slam(T(18), .4); whoosh(T(18), .6, .4, (300, 5000)); whoosh(T(19), .4, .4); slam(T(19), .45); metal(T(19, 2), (1480, 2930, 4410), .7, .5, 8); thud(T(19, 2), 1.1, 50, False); slam(T(19, 2), .8)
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
dk = np.ones(len(song)); t_ = np.arange(len(song)) / SR
for h in S['HITS']:
    i = int(h[0] * SR); n = int(.32 * SR); a = min(.72, .6 * h[1]); dk[i:i + n] = np.minimum(dk[i:i + n], 1 - a * np.exp(-np.arange(n) / SR * 10))
calm = np.interp(t_, [0, T(2) - .05, T(2), T(9, 3), T(12), T(16), T(16) + .4, DUR], [1.35, 1.3, 1, 1, 1, 1, 1.9, 1.9]); song *= (dk * calm * np.interp(t_, [0, T(22), T(23, 2), DUR], [1, 1, .35, .1]))[:, None] # the song sinks under the sea instead of stopping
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
