# Leiden, 1574: blades, guns, axes, and the sea
CALM = ([0, T(2) - .05, T(2), T(9, 3), T(12), T(16), T(16) + .4, DUR], [1.75, 1.6, 1, 1, 1, 1, 1.9, 1.9])
loud = lambda t: t < T(9, 3) - .01 or T(12) - .01 < t < T(16) - .01
for h in S['HITS']:
    if loud(h[0]): slam(h[0], .24 + .6 * h[1] if h[1] < 1.35 else h[1] * .95, h[1] >= 1.35); whoosh(h[0], .2, .14 + .18 * h[1], (500, 5200), (-.5, .5) if int(h[0] / BT) % 2 else (.5, -.5))
blade(0, 1.2); [blade(T(0, k), 1.1) for k in (1, 2, 3)]; yell(0, 2.3, .34, 12); [heart(T(1, k), .6) for k in range(4)]; bed(0, T(2), crackle(T(2), 16), .5, .01); riser(T(0, 2), T(2) - .05, .6); whoosh(T(2), 1., .8, (150, 6000))
cannon(T(2), 1.2); cannon(T(2, 1), 1.1); [boots(T(2, 2 + k), 1.) for k in (0, 1)]; [metal(T(2, 2 + k) + .01, (2100, 3170, 4480), .25, .12, 20) for k in (0, 1)]
for k in range(4): whoosh(T(3, k) + .18, .34, .5, (4200, 260)); metal(T(3, k), (49 + 9 * k, 98, 147), .9, .3, 4)
for k in (0, .5, 1, 1.5): x = tt(.25); put(filt(nz(.25), 700, 5000) * np.exp(-x * 14), T(4, k), .45, 'foley', rs.uniform(-.5, .5), .4)
metal(T(4), (196, 392.5, 466.2, 588, 784), 2.4, .5, 1.6); [heart(T(4, 2 + k), .8) for k in (0, 1)]; sea(T(5), T(7), .35)
[chop_(T(5, k), 1. + .08 * k) for k in range(4)]; [chop_(T(5, k) + .09, .5) for k in range(4)]; yell(T(5), 2.2, .16); [chop_(T(6, k), 1.35) for k in (0, 1)]; creak(T(6, 1) + .2, .5, .7, 120)
x = tt(.9); put(filt(nz(.9), 500, 7000) * np.clip(x * 8, 0, 1) * np.exp(-x * 1.2), T(6, 2), .7, 'fx', rv=.2); thunder(T(6, 3), 1.); roar(T(6, 3), 2.4, 1.3); sea(T(7), T(9, 3), .7, 120, 2400); [creak(T(7, k) + .1, .6, .5, 150 + 20 * k) for k in range(0, 4)]; [whoosh(T(7, k), .5, .45, (300, 2200)) for k in range(4)]; yell(T(7, 2), 1.2, .3)
for k in range(7): (cannon if k % 2 == 0 else knock)(T(8, k), .75 + .09 * k); yell(T(8, k) + .05, .5, .08 + .035 * k)
riser(T(8, 1), T(9, 3) - .02, .85, (120, 5200))
# the wind dies and the sea goes out
hole_ = T(9, 3); L = T(11) - hole_; u = np.linspace(0, 1, int(L * SR)); w = tt(L); bed(hole_, T(11), np.stack([sweep(nz(L), 900, 220, .7), sweep(nz(L), 800, 240, .7)], 1) * ((1 - u) ** 1.3)[:, None], .9, .05, .1); bubbles(T(10), T(11), .35, 9); [creak(t, 1.1, .9, f) for t, f in ((T(10), 120), (T(10, 1.7), 95), (T(10, 3), 80))]; ph = 2 * np.pi * np.cumsum(293.7 * 2 ** (-u * .5)) / SR; bed(hole_, T(11), (np.sin(ph) * .5 + np.sin(ph * 1.005) * .45) * (.2 + .6 * u), .2, .4, .01, 'tone'); [heart(T(9, 3 + k), .55 + .1 * k) for k in range(5)]
slam(T(11), .9); put(boom(84, 38, 1.4, 5, 0), T(11), .7, 'tone', rv=.3); thud(T(11), 1., 52); put(boom(90, 44, .5, 9, 0), T(11, 3), .6, 'tone')
# the storm
r = sweep(nz(.5), 300, 9000) * np.linspace(0, 1, int(.5 * SR)) ** 3; put(r, T(12) - .5, .6, 'fx'); [thunder(t, g) for t, g in ((T(12), 1.2), (T(12, 1) + .1, .7), (T(12, 2), 1.), (T(13) + .05, .7), (T(13, 2), .9))]; [roar(t, 2., g) for t, g in ((T(12), 1.1), (T(12, 2), 1.3), (T(13, 1), .9))]; sea(T(12), T(14), 1., 90, 3800, .01); bed(T(12), T(14), filt(nz(2 * BAR), 3200, 11000), .14, .02, .2); yell(T(12, 2), 1.3, .6, 14); yell(T(13), 2.3, .6, 16); [step(T(13) + i * BT / 2, .5 if i % 2 == 0 else .3, (-1) ** i * .4, True) for i in range(8)]
horn(T(14), [(0, .3, 233.1), (.33, .3, 311.1), (.66, 1.2, 466.2)], .55); [metal(T(14 + b, k), f, 2., .4, 2.2) for b in (0, 1) for k, f in ((0, (523, 1046, 1318, 1960)), (1, (440, 880, 1108, 1660)), (2, (392, 784, 988, 1470)), (3, (587, 1174, 1480, 2200)))]; yell(T(14), BAR, .55, 16); yell(T(14, 2), 1.3, .5, 16); yell(T(15), BAR, .95, 20); sea(T(14), T(14, 2), .5); [thud(T(14, 2.5 + .35 * k), .35, 90, False) for k in range(5)]
# the empty camp
L = 2 * BAR; w = tt(L); bed(T(16), T(18), np.stack([sweep(nz(L), 260, 420, .8), sweep(nz(L), 380, 240, .8)], 1) * (.6 + .4 * np.sin(w * 1.1))[:, None], .34, .5, .8); [step(T(16, k), .35, (-1) ** k * .2, True) for k in range(4)]; bed(T(16), T(18), crackle(2 * BAR, 14), .6, .4, .5); metal(T(17, .9), (620, 1130, 1710, 2480), 1.2, .5, 4); bubbles(T(17, 1), T(18), .5, 18); pluck(T(17, 2), 466.2, .3); pluck(T(17, 2) + .12, 698.5, .25)
x = tt(3 * BAR); pad = sum(np.sin(2 * np.pi * f * x + i) * (.6 + .4 * np.sin(x * .9 + i)) for i, f in enumerate((116.5, 174.6, 233.1, 293.7, 349.2))) / 5; bed(T(18), T(20, 2), pad, .3, .9, .8, 'tone'); [bird(t, .06, p) for t, p in ((T(16) + .6, .5), (T(18) + .3, -.6))]; [metal(T(18) + t, (1850, 2930, 4320), .25, .14, 20) for t in (.3, .75, 1.3, 1.7)]; bed(T(19), T(20), siz(BAR), .18, .05, .3); thud(T(19, 2), .5, 80, False)
steam_ending()
