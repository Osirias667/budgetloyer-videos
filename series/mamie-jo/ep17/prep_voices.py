"""ElevenLabs mp3 → voices/<id>.wav : silences de début/fin coupés, pauses internes ramenées à PAUSE s, atempo ; dur.json, lips.json, words.json (mots recalés)
Usage : TEMPO=1.1 PAUSE=.2 python prep_voices.py [words_raw.json]"""
import os, json, sys, subprocess, numpy as np, soundfile as sf
HERE=os.path.dirname(os.path.abspath(__file__)); V=HERE+'/voices'; R=V+'/raw'
TP=float(os.environ.get('TEMPO','1.1')); PA=float(os.environ.get('PAUSE','.2'))
W=json.load(open(V+'/words_raw.json')) if os.path.exists(V+'/words_raw.json') else {}
dur,lips,words={},{},{}
for f in sorted(os.listdir(R)):
    if not f.endswith('.mp3'): continue
    k=f[:-4]; tmp=V+'/'+k+'_t.wav'
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',R+'/'+f,'-ac','1','-ar','48000',tmp],check=True)
    y,sr=sf.read(tmp); hop=480; n=len(y)//hop
    rms=np.sqrt((y[:n*hop].reshape(n,hop)**2).mean(1)); on=rms>rms.max()*.035
    keep=np.ones(n,bool); idx=np.where(on)[0]; keep[:max(0,idx[0]-3)]=False; keep[idx[-1]+8:]=False
    i=idx[0]
    while i<idx[-1]:
        if not on[i]:
            j=i
            while not on[j]: j+=1
            ex=(j-i)-int(PA*TP*100)
            if ex>0: m=(i+j)//2; keep[m-ex//2:m-ex//2+ex]=False
            i=j
        else: i+=1
    segs=[]; a=None
    for i in range(n+1):
        if i<n and keep[i]: a=i if a is None else a
        elif a is not None:
            s=y[a*hop:i*hop].copy(); q=int(.004*sr); s[:q]*=np.linspace(0,1,q); s[-q:]*=np.linspace(1,0,q); segs.append(s); a=None
    sf.write(tmp,np.concatenate(segs).astype(np.float32),sr)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',tmp,'-af',f'atempo={TP}',V+'/'+k+'.wav'],check=True); os.remove(tmp)
    cum=np.concatenate([[0],np.cumsum(keep)])*.01/TP
    words[k]=[[w,round(float(cum[min(n,int(s*100))]),2)] for w,s in W.get(k,[])]
    z,sr=sf.read(V+'/'+k+'.wav'); dur[k]=round(len(z)/sr,3); h=sr//24
    fr=np.array([np.sqrt((z[i:i+h]**2).mean()) for i in range(0,len(z),h)]); fr=np.clip((fr/(np.percentile(fr,95)+1e-9)-.12)/.88,0,1)
    lips[k]=[round(float(v),2) for v in fr]
for n_,o in (('dur',dur),('lips',lips),('words',words)): json.dump(o,open(f'{V}/{n_}.json','w'),ensure_ascii=False)
print(dur,round(sum(dur.values()),1))
