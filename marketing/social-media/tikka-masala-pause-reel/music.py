"""12 s loop, 120 bpm: hand drums, a plucked string at the India end of each trip and a soft
reed drone near Scotland. Everything is synthesised here; notes past the end wrap to the start,
so the loop has no seam. Usage: python3 music.py out.wav"""
import sys, wave, numpy as np
SR, DUR = 48000, 12.0
N = int(SR * DUR); mix = np.zeros((N, 2)); rng = np.random.default_rng(39)
f = lambda n: 440 * 2 ** ((n - 69) / 12)
def put(t, y, vol=1, pan=0):
    i = (int(round(t * SR)) + np.arange(len(y))) % N
    np.add.at(mix[:, 0], i, y * vol * np.sqrt((1 - pan) / 2)); np.add.at(mix[:, 1], i, y * vol * np.sqrt((1 + pan) / 2))
def pluck(n, d=1.1, bright=.55):
    p = int(SR / f(n)); b = rng.uniform(-1, 1, p); b = b * bright + np.roll(b, 1) * (1 - bright); out = np.empty(int(SR * d))
    for i in range(0, len(out), p):
        k = min(p, len(out) - i); out[i:i + k] = b[:k]; b = .996 * (.5 * b + .5 * np.roll(b, 1))
    out -= out.mean(); out[-900:] *= np.linspace(1, 0, 900); return out
def drum(f0, f1, d, snap):
    t = np.arange(int(SR * d)) / SR; fr = f1 + (f0 - f1) * np.exp(-t * 28)
    return np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t * 5.5 / d) + snap * rng.normal(0, 1, len(t)) * np.exp(-t * 260)
def shaker(d=.05):
    t = np.arange(int(SR * d)) / SR; return np.diff(rng.normal(0, 1, len(t) + 1)) * np.exp(-t * 90)
def reed(n, d):
    t = np.arange(int(SR * d)) / SR; v = f(n) * (1 + .003 * np.sin(2 * np.pi * 5.5 * t)); ph = 2 * np.pi * np.cumsum(v) / SR
    y = sum(np.sin(k * ph) / k ** 1.15 for k in range(1, 9)); e = np.minimum(1, t / .05) * np.minimum(1, (d - t) / .12); return y * e * .4
def bell(n, d=1.0):
    t = np.arange(int(SR * d)) / SR; return sum(a * np.sin(2 * np.pi * f(n) * r * t) * np.exp(-t * k) for r, a, k in ((1, 1, 5), (2.76, .5, 8), (5.4, .25, 14))) * np.minimum(1, t / .002)
B = .5
for beat in range(24):
    t = beat * B; q = beat % 4
    if q in (0, 2): put(t, drum(150, 62, .34, .05), .60)
    if q == 2: put(t + .75 * B, drum(150, 66, .25, .04), .36)
    for s, v in ((0, .10), (.5, .16), (.25, .05), (.75, .07)): put(t + s * B, shaker(), v, .35)
    for s, v in ((.5, .20), (.75, .12)) if q % 2 == 0 else ((0, .30), (.5, .14)): put(t + s * B, drum(420, 330, .13, .12), v, -.3)
# The pin is over India at 0, 4, 8 s and passes Glasgow at frames 51-52 and 68-69 of each 120.
phr = [(50, 0), (57, .5), (62, 1), (66, 1.5), (69, 2), (67, 2.5), (66, 3), (62, 3.5)]
alt = [(50, 0), (57, .5), (62, 1), (69, 1.5), (72, 2), (69, 2.5), (67, 3), (66, 3.5)]
for c in range(3):
    t0 = c * 4.0
    for n, b in (alt if c == 1 else phr): put(t0 + b * B, pluck(n), .42, -.15); put(t0 + b * B, pluck(n + 12, .7, .8), .10, .3)
    for n, b in ((62, 4), (69, 5), (66, 6), (62, 7)): put(t0 + b * B, pluck(n, .8), .30, -.15)
    put(t0 + 1.35, reed(50, 1.3), .09); put(t0 + 1.35, reed(57, 1.3), .07)
    for n, s, d in ((69, 1.5, .24), (71, 1.75, .12), (74, 1.875, .36), (71, 2.25, .24), (69, 2.5, .2)): put(t0 + s, reed(n, d), .10, .15)
    for fr, n in ((51, 86), (68, 90)): put(t0 + fr / 30, bell(n), .20, .1)
mix = np.tanh(mix * 1.15); mix *= 10 ** (-3 / 20) / np.abs(mix).max()
w = wave.open(sys.argv[1], "wb"); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype("<i2").tobytes()); w.close()
