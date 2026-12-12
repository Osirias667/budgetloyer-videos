"""Les conseils de Mamie Jo · ép. 6 (modèle ép. 2) — cool jazz original (vibraphone, flûte, contrebasse pizz, balais) + bruitages + voix ElevenLabs → mix.wav
Modèle de la série : chaque étape a son accord de vibraphone (F6, B♭maj7, C9), le chiffre à retenir monte d'un ton (G6),
silence total juste avant le « +10 % », musique baissée sous la voix, audio doux (pas d'attaque sèche).
Usage (racine de lemo-opuscar) : .venv/bin/python films/mamiejo-ep01/audio.py"""
import os, sys, json, numpy as np, soundfile as sf
HERE = os.path.dirname(os.path.abspath(__file__)); LIB = os.path.abspath(os.path.join(HERE, '../..'))
sys.path.insert(0, LIB)
from scipy.signal import fftconvolve
from scipy.ndimage import maximum_filter1d, uniform_filter1d
from core.audio import sampler as S
from core.audio.sfx import SR, add, pop, ding, thump, whoosh, creak, click, clack, compress, limit, lp, hp, bp, brown

E = json.load(open(os.path.join(HERE, 'events.json'))); DUR = E['dur']; N = int(DUR * SR)
S.seed(7); rng = np.random.default_rng(7)
B = .5; SW = .6
mus = np.zeros((N, 2), np.float32)
def M(p): return S.midi(p) if isinstance(p, str) else p
def vib(t, ps, d, vel=.32, pan=-.2, g=1.):
    for i, p in enumerate(ps): add(mus, S.note('vibraphone', M(p), d, vel=vel), t + i * .012, g, pan + i * .06)
def flute(t, p, beats, vel=.45, g=1.): add(mus, S.note('flute', M(p), max(.12, beats * B * .9), vel=vel, release=.09), t, g, .25)
def bass(t, p, vel=.55): add(mus, S.note('jazz_bass', M(p), B * .9, vel=vel, release=.08), t, 1.0, 0)
def tap(t, v=.25):
    d = .14; tt = np.arange(int(d * SR)) / SR; n = rng.standard_normal(len(tt))
    add(mus, (bp(n, 1500, 8000) * np.exp(-tt / .04) / 3.5 * v).astype(np.float32), t, 1, -.1)
def sweep(t, d, v=.18):
    tt = np.arange(int(d * SR)) / SR; n = rng.standard_normal(len(tt))
    add(mus, (bp(n, 1800, 7000) * np.sin(np.pi * tt / d) ** 1.5 / 4 * v).astype(np.float32), t, 1, -.15)

V = {'F6': ['A3', 'C4', 'D4', 'F4'], 'Bbmaj7': ['Bb3', 'D4', 'F4', 'A4'], 'C9': ['Bb3', 'D4', 'E4', 'G4'], 'G6': ['B3', 'D4', 'E4', 'G4'],
     'Dm9': ['F3', 'A3', 'C4', 'E4'], 'G13': ['F3', 'B3', 'E4'], 'C6': ['E4', 'G4', 'A4', 'C5'], 'F69': ['F3', 'A3', 'D4', 'G4', 'C5'], 'Gm7': ['F3', 'Bb3', 'D4']}
ROOT = {'F6': 'F2', 'Bbmaj7': 'Bb1', 'C9': 'C2', 'G6': 'G2', 'Dm9': 'D2', 'G13': 'G1', 'C6': 'C2', 'F69': 'F2', 'Gm7': 'G1'}
def walk(t0, t1, chords, vel=.5):
    """2 temps par accord, ligne de basse à la noire, balais, accord de vibraphone en charleston"""
    k = 0; t = t0
    while t < t1 - .05:
        ch = chords[k % len(chords)]; r = M(ROOT[ch])
        for b, iv in enumerate([0, 7, 12, 10]):
            tb = t + b * B
            if tb >= t1 - .05: break
            bass(tb, r + iv if b < 2 else r + [4, 9][b - 2], vel)
            if b in (1, 3): tap(tb)
        if t + 0 < t1: vib(t, V[ch], 1.3 * B, .28)
        if t + 1.6 * B < t1: vib(t + (1 + SW) * B, V[ch], .5 * B, .2)
        sweep(t, 2 * B * 1.05)
        t += 4 * B; k += 1

