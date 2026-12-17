"""La Coloc · ép. 10 « Le loyer des vacances » — musique de chambre de Noël originale (harpe, glockenspiel, cordes pizzicato, grelots doux),
bruitages discrets (allumage de la guirlande, carillon des boîtes de dialogue, chiffre qui tombe), voix ElevenLabs → mix.wav
Usage (racine de lemo-opuscar) : .venv/bin/python films/coloc03/audio.py"""
import os, sys, json, numpy as np, soundfile as sf
HERE = os.path.dirname(os.path.abspath(__file__)); LIB = os.path.abspath(os.path.join(HERE, '../..')); sys.path.insert(0, LIB)
from scipy.signal import fftconvolve
from scipy.ndimage import maximum_filter1d, uniform_filter1d
from core.audio import sampler as S
from core.audio.sfx import SR, add, pop, ding, thump, whoosh, compress, limit, lp, hp, bp, brown

DUR = 39.9; N = int(DUR * SR); S.seed(10); rng = np.random.default_rng(10)
VO = [('m1', .2), ('b1', 3.7), ('i1', 6.35), ('m2', 11.1), ('m3', 14.3), ('i2', 17.45), ('b2', 19.4), ('b3', 23.85), ('i3', 27.35), ('m4', 31.55), ('i4', 35.15)]
SHOTS = [3.6, 6.25, 11, 14.2, 17.35, 19.3, 23.75, 27.25, 31.45, 35.05, 37.7]
LIGHT, DROP, APP, SHARE, END = 0.0, 34.2, 28.0, 29.0, 37.7
B = .6   # 100 bpm
mus = np.zeros((N, 2), np.float32)
M = lambda p: S.midi(p) if isinstance(p, str) else p
def nt(inst, p, d, t, g=1., pan=0., vel=.4): add(mus, S.note(inst, M(p), d, vel=vel), t, g, pan)
CH = {'D': ['D3', 'F#3', 'A3', 'D4'], 'Bm': ['B2', 'F#3', 'B3', 'D4'], 'G': ['G2', 'D3', 'G3', 'B3'], 'A': ['A2', 'E3', 'A3', 'C#4'], 'Em': ['E3', 'G3', 'B3', 'E4'], 'F#m': ['F#2', 'C#3', 'F#3', 'A3']}
def bar(t, ch, harp=True, pizz=True, vel=.32):
    v = CH[ch]
    if harp:
        for i, p in enumerate(v + [v[2]]): nt('harp', S.midi(p) + 12 if i >= 3 else p, 1.6, t + i * B / 2, .8, -.25 + i * .1, vel)
    if pizz:
        nt('contrabass_pizz', v[0], .5, t, .9, 0, .5); nt('violins_pizz', S.midi(v[2]) + 12, .3, t + B * 2, .5, .2, .35); nt('violins_pizz', S.midi(v[1]) + 12, .3, t + B * 3, .5, .25, .3)
def bells(t, k=.12):
    for i in range(4): nt('sleighbells', 'C5', .3, t + i * B, k, .3, .25)
prog = ['D', 'Bm', 'G', 'A', 'D', 'Bm', 'Em', 'A']
MEL = [(0, 'F#5', 1), (1, 'A5', 1), (2, 'B5', .5), (2.5, 'A5', .5), (3, 'F#5', 1), (4, 'D5', 1.5), (5.5, 'E5', .5), (6, 'F#5', 2),
       (8, 'G5', 1), (9, 'B5', 1), (10, 'A5', 1), (11, 'F#5', 1), (12, 'E5', 2), (14, 'C#5', 1), (15, 'E5', 1)]
def melody(t0, g=.55):
    for b, p, d in MEL: nt('glockenspiel', p, d * B, t0 + b * B, g, .15, .3)
t = 0.0; k = 0
while t < END - .2:
    ch = prog[k % len(prog)]
    quiet = (t > DROP - 4 * B and t < DROP)
    bar(t, ch, harp=True, pizz=t > LIGHT, vel=.26 if quiet else .32)
    if t > LIGHT and t < DROP - 4 * B: bells(t + B * 1, .08)
    t += 4 * B; k += 1
