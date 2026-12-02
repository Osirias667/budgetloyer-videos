"""La Coloc · ép. 1 — city-pop score + foley + ElevenLabs dialogue → mix.wav
Instruments are the 80s Cel Anime demo's own synths (styles/cel-anime-80s/demo/music/score.py: FM e-piano, slap bass, gated snare, synth brass);
the arrangement and cues are new. Usage: .venv/bin/python films/coloc-ep01/audio.py"""
import os, sys, json, importlib.util, numpy as np, soundfile as sf
from scipy.signal import fftconvolve
from scipy.ndimage import maximum_filter1d, uniform_filter1d
HERE = os.path.dirname(os.path.abspath(__file__)); LIB = os.path.abspath(os.path.join(HERE, '../..'))
sys.path.insert(0, os.path.join(LIB, 'core/audio'))
import sfx as X
spec = importlib.util.spec_from_file_location('score80', os.path.join(LIB, 'styles/cel-anime-80s/demo/music/score.py'))
S = importlib.util.module_from_spec(spec); spec.loader.exec_module(S)

E = json.load(open(os.path.join(HERE, 'events.json'))); DUR = E['dur']
SR = 48000; N = int(DUR * SR); BPM = 112; BEAT = 60 / BPM; BAR = 4 * BEAT
rng = np.random.default_rng(1203)
BUS = {k: np.zeros((N, 2)) for k in ['drums', 'bass', 'keys', 'gtr', 'pad', 'brass', 'bell']}
def place(bus, x, t, g=1., pan=0.):
    s = int(round(t * SR))
    if s >= N: return
    st = x if x.ndim == 2 else np.stack([x * np.cos((pan + 1) * np.pi / 4), x * np.sin((pan + 1) * np.pi / 4)], 1) * 1.4142
    if s < 0: st = st[-s:]; s = 0
    e = min(N, s + len(st)); BUS[bus][s:e] += st[:e - s] * g
# F major city pop: Fmaj9 | Em7 A7 | Dm9 | Cmaj7 (C/E)
CH = [([65, 69, 72, 76, 79], 41), ([64, 67, 71, 74], 40), ([62, 65, 69, 72, 76], 38), ([60, 64, 67, 71], 36)]
def groove(t0, t1, dyn=1., drums=True, gtr=True):
    nb = int((t1 - t0) / BAR + .999)
    for b in range(nb):
        tb = t0 + b * BAR; ch, root = CH[b % 4]
        if tb >= t1: break
        for k, (bt, d) in enumerate([(0, 1.5), (2.5, 1.5)]):
            if tb + bt * BEAT < t1:
                for m in ch: place('keys', S.epiano(m, d * BEAT, .5), tb + bt * BEAT, .1 * dyn, pan=-.15)
        for k, (bt, m, kind) in enumerate([(0, root, 'T'), (.75, root + 12, 'P'), (1.5, root, 'T'), (2, root + 7, 'T'), (2.75, root + 12, 'P'), (3.5, root + 10, 'T')]):
            if tb + bt * BEAT < t1: place('bass', S.bass(m, .3, .75, kind), tb + bt * BEAT, .32 * dyn)
        if drums:
            for k in range(4):
                tt = tb + k * BEAT
                if tt >= t1: break
                if k in (0, 2): place('drums', S.kick(.9), tt, .45 * dyn)
                if k in (1, 3): place('drums', S.snare(.8, .22), tt, .22 * dyn)
                for h in range(2):
                    if tt + h * BEAT / 2 < t1: place('drums', S.hat(.8 if h else .5), tt + h * BEAT / 2, .12 * dyn, pan=.3)
        if gtr:
            for k in range(8):
                tt = tb + k * BEAT / 2
                if k % 2 and tt < t1: place('gtr', S.gtr(ch[1] + 12, .12, .6, True), tt, .16 * dyn, pan=.4)
def padc(t0, d, ch, g=.12):
    for m in ch: place('pad', S.pad(m, d, .5), t0, g)
def brass_hit(t, ch, g=.18, d=.5):
    for m in ch: place('brass', S.brass(m, d, .85), t, g)

