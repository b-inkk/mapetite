# The Banda Islands, 1616-1667: sea, guns, fire, and then quiet
loud = lambda t: t < T(9, 3) - .01 or T(12) - .01 < t < T(16) - .01
for h in S['HITS']:
    if loud(h[0]): slam(h[0], .24 + .6 * h[1] if h[1] < 1.35 else h[1] * .95, h[1] >= 1.35); whoosh(h[0], .2, .14 + .18 * h[1], (500, 5200), (-.5, .5) if int(h[0] / BT) % 2 else (.5, -.5))
blade(0, 1.3); drum(0, 1.1, 58); drum(T(0, 1), 1., 58); [heart(T(0, k), .8) for k in (0, 1)]; riser(0, T(0, 2), .6, (200, 6000), False); blade(T(0, 2) - .06, 1.7); thud(T(0, 2), 1.1, 66, False); metal(T(0, 2.5), (420, 690), .12, .5, 30); sea(0, T(0, 2), .5); riser(T(0, 2), T(2) - .05, .6)
for n in range(4): [metal(T(1, n) + rs.rand() * .4, (rs.uniform(2200, 4600), rs.uniform(5000, 7600)), .16, .2, 22) for _ in range(12)]
sea(T(1), T(2), .4); creak(T(1) + .2, .9, .6, 100); whoosh(T(2), 1., .8, (150, 6000)); [bird(T(2) + d, .1, p) for d, p in ((.1, -.6), (.9, .5), (1.7, -.2))]; rustle(T(2), .5, .6); [drum(T(b, k), .6, 84) for b in (2, 3) for k in range(4)]; [whoosh(T(3, k) + .18, .34, .6, (4200, 260)) for k in range(4)]; sea(T(3), T(4), .7)
sea(T(4), T(5), .9, 90, 2200); [cannon(T(4, k), 1.) for k in range(4)]; creak(T(4, 1), 1., .9, 90); [cannon(T(5, k * .5), .7) for k in range(4)]; roar(T(5), 1.6, .5); [heart(T(5, k), .9) for k in (2, 3)]
[chop_(T(6, k), 1.) for k in range(4)]; yell(T(6, 2), 1.1, .35, 12); horn(T(6), [(0, .3, 233.1), (.33, .9, 311.1)], .35); [cannon(T(7, k), 1.) for k in range(4)]; sea(T(7), T(8), .6); [heart(T(7, k) + .05, .6) for k in range(4)]
for k in range(7): cannon(T(8, k), .75 + .09 * k); [metal(T(8, k) + .1 + rs.rand() * .3, (rs.uniform(300, 700),), .1, .15, 30) for _ in range(5)]
riser(T(8, 1), T(9, 3) - .02, .85, (120, 5200))
# a rowing boat at night
h0 = T(9, 3); L = T(11) - h0; u = np.linspace(0, 1, int(L * SR)); sea(h0, T(11, 1.8), .45, 120, 900, .1, .1); [creak(h0 + .2 + k * 1.31, .5, .6, 150) for k in range(2)]; [step(h0 + .55 + k * 1.31, .4, .2, True) for k in range(2)]; ph = 2 * np.pi * np.cumsum(293.7 * 2 ** (-u * .3)) / SR; bed(h0, T(11), (np.sin(ph) * .5 + np.sin(ph * 1.005) * .45) * (.15 + .6 * u), .2, .4, .01, 'tone'); [heart(T(9, 3 + k), .5 + .1 * k) for k in range(5)]; cannon(T(10, 3.2), 1.3); cannon(T(10, 3.2) + .12, 1.)
slam(T(11), .7); thud(T(11), 1., 44); put(boom(90, 44, .5, 9, 0), T(11, 3), .6, 'tone')
# the conquest: march, fire, then every light going out
r = sweep(nz(.5), 300, 9000) * np.linspace(0, 1, int(.5 * SR)) ** 3; put(r, T(12) - .5, .6, 'fx'); [boots(T(12, k * .5), 1.1) for k in range(8)]; [drum(T(12, k), 1.1, 54) for k in range(4)]; cannon(T(12), 1.3); horn(T(12), [(0, 1.1, 116.5), (1.2, 1.1, 110)], .6); roar(T(13), 2.2, 1.1); bed(T(13), T(14), crackle(BAR, 110), 1.3, .02, .3); [drum(T(13, k), 1., 54) for k in range(4)]; chains(T(13, 2), 14, .5, 1.1); [step(T(13, 2 + .5 * k), .4, 0) for k in range(4)]
[drum(T(b, 0), 1.1, 46) for b in (14, 15)]; metal(T(14), (98, 147.3, 211, 286, 373), 4., .7, 1.1)
for k in range(64): t = T(14, 2) + (T(15, 2) - T(14, 2)) * rs.rand(); x = tt(.14); put(filt(nz(.14), 900, 5200) * np.exp(-x * 26), t, .2, 'foley', rs.uniform(-.8, .8), .5)
metal(T(15, 2), (196, 392.5, 466.2, 588), 3., .7, 1.5)
# the deal
rustle(T(16) + .1, .6, .9); bed(T(16), T(18), crackle(2 * BAR, 10), .5, .3, .4); [metal(T(16, 1) + rs.rand() * .5, (rs.uniform(2200, 4600), 6100), .18, .14, 20) for _ in range(9)]; thud(T(16, 3.35), .9, 84, False); rustle(T(17, 1.4), .5, .5); x = tt(.16); [put(filt(nz(.16), 1400, 6500) * np.sin(np.pi * x / .16), T(16, k * .7) + .2, .2, 'foley', -.3, .1) for k in range(5)]
put(boom(70, 40, 2.2, 4, 0), T(18), .7, 'tone', rv=.5); bed(T(18), T(19), np.stack([filt(nz(BAR), 120, 900)] * 2, 1), .18, .1, .3); [horn(T(18) + d, [(0, .28, f)], .07) for d, f in ((.5, 392), (.86, 349.2), (1.7, 440))]
for k, f in enumerate((466.2, 587.3, 698.5, 932.3)): pluck(T(18, k), f, .3)
x = tt(3 * BAR); pad = sum(np.sin(2 * np.pi * f * x + i) * (.6 + .4 * np.sin(x * .9 + i)) for i, f in enumerate((116.5, 174.6, 233.1, 293.7, 349.2))) / 5; bed(T(17), T(19, 2), pad[:int((T(19, 2) - T(17)) * SR)], .3, .9, .8, 'tone'); [metal(T(19) + .1 + k * .13, (2600 + 90 * k, 4100), .05, .12, 50) for k in range(8)]
steam_ending(); sea(T(21), T(24), .3, 120, 1400, .8, 1.5)