melody(LIGHT + .05); melody(LIGHT + .05 + 16 * B, .45)
melody(APP + .2, .5)
# fin : accord final + glockenspiel
for i, p in enumerate(['D4', 'F#4', 'A4', 'D5', 'F#5']): nt('harp', p, 2.5, END + i * .07, .9, -.2 + i * .1, .35)
nt('glockenspiel', 'A5', 1.5, END + .4, .6, .1, .35); nt('glockenspiel', 'D6', 1.8, END + .7, .6, .1, .35)
tt = np.arange(N) / SR
mask = np.ones(N); mask[(tt > DROP - .3) & (tt < DROP)] = 0.05
fo = tt > DUR - .5; mask[fo] *= np.clip((DUR - tt[fo]) / .5, 0, 1)
mus *= mask[:, None].astype(np.float32)
mus = S.room(mus, size=.5, mix=.22).astype(np.float32); mus = mus / (np.abs(mus).max() + 1e-9) * .85

fx = np.zeros((N, 2), np.float32)
for s in SHOTS: add(fx, lp(whoosh(.35, .6), 3500), s - .12, .22)
for h in (4.6, 5.15, 8.6, 9.55, 12.3, 12.58, 12.86, 24.2, 24.9): add(fx, lp(pop(.5), 3000), h, .2)   # cartes
for h in (7.45, 15.1, 35.75): add(fx, thump(.5, 110), h, .28); add(fx, lp(whoosh(.2, .4), 3000), h - .08, .15)   # tacles
for h in (18.1, 21.6):
    for i, n in enumerate(['E5', 'A5']): add(fx, S.note('hand_chimes', M(n), .9, vel=.25), h + i * .1, .22, 0)
for v, t0 in VO: add(fx, ding(.4), t0 - .1, .05)        # carillon discret des boîtes de dialogue
add(fx, thump(.8, 70), DROP, .5); add(fx, ding(.7), DROP + .02, .18)
for i, p in enumerate(['A5', 'C#6', 'E6', 'A6']): add(fx, S.note('hand_chimes', M(p), 1.2, vel=.3), DROP + .1 + i * .05, .3, -.2 + i * .15)   # Momo reste
add(fx, lp(pop(.8), 3500), APP, .3)
add(fx, ding(.5), SHARE, .1)   # alerte du repère
add(fx, ding(.6), END + .5, .15)
amb = np.zeros((N, 2), np.float32); add(amb, (lp(brown(DUR), 300) * .02).astype(np.float32), 0, 1)

vob = np.zeros((N, 2), np.float32)
for vid, t0 in VO:
    y, sr = sf.read(os.path.join(HERE, 'voices', vid + '.wav'))
    if y.ndim > 1: y = y.mean(1)
    y = compress(y / np.abs(y).max(), .3, 2.6); y = lp(y, 9000); y = y / (np.sqrt((y ** 2).mean()) + 1e-9) * .12
    pan = {'i': -.12, 'b': .12, 'm': .05}[vid[0]]
    add(vob, y.astype(np.float32), t0, 1.0, pan)
er = np.zeros(int(.07 * SR)); er[0] = 1
for dly, gdb in [(.011, .12), (.019, .08), (.031, .05)]: er[int(dly * SR)] += gdb
vob = np.stack([fftconvolve(vob[:, c], er)[:N] for c in range(2)], 1)
act = (np.abs(vob).max(1) > .01).astype(float)
duck = 1 - .6 * np.clip(uniform_filter1d(maximum_filter1d(act, int(.3 * SR)), int(.15 * SR)), 0, 1)
mix = mus * .65 * duck[:, None] + fx * .8 + vob + amb
mix = np.stack([hp(mix[:, c], 30) for c in range(2)], 1)
for c in range(2): mix[:, c] = limit(mix[:, c], .95)
sf.write(os.path.join(HERE, 'mix.wav'), mix.astype(np.float32), SR)
db = lambda x: 20 * np.log10(np.sqrt((x ** 2).mean()) + 1e-9)
print('mix peak %.3f rms %.1f | voix %.1f musique %.1f fx %.1f' % (np.abs(mix).max(), db(mix), db(vob), db(mus * .65 * duck[:, None]), db(fx * .8)))
