"""Le Téléporteur à loyer — score + foley + ElevenLabs dialogue → mix.wav
Instruments and cartoon foley are reused from the Sci-Fi Sitcom demo (styles/scifi-toon/demo); the cues are new.
Usage: .venv/bin/python films/<slug>/audio.py (cues recalés pour l'ép. 13 « La dimension des charges »)"""
import os, sys, json, re, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, fftconvolve, lfilter
from scipy.ndimage import maximum_filter1d, uniform_filter1d
HERE = os.path.dirname(os.path.abspath(__file__)); LIB = os.path.abspath(os.path.join(HERE, '../..'))
DEMO = os.path.join(LIB, 'styles/scifi-toon/demo')
sys.path.insert(0, os.path.join(LIB, 'core/audio'))
from sfx import t_, env_exp, noise, norm, brown, click, clack, whoosh, pop, ding, thump, compress, limit, add

E = json.load(open(os.path.join(HERE, 'events.json'))); DUR = E['dur']
SR = 48000; N = int(DUR * SR); BEAT = .5
rng = np.random.default_rng(11)

# —— pull the demo's instrument and foley definitions (functions only) ——
src = open(os.path.join(DEMO, 'music/score.py')).read()
inst = src[src.index('def tt(d)'):src.index('# Beat helpers')]
rev = src[src.index('def ir('):src.index('room, spr')]
exec(inst); exec(rev)
msrc = open(os.path.join(DEMO, 'mix.py')).read()
def nz(d): return rng.standard_normal(int(d * SR))
def brown_(d):
    w = np.cumsum(nz(d)); w -= np.linspace(w[0], w[-1], len(w)); return norm(hp(w, 20))
foley = msrc[msrc.index('def sweep('):msrc.index('FX = {')]
exec(foley)

class Bus:
    def __init__(s): s.b = np.zeros((N, 2))
    def add(s, x, at, g=1., pan=0.):
        st = int(round(at * SR))
        if x.ndim == 1: l, r = np.cos((pan + 1) * np.pi / 4) * 1.414, np.sin((pan + 1) * np.pi / 4) * 1.414; x = np.stack([x * l, x * r], 1)
        if st < 0: x = x[-st:]; st = 0
        e = min(N, st + len(x))
        if e > st: s.b[st:e] += x[:e - st] * g
    def cut(s, t0, t1, fade=.01):
        a, b = int(t0 * SR), min(N, int(t1 * SR)); f = int(fade * SR); s.b[a:b] = 0
        if a - f > 0: s.b[a - f:a] *= np.linspace(1, 0, f)[:, None]
BUS = {k: Bus() for k in ['drums', 'bass', 'lead', 'harm', 'fx']}
D, B, L, Hm, F = BUS['drums'], BUS['bass'], BUS['lead'], BUS['harm'], BUS['fx']

CH = [('Dm', [M('D3'), M('F3'), M('A3')], M('D2')), ('Bb', [M('Bb2'), M('D3'), M('F3')], M('Bb1')),
      ('Gm', [M('G2'), M('Bb2'), M('D3')], M('G1')), ('A7', [M('A2'), M('C#3'), M('E3'), M('G3')], M('A1'))]
def band(base, bars, gain=1., drums=True, arp=True):
    for bi in range(bars):
        name, ch, root = CH[bi % 4]; tb = base + bi * 4 * BEAT
        Hm.add(pad(4 * BEAT, [m + 12 for m in ch], .5, 1800, .05), tb, .5 * gain)
        for k in range(8):
            m = [root, root, root + 7, root + 12, root, root, root + 7, root + 10][k]
            B.add(bass(0, .22, m, 1., 1100), tb + k * BEAT / 2, .55 * gain)
        if arp:
            for k in range(16): Hm.add(pluck(0, .09, (ch + [ch[0] + 12])[k % 4] + 24, 1., .25, 3000), tb + k * BEAT / 4, .11 * gain, pan=.35 * (1 if k % 2 else -1))
        if drums:
            for k in range(4):
                if k in (0, 2): D.add(kick(1), tb + k * BEAT, .9 * gain)
                if k in (1, 3): D.add(snare(1), tb + k * BEAT, .42 * gain); D.add(clap(1), tb + k * BEAT, .22 * gain)
            D.add(kick(.8), tb + 2.5 * BEAT, .65 * gain)
            for k in range(8): D.add(hat(1), tb + k * BEAT / 2, (.2 if k % 2 else .13) * gain, pan=.3)
THEME = [(0, 1, 'D5'), (1, .5, 'A4'), (1.5, .5, 'Bb4'), (2, 1, 'A4'), (3, 1, 'E4'), (4, .5, 'F4'), (4.5, .5, 'E4'), (5, .75, 'Eb4'), (5.75, 1.25, 'D4')]
def melody(base, gain=1., octave=0, notes=THEME):
    t0, x = theremin([(base + b * BEAT, d * BEAT - .02, M(n) + octave) for b, d, n in notes]); L.add(x, t0, .45 * gain, pan=-.1)

