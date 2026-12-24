"""Ép. 14 : toutes les répliques sont des prises ElevenLabs archivées (crédits épuisés jusqu'au 27 déc.).
Coupe chaque extrait au silence le plus proche des bornes données, écrit voices/<id>.wav, dur.json, lips.json."""
import json, numpy as np, soundfile as sf, os
S='/home/claude/budgetloyer-videos/series/teleporteur'
CLIPS={  # id: (épisode, prise, début approx, fin approx)
 'g1':('ep06','g2',0,1.1),     # Et hop !
 'g2':('ep01','g3',0,None),    # Bon… il m'a coûté trois mois de loyer.
 'g3':('ep02','g3',3.8,None),  # Plus la machine.
 'g4':('ep04','g3',3.3,None),  # Et la télécommande : 900 €.
 'g5':('ep11','g3',2.4,None),  # Huit machines… Huit FACTURES ?!
 'v1':('ep12','v2',0,.98),     # Gary.
 'g6':('ep12','g4',0,None),    # Tout ?! Mais… je l'ai déjà dépensé !
 'v2':('ep12','v4',0,None),    # Ou alors… on regarde ce qu'il nous reste ce mois. Sur BudgetLoyer.com.
}
dur,lips={},{}
for k,(e,p,a,b) in CLIPS.items():
    y,sr=sf.read(f'{S}/{e}/voices/{p}.wav'); y=y.mean(1) if y.ndim>1 else y
    h=sr//100; n=len(y)//h; r=np.sqrt((y[:n*h].reshape(n,h)**2).mean(1)); thr=r.max()*.04
    def snap(t):  # nearest quiet frame
        i=int(t*100); best=None
        for d in range(0,40):
            for j in (i-d,i+d):
                if 0<=j<n and r[j]<thr: return j
        return i
    i0=0 if a==0 else snap(a); i1=n if b is None else snap(b)
    on=np.where(r[i0:i1]>thr)[0]; i0,i1=i0+max(0,on[0]-2),i0+min(i1-i0,on[-1]+6)
    z=y[i0*h:i1*h].copy(); q=int(.005*sr); z[:q]*=np.linspace(0,1,q); z[-q:]*=np.linspace(1,0,q)
    sf.write(f'voices/{k}.wav',z.astype(np.float32),sr); dur[k]=round(len(z)/sr,3)
    f=sr//24; fr=np.array([np.sqrt((z[i:i+f]**2).mean()) for i in range(0,len(z),f)]); fr=np.clip((fr/(np.percentile(fr,95)+1e-9)-.12)/.88,0,1)
    lips[k]=[round(float(v),2) for v in fr]
    print(k,e,p,round(i0/100,2),round(i1/100,2),dur[k])
json.dump(dur,open('voices/dur.json','w')); json.dump(lips,open('voices/lips.json','w'))
