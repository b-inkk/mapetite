# Saint-Domingue, 1791-1804: fire, chains, cannon, one voice's worth of silence
loud = lambda t: t < T(9, 3) - .01 or T(12) - .01 < t < T(16) - .01
def volley_(t, g=1.):
    for _ in range(9): x = tt(.35); d = rs.uniform(0, .09); put(filt(nz(.35), 500, 8000) * np.exp(-x * 26) + .6 * filt(nz(.35), 80, 600) * np.exp(-x * 14), t + d, g * rs.uniform(.25, .5), 'foley', rs.uniform(-.7, .7), .35)
def snare(t, g=.4): x = tt(.16); put(filt(nz(.16), 900, 8000) * np.exp(-x * 30) + .5 * np.sin(2 * np.pi * 190 * x) * np.exp(-x * 30), t, g, 'foley', rs.uniform(-.2, .2), .2)
def chains(t, n=9, g=.4, d=.4): [metal(t + rs.rand() * d, (rs.uniform(900, 1700), rs.uniform(2100, 3600)), .12, g * rs.uniform(.4, 1), 28) for _ in range(n)]
for h in S['HITS']:
    if loud(h[0]): slam(h[0], .24 + .6 * h[1] if h[1] < 1.35 else h[1] * .95, h[1] >= 1.35); whoosh(h[0], .2, .14 + .18 * h[1], (500, 5200), (-.5, .5) if int(h[0] / BT) % 2 else (.5, -.5))