SC = {e['scene']: e['t'] for e in E['ev'] if e['type'] == 'iris'}
s1, s2, s3, pay, brd, end = SC['s1'], SC['s2'], SC['s3'], SC['pay'], SC['brand'], SC['end']
# accroche : glissando de vibraphone puis petit thème de flûte (original)
for i, p in enumerate(['F4', 'A4', 'C5', 'E5', 'F5', 'A5']): add(mus, S.note('vibraphone_hard', M(p), 1.0, vel=.25 + i * .04), .05 + i * .06, .8, -.2 + i * .08)
walk(.5, s1, ['F6', 'Dm9', 'Gm7', 'C9'], .45)
for b, d, p in [(0, 1, 'C5'), (1, .5, 'D5'), (1.5, .5, 'F5'), (2, 1.5, 'A5'), (4, .5, 'G5'), (4.5, .5, 'F5'), (5, 1, 'D5'), (6, 2, 'F5')]: flute(.5 + b * B, p, d, .35, .7)
walk(s1, s2, ['F6', 'Dm9'], .42)
walk(s2, s3, ['Bbmaj7', 'Gm7'], .42)
walk(s3, pay - .3, ['C9', 'F6'], .42)
# chiffre à retenir : silence complet (0,25 s) puis tout le monde un ton plus haut
big = next(e['t'] for e in E['ev'] if e['type'] == 'big')
walk(pay, big - .3, ['G6', 'G13'], .38)
vib(big, V['G6'], 3 * B, .42); add(mus, S.note('vibraphone_hard', M('G5'), 1.5, vel=.4), big + .05, .8, .1)
walk(big + 2 * B, brd, ['G6', 'C6', 'G6', 'D2' and 'G13'], .4)
walk(brd, end, ['Dm9', 'G13', 'C6', 'C6'], .4)
walk(end, DUR - .6, ['F6', 'Bbmaj7'], .45)
for b, d, p in [(0, 1, 'A5'), (1, .5, 'G5'), (1.5, .5, 'F5'), (2, 2, 'D5')]: flute(end + .1 + b * B, p, d, .35, .7)
vib(DUR - 1.6, V['F69'], 1.6, .3)
tt = np.arange(N) / SR
mask = np.ones(N); mask[(tt > big - .3) & (tt < big)] = 0
fo = (tt > DUR - .5); mask[fo] *= np.clip((DUR - tt[fo]) / .5, 0, 1)
mus *= mask[:, None].astype(np.float32)
mus = S.room(mus, size=.4, mix=.18).astype(np.float32)
mus = mus / (np.abs(mus).max() + 1e-9) * .85

# —— bruitages doux ——
fx = np.zeros((N, 2), np.float32)
def blip(f=1400):
    d = .06; t = np.arange(int(d * SR)) / SR; return (np.sin(2 * np.pi * f * t) * np.exp(-t / .02) * .5).astype(np.float32)
for e in E['ev']:
    ty, t = e['type'], e['t']
    if ty == 'iris': add(fx, lp(whoosh(.35, .7), 3500), t - .05, .35)
    elif ty == 'stamp': add(fx, thump(.8, 90), t, .5)
    elif ty == 'pop': add(fx, lp(pop(.8), 3500), t, .3)
    elif ty == 'click': add(fx, lp(click(1.0, .8), 4000), t, .45); add(fx, lp(clack(1.4, .5), 3500), t + .05, .3)
    elif ty == 'creak': add(fx, lp(creak(.8), 3000), t, .45)
    elif ty == 'drop': add(fx, lp(clack(1.8, .7), 3500), t, .35)
    elif ty in ('ding', 'wink'): add(fx, ding(.6), t, .18)
    elif ty == 'big': add(fx, thump(.9, 70), t, .55); add(fx, ding(.7), t + .02, .2)
    elif ty == 'count':
        for k in range(8): add(fx, blip(1200 + k * 80), t + k * e['d'] / 8, .15)
    elif ty == 'end': add(fx, ding(.6), t, .15)
amb = np.zeros((N, 2), np.float32); add(amb, (lp(brown(DUR), 400) * .012).astype(np.float32), 0, 1)
for k in range(int(DUR / (2 * B))): add(amb, (blip(2600) * .05).astype(np.float32), k * 2 * B, 1, .3)   # pendule très discrète

# —— voix ——
vob = np.zeros((N, 2), np.float32)
for e in E['ev']:
    if e['type'] != 'voice': continue
    y, sr = sf.read(os.path.join(HERE, 'voices', e['id'] + '.wav'))
    if y.ndim > 1: y = y.mean(1)
    y = compress(y / np.abs(y).max(), .3, 2.6); y = y / (np.sqrt((y ** 2).mean()) + 1e-9) * .12
    add(vob, y.astype(np.float32), e['t'], 1.0, 0)
er = np.zeros(int(.07 * SR)); er[0] = 1
for dly, gdb in [(.012, .14), (.021, .1), (.035, .06)]: er[int(dly * SR)] += gdb
vob = np.stack([fftconvolve(vob[:, c], er)[:N] for c in range(2)], 1)
act = (np.abs(vob).max(1) > .01).astype(float)
duck = 1 - .62 * np.clip(uniform_filter1d(maximum_filter1d(act, int(.3 * SR)), int(.15 * SR)), 0, 1)
mix = mus * .55 * duck[:, None] + fx * .8 + vob + amb
mix = np.stack([hp(mix[:, c], 30) for c in range(2)], 1)
for c in range(2): mix[:, c] = limit(mix[:, c], .95)
sf.write(os.path.join(HERE, 'mix.wav'), mix.astype(np.float32), SR)
db = lambda x: 20 * np.log10(np.sqrt((x ** 2).mean()) + 1e-9)
print('mix peak %.3f rms %.1f | voix %.1f musique %.1f fx %.1f' % (np.abs(mix).max(), db(mix), db(vob), db(mus * .55 * duck[:, None]), db(fx * .8)))