# 1 — cold open: the portal pops on the downbeat (0.2), theme under Gary's line, hard stop on the cut to Vask
T0 = .2
D.add(crash(1), T0, .5); D.add(kick(1.2), T0, .6)
band(T0, 2, .85); melody(T0, .8)
for b in BUS.values(): b.cut(5.4, 7.38, .015)      # dead air for "… ça a coûté combien ?"
# 2 — the drag into the portal: riser
t0, th = theremin([(7.4, .05, M('D3')), (7.45, .5, M('A5'))], glide=.35, vib=.45, rate=6.2); L.add(th, t0, .4)
F.add(noise_riser(.6, .5), 7.4, .6)
# 3 — dimension M-2: a tiny oompah (tuba + xylophone), thins out for Vask's line
base = 8.0; D.add(crash(.8), base, .35)
for bar in range(3):
    for k in range(4):
        tb = base + bar * 2 + k * BEAT; root = [M('D2'), M('A1'), M('G1'), M('A1')][(bar * 2 + k // 2) % 4]
        B.add(tuba(0, .3, root if k % 2 == 0 else root + 7, 1.), tb, .5 * (.6 if tb > 13.6 else 1))
        if k % 2: D.add(snare(.6), tb, .15); D.add(hat(1), tb, .12)
xn = ['F5', 'A5', 'D6', 'A5', 'G5', 'Bb5', 'D6', 'Bb5', 'E5', 'A5', 'C#6', 'A5', 'D6', 'A5', 'F5', 'D5']
for i, n in enumerate(xn + xn[:8]): Hm.add(xylo(M(n), 1), base + i * .25, .14, pan=.3 * (1 if i % 2 else -1))
for b in BUS.values(): b.cut(14.5, 14.65, .02)
# 4 — the landlord's letter: a nervous low pad, then the sad trombone after "plus la machine"
Hm.add(pad(3.0, [M('D3'), M('F3'), M('Ab3')], .6, 900, .4), 14.7, .3); Hm.add(pad(2.7, [M('D3'), M('F3'), M('B3')], .6, 900, .3), 17.7, .35)
t0, sad = theremin([(19.85, .2, M('G3')), (20.02, .2, M('F#3')), (20.2, .3, M('F3'))], glide=.05, vib=.6, rate=6, bright=.4); L.add(sad, t0, .45)
# 5 — the payoff: soft Rhodes under Vask, the app counts up
for i, (ch, r) in enumerate([([M('D3'), M('F3'), M('A3'), M('C4')], M('D2')), ([M('G2'), M('B2'), M('D3'), M('F3')], M('G1'))] * 4):
    tb = 20.6 + i * 1.0
    if tb > 24.2: break
    for m in ch: Hm.add(rhodes(.9, m + 12, 1), tb, .08)
    B.add(bass(0, .4, r, 1, 600), tb, .3)
for k in range(9): Hm.add(pluck(0, .08, M('D5') + [0, 3, 7, 10, 12, 15, 19, 22, 24][k], 1, .25, 3500), 22.3 + k * .09, .13)
# 6 — finale on the end card
T6 = 25.0
D.add(crash(1.1), T6, .55); D.add(kick(1.2), T6, .6)
band(T6, 1, 1.0); melody(T6, 1.0, notes=THEME[:5])
hit = T6 + 1.9
Hm.add(brass(.4, [M('D4'), M('F4'), M('A4'), M('D5')], 1), hit, .4); B.add(bass(0, .4, M('D2'), 1, 500), hit, .6); D.add(crash(.6), hit, .3)
for b in BUS.values(): b.b[int((DUR - .02) * SR):] = 0

room, spr = ir(), spring_ir()
def conv(x, h): return np.stack([fftconvolve(x[:, c], h[:, c])[:N] for c in range(2)], 1)
send = {'drums': .08, 'bass': 0, 'lead': .28, 'harm': .22, 'fx': .2}
out = sum(b.b for b in BUS.values()) + conv(sum(BUS[k].b * send[k] for k in ['drums', 'harm', 'fx']), room) * .9 + conv(L.b * send['lead'], spr) * 1.1
for a0, a1 in [(5.4, 7.38), (14.5, 14.65)]:
    a, b = int(a0 * SR), int(a1 * SR); out[a:b] = 0
out = np.stack([hp(out[:, c], 30) for c in range(2)], 1); out = out / np.abs(out).max() * .89

# —— foley from the picture's events ——
sfxb = np.zeros((N, 2))
def printer(d):
    x = np.zeros(int(d * SR))
    for k in range(int(d / .05)):
        c = clack(1.6 + rng.random() * .3, .5); s = int(k * .05 * SR)
        x[s:s + len(c)] += c[:len(x) - s]
    return norm(x + bp(nz(d), 800, 3000) * .15)
def typing(d):
    x = np.zeros(int(d * SR))
    for k in range(int(d / .033)): c = tic(); s = int(k * .033 * SR); x[s:s + len(c)] += c[:len(x) - s] * (.6 + .4 * rng.random())
    return norm(x)
for e in E['ev']:
    ty, t = e['type'], e['t']; p = float(rng.uniform(-.2, .2))
    if ty == 'portal_open': add(sfxb, portal_open(), t, .7, p)
    elif ty == 'portal_close': add(sfxb, portal_close(), t, .45, p)
    elif ty == 'suck': add(sfxb, suck(), t, .45, p)
    elif ty == 'wipe': add(sfxb, portal_whoosh(), t - .2, .5)
    elif ty == 'spit': add(sfxb, pop(1), t, .35, p)
    elif ty == 'land': add(sfxb, boing() if e.get('who') == 'GARY' else thud(), t, .4 if e.get('who') == 'GARY' else .5, p)
    elif ty == 'grab': add(sfxb, swish(), t, .3, p)
    elif ty == 'typing': add(sfxb, typing(e['d']), t, .16, -.4)
    elif ty == 'coo': add(sfxb, coo(), t, .45, -.3)
    elif ty == 'printer': add(sfxb, printer(e['d']), t, .22, .2)
    elif ty == 'gulp': add(sfxb, gulp(), t, .5, -.2)
    elif ty == 'cloth': add(sfxb, cloth(), t, .2, .2)
    elif ty == 'ding': add(sfxb, ding(.8), t, .22, .2)
    elif ty == 'ding2': add(sfxb, shopbell(), t, .3)
    elif ty == 'count':
        for k in range(10): add(sfxb, blip(), t + k * e['d'] / 10, .12, .1)
    elif ty == 'logo': add(sfxb, slam() * .5, t, .45)
    elif ty == 'pop': add(sfxb, pop(1), t, .3)
    elif ty == 'zap': add(sfxb, portal_close(), t, .3, p)
    elif ty == 'squeeze': add(sfxb, squeak(), t, .25, p)
    elif ty == 'splash': add(sfxb, plip(), t, .4, -.1); add(sfxb, gulp(), t + .05, .2, -.1)
    elif ty == 'paper':
        for k in range(int(e['d'] / .35)): add(sfxb, cloth(), t + k * .35, .18, .2)

# —— ambience: rain on the flat's window; wind under the bridge ——
amb = np.zeros((N, 2))
def rain(d): return lp(hp(nz(d), 1500), 7000) * .02 + lp(brown_(d), 400) * .02
def wind(d): return lp(brown_(d), 700) * .045
for a0, a1, f in [(0, 8.0, rain), (8.0, 20.4, wind), (20.4, 25.0, rain)]: add(amb, fade(f(a1 - a0), .03, .05), a0, 1.0)

# —— dialogue: Kokoro takes (ElevenLabs connector down on 22 Dec. 2026), balanced by RMS, a touch of room ——
vob = np.zeros((N, 2))
for e in E['ev']:
    if e['type'] != 'voice': continue
    y, sr = sf.read(os.path.join(HERE, 'voices', e['id'] + '.wav'))
    if y.ndim > 1: y = y.mean(1)
    y = compress(y / np.abs(y).max(), .3, 2.8); y = y / (np.sqrt((y ** 2).mean()) + 1e-9) * .12
    add(vob, y, e['t'], 1.0 if e['who'] == 'VASK' else .9, .1 if e['who'] == 'VASK' else -.1)
er = np.zeros(int(.09 * SR)); er[0] = 1
for dly, gdb in [(.011, .2), (.019, .14), (.031, .1), (.047, .06)]: er[int(dly * SR)] += gdb
vob = np.stack([fftconvolve(vob[:, c], er)[:N] for c in range(2)], 1)

act = (np.abs(vob).max(1) > .01).astype(float)
duck = 1 - .6 * np.clip(uniform_filter1d(maximum_filter1d(act, int(.3 * SR)), int(.15 * SR)), 0, 1)
mix = out * .62 * duck[:, None] + sfxb * .8 + vob + amb * .9
for c in range(2): mix[:, c] = limit(mix[:, c], .95)
sf.write(os.path.join(HERE, 'mix.wav'), mix.astype(np.float32), SR)
def rms_db(x): return 20 * np.log10(np.sqrt((x ** 2).mean()) + 1e-9)
print('mix peak %.3f rms %.1f | voice %.1f music %.1f sfx %.1f' % (np.abs(mix).max(), rms_db(mix), rms_db(vob), rms_db(out * .62 * duck[:, None]), rms_db(sfxb * .8)))
