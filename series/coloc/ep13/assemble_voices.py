"""Assemble les voix d'un épisode : nouvelles prises (newraw/*.mp3, traitées comme prep_voices.py) + extraits réutilisés de voix archivées."""
import os, sys, json, shutil, subprocess, numpy as np, soundfile as sf
film, plan = sys.argv[1], json.load(open(sys.argv[2]))
S='/home/claude/budgetloyer-videos/series/'
tmp=film+'/_prep'; shutil.rmtree(tmp,ignore_errors=True); os.makedirs(tmp+'/voices/raw')
for f in os.listdir(film+'/newraw'):
    if f.endswith('.mp3'): shutil.copy(film+'/newraw/'+f, tmp+'/voices/raw/'+f)
shutil.copy(film+'/newraw/words_new.json', tmp+'/voices/words_raw.json')
shutil.copy(film+'/prep_voices.py', tmp+'/prep_voices.py')
subprocess.run([sys.executable, tmp+'/prep_voices.py'], check=True, env={**os.environ,'TEMPO':'1.14','PAUSE':'.17'})
NW=json.load(open(tmp+'/voices/words.json'))
def src(spec):
    # spec: ["new", id] or [archive_dir, id, i0, i1]  (word indices, i1 exclusive; None = to the end)
    if spec[0]=='new':
        y,sr=sf.read(tmp+'/voices/'+spec[1]+'.wav'); return y,sr,NW[spec[1]]
    d,k,i0,i1=spec; y,sr=sf.read(S+d+'/voices/'+k+'.wav'); w=json.load(open(S+d+'/voices/words.json'))[k]
    t0=w[i0][1]; t1=w[i1][1] if i1 is not None and i1<len(w) else len(y)/sr
    a=max(0,int((t0-.03)*sr)); b=int(t1*sr); seg=y[a:b].copy()
    # trim trailing silence
    h=sr//100; r=np.array([np.sqrt((seg[i:i+h]**2).mean()) for i in range(0,len(seg)-h,h)]); on=np.where(r>r.max()*.04)[0]
    seg=seg[:min(len(seg),(on[-1]+6)*h)]; q=int(.006*sr); seg[-q:]*=np.linspace(1,0,q); seg[:q]*=np.linspace(0,1,q)
    ww=[[x[0],round(x[1]-t0+.03,2)] for x in w[i0:(i1 if i1 is not None else len(w))]]
    return seg,sr,ww
V=film+'/voices'; shutil.rmtree(V,ignore_errors=True); os.makedirs(V)
dur,lips,words={},{},{}
for k,parts in plan.items():
    out=[]; ws=[]; t=0
    for p in parts:
        y,sr,w=src(p)
        if out: g=np.zeros(int(.14*sr)); out.append(g); t+=len(g)/sr
        ws+=[[x[0],round(x[1]+t,2)] for x in w if not x[0].startswith('[') and not x[0].endswith(']')]
        out.append(y); t+=len(y)/sr
    z=np.concatenate(out).astype(np.float32); sf.write(V+'/'+k+'.wav',z,48000)
    dur[k]=round(len(z)/48000,3); h=48000//24
    fr=np.array([np.sqrt((z[i:i+h]**2).mean()) for i in range(0,len(z),h)]); fr=np.clip((fr/(np.percentile(fr,95)+1e-9)-.12)/.88,0,1)
    lips[k]=[round(float(v),2) for v in fr]; words[k]=ws
for n,o in (('dur',dur),('lips',lips),('words',words)): json.dump(o,open(f'{V}/{n}.json','w'),ensure_ascii=False)
print(dur, round(sum(dur.values()),1))