cannon(0, 1.3); neigh(.04, 1.2); cannon(T(0, 1), .8); yell(T(0, 2), 1.3, .5, 14); [cannon(T(0, k), .7) for k in (2, 3)]; [step(T(0, 2) + i * BT / 2, .7, (-1) ** i * .3) for i in range(4)]; blade(T(0, 2), .7); riser(T(0, 2), T(2) - .05, .6)
[heart(T(1, k), .5) for k in range(4)]; [thud(T(1, k), .7, 70, False) for k in (0, 2)]; [metal(T(1, k) + .2, (1850, 2930, 4320), .25, .2, 18) for k in (1, 2.6)]; bed(T(1), T(2), siz(BAR), .08, .05, .2); whoosh(T(2), 1., .8, (150, 6000))
bed(T(2), T(4), crackle(2 * BAR, 90), 1.2, .02, .3); roar(T(2), 2.2, .8); yell(T(2), 2.3, .6, 16); [drum(T(b, k), .9, 76) for b in (2, 3) for k in range(4)]; [drum(T(b, k + .5), .45, 120) for b in (2, 3) for k in range(4)]; [drum(T(b, k + .75), .35, 150) for b in (2, 3) for k in range(4)]; roar(T(3), 2.2, 1.1); yell(T(3), 2.3, .6, 18); horn(T(2, 1), [(0, .9, 174.6), (.95, 1.2, 233.1)], .4)
sea(T(4), T(4, 2), .8, 90, 2200); creak(T(4) + .1, 1., .9, 90); [cannon(T(4, 1), .5)]; chains(T(4, 2), 16, .8, .25); thud(T(4, 2), 1.2, 52, False); boots(T(4, 3), 1.2); boots(T(4, 3.5), 1.)
[cannon(T(5, k), 1.) for k in range(4)]; yell(T(5, 2), 1.1, .15)
cannon(T(6), 1.2); volley_(T(6, 1), 1.3); [cannon(T(6, k), .9) for k in (2, 3)]; yell(T(6, 2), 1.2, .5, 14); neigh(T(7) + .1, .5); blade(T(7, 1), 1.1); [drum(T(7, k), .7, 84) for k in range(4)]; yell(T(7, 2), 1.2, .3, 12)
for k in range(13): hoof(T(8, k * .5), .4 + .05 * k)
[cannon(T(8, k), .6 + .06 * k) for k in range(6)]; yell(T(8), 4.1, .3, 16); [drum(T(8, k), .6 + .08 * k, 76) for k in range(7)]; neigh(T(9, 1.4), .8); riser(T(8, 1), T(9, 3) - .02, .85, (120, 5200)); cannon(T(9, 2.72), 1.5)
# ears ringing, smoke, then one man
h0 = T(9, 3); L = T(11) - h0; u = np.linspace(0, 1, int(L * SR)); w = tt(L); bed(h0, T(11), np.sin(2 * np.pi * 3150 * w) * np.exp(-w * .9) * .5, .1, .02, .1, 'tone'); bed(h0, T(11), np.stack([filt(nz(L), 50, 220)] * 2, 1), .5, .2, .2); bed(h0, T(11), np.stack([sweep(nz(L), 240, 380, .8), sweep(nz(L), 360, 230, .8)], 1), .3, .4, .2); thud(h0 + .1, 1.3, 42); rustle(h0 + .25, .7, .6); bed(T(10), T(11), crackle(BAR, 12), .5, .2, .1); [heart(T(9, 3 + k), .55 + .1 * k) for k in range(5)]; metal(T(10, 2.9), (1870, 2960, 4420, 6230), .9, .3, 4); rustle(T(10, 3.2), .4, .6)
slam(T(11), .9); put(boom(84, 38, 1.4, 5, 0), T(11), .8, 'tone', rv=.3); blade(T(11), .7); put(boom(90, 44, .5, 9, 0), T(11, 3), .6, 'tone')
r = sweep(nz(.5), 300, 9000) * np.linspace(0, 1, int(.5 * SR)) ** 3; put(r, T(12) - .5, .6, 'fx'); [cannon(T(12, k), 1.1 - .1 * k) for k in range(4)]; yell(T(12), 2.4, 1., 20); [drum(T(12, k * .5), .8, 80) for k in range(8)]; horn(T(12), [(0, .6, 233.1), (.61, .6, 311.1), (1.22, 1.2, 349.2)], .5)
for k in range(10): snare(T(13) + k * BT / 8 if k < 8 else T(13, 1) + .0, .35 + .05 * k)
blade(T(13, 1), .6); metal(T(13, 1), (1320, 2100), .2, .5, 20); [drum(T(13, k), .8, 64) for k in (1, 2, 3)]; horn(T(13, 2), [(0, 1.3, 349.2)], .4); blade(T(13, 3), .9)
[cannon(T(14, k), 1.1) for k in (0, 1)]; volley_(T(14, .5), .9); yell(T(14), 2.3, .9, 18); metal(T(14, 2), (196, 392, 588, 784), 2., .6, 2); thud(T(14, 3), .9, 54, False); whoosh(T(14, 2.6), .4, .7); yell(T(15), BAR, 1., 20); [metal(T(15, k), f, 2., .45, 2.2) for k, f in ((0, (523, 1046, 1318, 1960)), (1, (440, 880, 1108, 1660)), (2, (392, 784, 988, 1470)), (3, (587, 1174, 1480, 2200)))]; [drum(T(15, k * .5), .7, 84) for k in range(8)]
# free
chains(T(16) + .1, 5, .14, .3); [bird(t, .07, p) for t, p in ((T(16) + .7, -.6), (T(16, 2), .6), (T(16, 3), -.3), (T(18) + .3, .4))]; bed(T(16), T(17), np.stack([sweep(nz(BAR), 260, 420, .8), sweep(nz(BAR), 380, 240, .8)], 1), .25, .3, .6); bed(T(17), T(18), crackle(BAR, 16), .6, .2, .3); bubbles(T(17), T(18), .5, 18); [metal(T(18) + t, (1850, 2930, 4320), .25, .15, 20) for t in (.3, .8, 1.3, 1.9)]
for k, f in enumerate((349.2, 466.2, 587.3, 698.5, 587.3, 698.5, 784, 932.3)): pluck(T(17, k), f, .26)
x = tt(4 * BAR); pad = sum(np.sin(2 * np.pi * f * x + i) * (.6 + .4 * np.sin(x * .9 + i)) for i, f in enumerate((116.5, 174.6, 233.1, 293.7, 349.2))) / 5; bed(T(16), T(19, 2), pad[:int((T(19, 2) - T(16)) * SR)], .3, .9, .8, 'tone'); bubbles(T(19), T(20), .35, 14); bed(T(19), T(20), siz(BAR), .1, .05, .3)
steam_ending()
