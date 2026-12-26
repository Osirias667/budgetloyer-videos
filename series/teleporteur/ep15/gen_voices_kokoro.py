import sys, subprocess, numpy as np, soundfile as sf
sys.path.insert(0,'/home/claude/budgetloyer-videos')
import voix
k=voix._kokoro()
P={'GARY':([("ff_siwis",.5),("bm_lewis",.5)],1.12),'VASK':([("ff_siwis",.4),("pm_alex",.6)],.92),'G27':([("ff_siwis",.45),("bm_george",.55)],1.0)}
L=[('g1','GARY',"Deux mille vingt-sept, c'est MON année ! Pour vérifier… je vais voir le Gary de deux mille vingt-sept !"),
('v1','VASK',"… Ça a coûté combien ?"),
('g2','GARY',"Et hop ! … Attends. C'est moi, ça ?"),
('h1','G27',"Salut, moi. T'as encore construit une machine ?"),
('v2','VASK',"Gary. Il habite dans un carton."),
('h2','G27',"Mes résolutions ? Toutes ratées. Et je viens chercher… le loyer de janvier."),
('g3','GARY',"Attends… s'il est fauché en deux mille vingt-sept… alors moi aussi ?!"),
('v3','VASK',"Ou alors… on se fixe un objectif d'épargne pour deux mille vingt-sept. Sur BudgetLoyer point com."),]
R='/home/claude/lemo-opuscar/films/teleporteur-ep15/voices/raw/'
for i,w,t in L:
    mix,sp=P[w]; st=sum(a*k.get_voice_style(v) for v,a in mix)
    s,sr=k.create(t,voice=st,speed=sp,lang='fr-fr'); sf.write(R+i+'.wav',np.asarray(s,np.float32),sr)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',R+i+'.wav','-af','highpass=f=80,equalizer=f=3000:t=q:w=1.2:g=2,acompressor=threshold=-22dB:ratio=2.5:attack=5:release=120,loudnorm=I=-18:TP=-3','-b:a','192k',R+i+'.mp3'],check=True)
    print(i,len(s)/sr)
