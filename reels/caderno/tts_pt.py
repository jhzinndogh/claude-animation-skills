import json, os, sys, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
K="/home/user/claude-animation-skills/kit/models"
k=Kokoro(K+"/kokoro-v1.0.onnx",K+"/voices-v1.0.bin")
voice=sys.argv[1] if len(sys.argv)>1 else "pm_alex"; speed=float(sys.argv[2]) if len(sys.argv)>2 else 1.12
lines=json.load(open("script.json")); out=[]; t=0; words=[]
for i,L in enumerate(lines):
    s,sr=k.create(L.replace("Light","Laite").replace("Death Note","Déf Nôut").replace("IP","ai pi").replace("Shinigami","Xinigâmi"),voice=voice,speed=speed,lang="pt-br")
    idx=np.where(np.abs(s)>.01)[0]; s=s[max(0,idx[0]-int(.02*sr)):idx[-1]+int(.05*sr)]
    d=len(s)/sr; ws=L.split(); tot=sum(len(w)+1 for w in ws); c=0
    for w in ws:
        a=t+d*c/tot; c+=len(w)+1; words.append({"w":w,"s":round(a,3),"e":round(t+d*c/tot,3),"line":i})
    g=np.zeros(int((.18 if L.rstrip()[-1] in "?:…." else .1)*sr),dtype=s.dtype); out+=[s,g]
    t+=d+len(g)/sr
sf.write("audio/vo.wav",np.concatenate(out),sr)
json.dump(words,open("audio/words_new.json","w"))
open("web/words.js","w").write("const WORDS="+json.dumps(words)+";"); open("web/warp.js","w").write("window.WARP=null;")
print(round(t,2))
for i in range(len(lines)):
    lw=[w for w in words if w["line"]==i]; print(i,lw[0]["s"],lw[-1]["e"])
