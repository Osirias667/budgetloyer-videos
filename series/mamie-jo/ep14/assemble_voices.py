"""Ép. 14 : voix 100 % ElevenLabs archivées (Grandma Clo des ép. 3 et 11 ; crédits épuisés jusqu'au 27 déc.).
plan.json : id -> [dossier, prise, mode, a, b] ; mode 'w' = indices de mots (words.json), 's' = secondes ; None = début / fin de la prise.
Les coupes en secondes sont recalées sur le silence le plus proche (± 0,25 s)."""
import os, sys, json, shutil, numpy as np, soundfile as sf
film=sys.argv[1]; plan=json.load(open(sys.argv[2])); S='/home/claude/budgetloyer-videos/series/'
V=film+'/voices'; shutil.rmtree(V,ignore_errors=True); os.makedirs(V)
def env(y,sr):
    h=sr//100; return np.array([np.sqrt((y[i:i+h]**2).mean()) for i in range(0,len(y)-h,h)])
def quiet(y,sr,t):
    r=env(y,sr); c=int(t*100); lo,hi=max(0,c-25),min(len(r),c+25); return (lo+int(np.argmin(r[lo:hi])))/100
dur,lips,words={},{},{}
for k,(d,src,mode,a,b) in plan.items():
    y,sr=sf.read(S+d+'/voices/'+src+'.wav')
    if y.ndim>1: y=y.mean(1)
    if mode=='w':
        w=json.load(open(S+d+'/voices/words.json'))[src]; t0=w[a][1]-.03 if a is not None else 0; t1=w[b][1] if b is not None and b<len(w) else len(y)/sr
    else:
        t0=quiet(y,sr,a) if a else 0; t1=quiet(y,sr,b) if b is not None else len(y)/sr
    y=y[max(0,int(t0*sr)):int(t1*sr)].copy()
    r=env(y,sr); on=np.where(r>r.max()*.04)[0]; h=sr//100
    y=y[max(0,(on[0]-3)*h):min(len(y),(on[-1]+6)*h)]
    q=int(.006*sr); y[-q:]*=np.linspace(1,0,q); y[:q]*=np.linspace(0,1,q)
    if sr!=48000: raise SystemExit('sr '+str(sr))
    z=y.astype(np.float32); sf.write(V+'/'+k+'.wav',z,48000); dur[k]=round(len(z)/48000,3); hh=48000//24
    fr=np.array([np.sqrt((z[i:i+hh]**2).mean()) for i in range(0,len(z),hh)]); fr=np.clip((fr/(np.percentile(fr,95)+1e-9)-.12)/.88,0,1)
    lips[k]=[round(float(v),2) for v in fr]; words[k]=[]
    print(k, round(t0,2), round(t1,2), dur[k])
for n,o in (('dur',dur),('lips',lips),('words',words)): json.dump(o,open(f'{V}/{n}.json','w'),ensure_ascii=False)
print(round(sum(dur.values()),1))
