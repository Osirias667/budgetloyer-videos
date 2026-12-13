"""ElevenLabs mp3 → voices/<id>.wav (mono 48k, silences trimmed), dur.json, lips.json (mouth opening per 1/24 s)"""
import os, json, subprocess, numpy as np, soundfile as sf
HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.join(HERE, 'voices'); R = os.path.join(V, 'raw')
dur = json.load(open(os.path.join(V,'dur.json'))) if os.path.exists(os.path.join(V,'dur.json')) else {}
lips = json.load(open(os.path.join(V,'lips.json'))) if os.path.exists(os.path.join(V,'lips.json')) else {}
for f in sorted(os.listdir(R)):
    if not f.endswith('.mp3'): continue
    k = f[:-4]; tmp = os.path.join(V, k + '_t.wav')
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', os.path.join(R, f), '-af', 'atempo=' + os.environ.get('TEMPO', '1.0'), '-ac', '1', '-ar', '48000', tmp], check=True)
    y, sr = sf.read(tmp); os.remove(tmp)
    a = np.abs(y); thr = max(a.max() * .03, 1e-4); idx = np.where(a > thr)[0]
    s0 = max(0, idx[0] - int(.03 * sr)); s1 = min(len(y), idx[-1] + int(.08 * sr))
    y = y[s0:s1]; n = len(y)
    y[:int(.005 * sr)] *= np.linspace(0, 1, int(.005 * sr)); y[-int(.02 * sr):] *= np.linspace(1, 0, int(.02 * sr))
    sf.write(os.path.join(V, k + '.wav'), y.astype(np.float32), sr)
    dur[k] = round(n / sr, 3)
    hop = sr // 24; fr = []
    for i in range(0, n, hop):
        seg = y[i:i + hop]; fr.append(np.sqrt((seg ** 2).mean()) if len(seg) else 0)
    fr = np.array(fr); fr = np.clip((fr / (np.percentile(fr, 95) + 1e-9) - .12) / .88, 0, 1)
    lips[k] = [round(float(v), 2) for v in fr]
json.dump(dur, open(os.path.join(V, 'dur.json'), 'w')); json.dump(lips, open(os.path.join(V, 'lips.json'), 'w'))
print(dur)
