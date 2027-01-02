# China, 1869: drums, gongs, hooves and one blade
loud = lambda t: t < T(9, 3) - .01 or T(12) - .01 < t < T(16) - .01
for h in S['HITS']:
    if loud(h[0]): slam(h[0], .24 + .6 * h[1] if h[1] < 1.35 else h[1] * .95, h[1] >= 1.35); whoosh(h[0], .2, .14 + .18 * h[1], (500, 5200), (-.5, .5) if int(h[0] / BT) % 2 else (.5, -.5))
blade(0, 1.2); [blade(T(0, k), 1.1) for k in (1, 2, 3)]; [drum(T(0, k), .9) for k in range(4)]; bed(0, T(2), crackle(T(2), 18), .5, .01); [heart(T(1, k), .55) for k in range(4)]; gong(T(1), .7); riser(T(0, 2), T(2) - .05, .6); whoosh(T(2), 1., .8, (150, 6000))
gong(T(2), 1.); [drum(T(b, k), .7, 80) for b in (2, 3) for k in range(4)]; [drum(T(b, k + .5), .35, 120) for b in (2, 3) for k in range(4)]; sea(T(2), T(4), .5, 120, 2200); horn(T(2, 2), [(0, .5, 233.1), (.55, 1.0, 349.2)], .4); rustle(T(3), .5, .9); yell(T(3), 1.1, .12)
creak(T(4) + .1, 1., 1., 90); thud(T(4, 1), 1.1, 48, False); put(boom(90, 34, 1.3, 6, .2), T(4, 2), 1., 'foley', rv=.4); blade(T(4, 2), .9); metal(T(4, 2), (1320, 2100, 3350), .5, .5, 9); gong(T(4, 2), .5)
rustle(T(5), .5, 1.1); [thud(T(5) + .02 * k, .3, 70) for k in range(6)]; [heart(T(5, k), .6) for k in (1, 2, 3)]; gong(T(5, 2), .6)
[boots(T(6, k * .5), .9) for k in range(8)]; yell(T(6), 2.3, .55, 14); [metal(T(6, k) + .01, (2100, 3170, 4480), .25, .12, 20) for k in range(4)]; x = tt(.7)
for k in range(6): x = tt(.16); put(filt(nz(.16), 1400, 6500) * np.sin(np.pi * x / .16), T(7, k * .6) + .05, .28, 'foley', -.3, .1)
[metal(T(7, k) + .05, (640, 1010, 1580), .35, .28, 9) for k in (0, 1, 2, 3)]; [heart(T(7, k), .6) for k in range(4)]; thud(T(7, 2), .8, 50, False)
for k in range(14): hoof(T(8, k * .5), .4 + .05 * k); neigh(T(8, 2), .3); neigh(T(9, 1), .5)
[drum(T(8, k), .6 + .07 * k) for k in range(7)]; riser(T(8, 1), T(9, 3) - .02, .85, (120, 5200))
# the courtyard at dawn: wind, paper, one slow drum
h0 = T(9, 3); L = T(11) - h0; u = np.linspace(0, 1, int(L * SR)); w = tt(L); bed(h0, T(11), np.stack([sweep(nz(L), 300, 460, .8), sweep(nz(L), 420, 280, .8)], 1), .45, .1, .2); rustle(h0 + .25, .6, .8, .3); [drum(T(10, k), .35 + .1 * k, 58) for k in (0, 2)]; drum(T(10, 3), .6, 58); [bird(t, .05, p) for t, p in ((T(10) + .3, -.6), (T(10, 2) + .2, .6))]; ph = 2 * np.pi * np.cumsum(293.7 * 2 ** (u * .6)) / SR; bed(h0, T(11), (np.sin(ph) * .5 + np.sin(ph * 1.005) * .45) * (.15 + .8 * u ** 1.6), .2, .4, .01, 'tone'); metal(T(10, 2.6), (1870, 2960, 4420), 1.4, .22, 3); [heart(T(9, 3 + k), .5 + .1 * k) for k in range(5)]
slam(T(11), .9); drum(T(11), 1.1, 60); put(boom(84, 38, 1.4, 5, 0), T(11), .7, 'tone', rv=.3); put(boom(90, 44, .5, 9, 0), T(11, 3), .6, 'tone')
# the blow
r = sweep(nz(.5), 300, 9000) * np.linspace(0, 1, int(.5 * SR)) ** 3; put(r, T(12) - .5, .7, 'fx'); blade(T(12), 2.); gong(T(12), 1.3, 5.); drum(T(12), 1.4, 62); [drum(T(12, k), .7) for k in (1, 2, 3)]; thud(T(12, 1.15), .7, 90, False); thud(T(12, 1.5), .45, 110, False)
for k in range(26): metal(T(12, 1) + .1 + rs.rand() ** 1.5 * .9, (rs.uniform(1900, 4200),), .05, .16, 60)
yell(T(12, 2), 1.2, .9, 18); [hoof(T(13) - .5 + k * .2, .7) for k in range(5)]; neigh(T(13) + .1, .9); rustle(T(13), .6, .7); thud(T(13, 2.5), .5, 90, False); [drum(T(13, k), .7) for k in range(4)]
gong(T(14), .8); metal(T(14, 1), (2310, 3470, 5120, 6890, 8200), .7, .9, 7); x = tt(.4); put(filt(nz(.4), 2500, 12000) * np.exp(-x * 14), T(14, 1), .9, 'foley', 0, .2); [drum(T(14, k), .8) for k in range(4)]; riser(T(14, 2), T(15), .5)
yell(T(15), BAR, .95, 20); gong(T(15), .9)
for k in range(4): x = tt(.9); put(boom(110, 36, 1.1, 7, .8), T(15, k), .8, 'foley', rs.uniform(-.5, .5), .5); put(filt(nz(.9), 1500, 9000) * (rs.rand(len(x)) > .9) * np.exp(-x * 4) * 2, T(15, k) + .15, .5, 'foley', rs.uniform(-.5, .5), .4)
# the title, the wok, the dish
gong(T(16), .35, 5.); bed(T(16), T(18), np.stack([sweep(nz(2 * BAR), 260, 420, .8), sweep(nz(2 * BAR), 380, 240, .8)], 1), .2, .5, .8)
for k, f in enumerate((466.2, 523.3, 698.5, 587.3, 466.2, 349.2, 392, 466.2)): pluck(T(16, k), f, .28)
x = tt(3 * BAR); pad = sum(np.sin(2 * np.pi * f * x + i) * (.6 + .4 * np.sin(x * .9 + i)) for i, f in enumerate((116.5, 174.6, 233.1, 293.7, 349.2))) / 5; bed(T(18), T(20, 2), pad, .25, .9, .8, 'tone'); bed(T(18), T(19), siz(BAR), .7, .02, .2); bed(T(18), T(19), crackle(BAR, 50), .9, .02, .2); [whoosh(T(18) + .1 + k * 1.22, .35, .5, (300, 2600)) for k in range(2)]; [metal(T(18) + .9 + k * 1.22, (530, 870, 1390), .35, .5, 10) for k in range(2)]; bed(T(19), T(20), siz(BAR), .22, .05, .3); metal(T(19), (1850, 2930, 4320), .3, .3, 12); thud(T(19, 2), .5, 80, False)
steam_ending()
