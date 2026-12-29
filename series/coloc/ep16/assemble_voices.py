"""Ép. 14 : voix 100 % ElevenLabs archivées (crédits épuisés jusqu'au 27 déc.). plan.json : id -> [dossier, prise, mot début, mot fin (exclu)] ; None = prise entière."""
import os, sys, json, shutil, numpy as np, soundfile as sf
film=sys.argv[1]; plan=json.load(open(sys.argv[2])); S='/home/claude/budgetloyer-videos/series/'
V=film+'/voices'; shutil.rmtree(V,ignore_errors=True); os.makedirs(V)
dur,lips,words={},{},{}
for k,(d,src,i0,i1) in plan.items():
    y,sr=sf.read(S+d+'/voices/'+src+'.wav')
    if y.ndim>1: y=y.mean(1)
    if i0 is not None:
        w=json.load(open(S+d+'/voices/words.json'))[src]; t0=w[i0][1]; t1=w[i1][1] if i1 is not None and i1<len(w) else len(y)/sr
        y=y[max(0,int((t0-.03)*sr)):int(t1*sr)].copy()
        h=sr//100; r=np.array([np.sqrt((y[i:i+h]**2).mean()) for i in range(0,len(y)-h,h)]); on=np.where(r>r.max()*.04)[0]; y=y[:min(len(y),(on[-1]+6)*h)]
        q=int(.006*sr); y[-q:]*=np.linspace(1,0,q); y[:q]*=np.linspace(0,1,q)
    if sr!=48000: raise SystemExit('sr '+str(sr))
    z=y.astype(np.float32); sf.write(V+'/'+k+'.wav',z,48000); dur[k]=round(len(z)/48000,3); h=48000//24
    fr=np.array([np.sqrt((z[i:i+h]**2).mean()) for i in range(0,len(z),h)]); fr=np.clip((fr/(np.percentile(fr,95)+1e-9)-.12)/.88,0,1)
    lips[k]=[round(float(v),2) for v in fr]; words[k]=[]
for n,o in (('dur',dur),('lips',lips),('words',words)): json.dump(o,open(f'{V}/{n}.json','w'),ensure_ascii=False)
print(dur, round(sum(dur.values()),1))