# A — cold open: brass on the title, groove under the argument (to the Momo cut)
brass_hit(0.0, [65, 69, 72, 77], .14, .35); place('drums', S.crash(.6), 0.0, .2)
groove(0.0, 16.75, .9)
# B — Momo, half asleep: lazy e-piano only
for i, m in enumerate([72, 69, 65, 64]): place('keys', S.epiano(m, .9, .4), 16.85 + i * .5, .12)
padc(16.75, 2.2, [53, 57, 60, 64], .08)
# C — the argument picks up again
place('drums', S.tom(180, .8), 18.6, .2); place('drums', S.tom(140, .8), 18.75, .2)
groove(18.95, 25.75, 1.0)
# D — the sigh (silence), then soft keys under the app + the choice
for i, (ch, r) in enumerate([CH[2], CH[3], CH[0], CH[1]] * 2):
    tt = 27.4 + i * BAR / 2
    if tt > 35.2: break
    for m in ch: place('keys', S.epiano(m, BAR / 2 - .05, .35), tt, .08)
    place('bass', S.bass(r, .5, .5, 'D'), tt, .2)
for k in range(8): place('bell', S.bell(84 + [0, 4, 7, 11, 12, 16, 19, 24][k], 1.2, .4), 28.9 + k * .07, .05)
padc(31.5, 3.9, [57, 60, 64, 67], .07)
# E — "c'est qui, la plus grande chambre ?": tension pulse + riser, then one beat of silence
for k in range(8): place('bass', S.bass(38, .18, .6, 'P'), 35.5 + k * BEAT / 2 * 1.0, .22)
padc(35.5, 3.8, [50, 53, 57, 61], .08)
place('fx_' if False else 'pad', np.stack([S.riser(2.2, .5)] * 2, 1), 37.1, .05)
# F — Momo's nervous laugh: tiptoe pizzicato-ish e-piano
for i, m in enumerate([72, 71, 72, 74, 72, 71, 69, 67]): place('keys', S.epiano(m, .2, .35), 39.85 + i * .38, .1)
place('brass', S.brass(55, .6, .6, .5), 42.7, .12); place('brass', S.brass(54, .9, .5, .4, .03), 43.0, .1)
# G — end card: brass hit + crash + chord
brass_hit(43.25, [65, 69, 72, 76, 79], .17, 1.2); place('drums', S.crash(.8), 43.25, .25); place('drums', S.kick(1), 43.25, .4)
for m in CH[0][0]: place('keys', S.epiano(m, 1.6, .5), 43.25, .1)
place('bass', S.bass(41, 1.4, .8, 'T'), 43.25, .3)

# silence cuts (the sigh and the beat before Momo)
for a0, a1 in [(25.8, 27.35), (39.3, 39.78)]:
    a, b = int(a0 * SR), int(a1 * SR); f = int(.02 * SR)
    for k in BUS: BUS[k][a - f:a] *= np.linspace(1, 0, f)[:, None]; BUS[k][a:b] = 0
rev = S.IR_HALL
send = sum(BUS[k] * v for k, v in dict(keys=.25, pad=.4, brass=.2, bell=.5, gtr=.12, drums=.04).items()).mean(1)
wet = np.stack([fftconvolve(send, rev[:, c])[:N] for c in range(2)], 1)
music = sum(BUS.values()) + wet * .5
for a0, a1 in [(25.8, 27.35), (39.3, 39.78)]: music[int(a0 * SR):int(a1 * SR)] *= .0
music = np.stack([X.hp(music[:, c], 35) for c in range(2)], 1); music = music / np.abs(music).max() * .85

# —— foley ——
fx = np.zeros((N, 2))
def nz(d): return rng.standard_normal(int(d * SR))
def paper():
    x = np.zeros(int(.5 * SR))
    for k in range(5): s = int(k * .07 * SR); b = X.bp(nz(.06), 1500, 6000) * np.exp(-np.arange(int(.06 * SR)) / SR / .02); x[s:s + len(b)] += b
    return X.norm(x)
