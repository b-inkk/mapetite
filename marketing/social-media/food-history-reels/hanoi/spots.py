# Hanoi: a blade, a cleaver, boots, oil and fire
loud = lambda t: t < T(9, 3) - .01 or T(12) - .01 < t < T(16) - .01
def sizzle(t0, t1, g=.5): L = t1 - t0; bed(t0, t1, siz(L), g, .03, .2); bed(t0, t1, crackle(L, 60), g * .8, .03, .2)
def match_(t, g=1.): x = tt(.7); put(filt(nz(.7), 1800, 12000) * (np.clip(x * 40, 0, 1) * np.exp(-x * 9) + .6 * np.clip((x - .12) * 12, 0, 1) * np.exp(-np.clip(x - .12, 0, 1) * 5)), t, g, 'foley', .1, .15)
for h in S['HITS']:
    if loud(h[0]): slam(h[0], .24 + .6 * h[1] if h[1] < 1.35 else h[1] * .95, h[1] >= 1.35); whoosh(h[0], .2, .14 + .18 * h[1], (500, 5200), (-.5, .5) if int(h[0] / BT) % 2 else (.5, -.5))
drum(0, 1.1, 60); riser(0, T(0, 1), .6, (200, 6000), False); blade(T(0, 1), 1.9); thud(T(0, 1), 1.3, 46, False); put(boom(110, 30, 1.6, 6, .8), T(0, 1), 1., 'foley', rv=.5); [chop_(T(0, k), 1.3) for k in (2, 3)]; [metal(T(0, k), (1870, 2960, 4420), .25, .4, 16) for k in (2, 3)]; sizzle(T(0, 2), T(1), .55)
sizzle(T(1), T(2), .25); yell(T(1), 2.2, .1, 7); [metal(T(1, k) + .1, (1850, 2930, 4320), .25, .18, 18) for k in (0, 1.5, 2.7)]; [heart(T(1, k), .5) for k in range(4)]; riser(T(0, 3), T(2) - .05, .6); whoosh(T(2), 1., .8, (150, 6000))
[boots(T(2, k * .5), .8 if k % 2 else 1.1) for k in range(8)]; [drum(T(2, k), .7, 84) for k in range(4)]; horn(T(2), [(0, .3, 349.2), (.31, .3, 349.2), (.62, .9, 466.2)], .4); [metal(T(3, k) + .02, (1320, 2100, 3350), .18, .5, 20) for k in (0, 1)]; yell(T(3), .9, .18); [heart(T(3, k), .7) for k in (1, 2, 3)]
bed(T(4), T(5), filt(nz(BAR), 3200, 11000), .2, .02, .2); [step(T(4) + i * BT / 2, .6, (-1) ** i * .3, True) for i in range(4)]; [boots(T(4, 2 + k * .5), .7) for k in range(4)]; thunder(T(4), .5)
creak(T(5), .5, 1., 140); thud(T(5, .35), .8, 60); thud(T(5, 1), 1.2, 52, False); metal(T(5, 1), (620, 1130, 1710), .6, .5, 8); gong(T(5), .4); yell(T(5, 1), .9, .2); sizzle(T(5, 1), T(7), .5)
sizzle(T(6), T(6, 2), .9); [whoosh(T(6, k), .3, .5, (300, 2600)) for k in (0, 1)]; rustle(T(6, 1), .4, .9); rustle(T(6, 3), .35, .9, .3); [heart(T(6, k), .6) for k in (2, 3)]
sizzle(T(7), T(8), .25); yell(T(7), 1.4, .16, 8); metal(T(7, 1.5), (2310, 3470, 5120), .3, .3, 12); [metal(T(7, k) + .06, (1320, 2100, 3350), .15, .4, 24) for k in (1, 3)]
for k in range(14): boots(T(8, k * .5), .35 + .07 * k)
[drum(T(8, k), .6 + .09 * k, 70) for k in range(7)]; [heart(T(8, k) + .06, .4 + .07 * k) for k in range(7)]; riser(T(8, 1), T(9, 3) - .02, .85, (120, 5200))
# the cold kitchen
h0 = T(9, 3); L = T(11) - h0; u = np.linspace(0, 1, int(L * SR)); bed(h0, T(11), np.stack([sweep(nz(L), 260, 360, .8), sweep(nz(L), 340, 240, .8)], 1), .35, .1, .2); thud(h0 + .05, 1., 44); [metal(t, (1240, 1985), .8, .1, 4) for t in (T(10) + .1, T(10, 1.6))]; ph = 2 * np.pi * np.cumsum(293.7 * 2 ** (-u * .2)) / SR; bed(h0, T(11), (np.sin(ph) * .5 + np.sin(ph * 1.005) * .45) * (.25 + .5 * u), .2, .4, .01, 'tone'); [heart(T(9, 3 + k), .5 + .08 * k) for k in range(5)]; rustle(T(10, 2.8), .3, .4)
match_(T(11) - .02, 1.5); slam(T(11), .8); x = tt(1.1); put(filt(nz(1.1), 90, 1400) * np.clip(x * 9, 0, 1) * np.exp(-x * 3), T(11) + .08, 1.1, 'foley', 0, .2); bed(T(11), T(11, 2), crackle(2 * BT, 50), .9, .05, .02); put(boom(90, 44, .5, 9, 0), T(11, 3), .6, 'tone')
# 1908
r = sweep(nz(.5), 300, 9000) * np.linspace(0, 1, int(.5 * SR)) ** 3; put(r, T(12) - .5, .6, 'fx'); roar(T(12), 1.8, 1.2); gong(T(12), 1.); [drum(T(12, k), .9) for k in range(4)]; bubbles(T(12), T(13), .5, 24); sizzle(T(12), T(13), .5); x = tt(1.1); put(filt(nz(1.1), 5000, 14000) * np.sin(np.pi * x / 1.1), T(12, 2), .35, 'foley', 0, .1); whoosh(T(12, 2), .4, .6)
yell(T(13), .8, .2, 8); [thud(T(13, k), .8, 64) for k in (.05, .45, 1, 1.25, 1.5, 1.85, 2.05, 2.25, 2.55, 2.85, 3.05, 3.35)]; [metal(T(13, k) + .05, (rs.uniform(1800, 2600), 3470, 5120), .3, .3, 12) for k in (.05, 1, 1.5, 2.05, 2.55, 3.05)]; [drum(T(13, k), .8) for k in range(4)]
horn(T(14), [(0, 1.2, 174.6)], .4); [drum(T(14, k), 1.1, 56) for k in range(4)]; riser(T(14, 1), T(14, 3), .6, (200, 6000), False); blade(T(14, 3), 1.9); thud(T(14, 3), 1.2, 46, False); put(boom(110, 30, 1.6, 6, .8), T(14, 3), 1., 'foley', rv=.5)
[roar(T(15, k), .9, 1.) for k in range(4)]; yell(T(15), BAR, .95, 20); gong(T(15), .9); sizzle(T(15), T(16), .7); [drum(T(15, k), .9) for k in range(4)]
# after
[bird(t, .07, p) for t, p in ((T(16) + .3, -.6), (T(16, 2), .6), (T(18) + .2, .4))]; [boots(T(16, k), .3 - .07 * k) for k in range(4)]; sizzle(T(16), T(18), .2); [metal(T(17) + t, (1850, 2930, 4320), .25, .16, 20) for t in (.2, .7, 1.2, 1.8)]
for k, f in enumerate((466.2, 523.3, 698.5, 587.3, 466.2, 698.5, 783.9, 932.3)): pluck(T(17, k), f, .28)
x = tt(3 * BAR); pad = sum(np.sin(2 * np.pi * f * x + i) * (.6 + .4 * np.sin(x * .9 + i)) for i, f in enumerate((116.5, 174.6, 233.1, 293.7, 349.2))) / 5; bed(T(17), T(19, 2), pad, .28, .9, .8, 'tone'); sizzle(T(19), T(20), .4); metal(T(18), (880, 1318, 2093), .8, .25, 5)
steam_ending()