def tone(f, d, tau, f1=None):
    t = np.arange(int(d * SR)) / SR; ff = f if f1 is None else f * (f1 / f) ** (t / d)
    return np.sin(2 * np.pi * np.cumsum(ff) / SR) * np.exp(-t / tau) * np.minimum(1, t / .003)
def hum(d):
    t = np.arange(int(d * SR)) / SR; x = np.sin(2 * np.pi * 100 * t) + .5 * np.sin(2 * np.pi * 200 * t) + .2 * X.bp(nz(d), 300, 900)
    return x * np.minimum(1, t / .2) * np.minimum(1, (d - t) / .2) * .5
for e in E['ev']:
    ty, t = e['type'], e['t']; p = float(rng.uniform(-.2, .2))
    if ty == 'paper': X.add(fx, paper(), t, .18, p)
    elif ty == 'whoosh': X.add(fx, X.whoosh(.3, .7), t - .15, .18)
    elif ty == 'pop': X.add(fx, X.pop(1), t, .22, p)
    elif ty == 'tick': X.add(fx, X.click(1.4, .6), t, .12, p)
    elif ty == 'impact': X.add(fx, X.thump(1, 60), t, .45); X.add(fx, X.norm(X.bp(nz(.25), 200, 3000) * np.exp(-np.arange(int(.25 * SR)) / SR / .05)), t, .12)
    elif ty == 'stamp': X.add(fx, X.thump(.9, 90), t, .4); X.add(fx, X.clack(1, 1), t, .2)
    elif ty == 'beep': X.add(fx, tone(1760, .25, .08), t, .08); X.add(fx, tone(1760, .25, .08), t + .18, .06)
    elif ty == 'hum': X.add(fx, hum(e['d']), t, .1)
    elif ty == 'ding': X.add(fx, X.ding(.8), t, .2)
    elif ty == 'boing': X.add(fx, tone(330, .5, .25, 520) * (1 + .3 * np.sin(np.arange(int(.5 * SR)) / SR * 2 * np.pi * 14)), t, .12)
    elif ty == 'gulp': X.add(fx, tone(420, .18, .06, 180), t, .25)
    elif ty == 'logo': X.add(fx, X.pop(1), t, .2)
# ambience: soft room tone + far city
amb = np.stack([X.lp(X.brown(DUR), 500) * .02] * 2, 1)

# —— dialogue ——
vo = np.zeros((N, 2))
for e in E['ev']:
    if e['type'] != 'voice': continue
    y, sr = sf.read(os.path.join(HERE, 'voices', e['id'] + '.wav'))
    if y.ndim > 1: y = y.mean(1)
    y = X.compress(y / np.abs(y).max(), .3, 2.8); y = y / (np.sqrt((y ** 2).mean()) + 1e-9) * .12
    pan = {'INES': -.12, 'BASTIEN': .12, 'MOMO': 0}[e['who']]
    X.add(vo, y, e['t'], 1.0, pan)
er = np.zeros(int(.09 * SR)); er[0] = 1
for dly, gdb in [(.011, .16), (.019, .11), (.031, .08), (.047, .05)]: er[int(dly * SR)] += gdb
vo = np.stack([fftconvolve(vo[:, c], er)[:N] for c in range(2)], 1)
act = (np.abs(vo).max(1) > .01).astype(float)
duck = 1 - .62 * np.clip(uniform_filter1d(maximum_filter1d(act, int(.3 * SR)), int(.15 * SR)), 0, 1)
mix = music * .5 * duck[:, None] + fx * .8 + vo + amb
mix[int((DUR - .03) * SR):] = 0
for c in range(2): mix[:, c] = X.limit(mix[:, c], .95)
sf.write(os.path.join(HERE, 'mix.wav'), mix.astype(np.float32), SR)
def rms_db(x): return 20 * np.log10(np.sqrt((x ** 2).mean()) + 1e-9)
print('mix peak %.3f rms %.1f | voice %.1f music %.1f sfx %.1f' % (np.abs(mix).max(), rms_db(mix), rms_db(vo), rms_db(music * .5 * duck[:, None]), rms_db(fx * .8)))
