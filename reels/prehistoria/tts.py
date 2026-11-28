import json,sys,re,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
K="/home/user/claude-animation-skills/kit/models"
k=Kokoro(K+"/kokoro-v1.0.onnx",K+"/voices-v1.0.bin")
voice=sys.argv[1] if len(sys.argv)>1 else "pm_alex"; sp=float(sys.argv[2]) if len(sys.argv)>2 else 1.15
lines=json.load(open("script.json"))
fix=lambda s:s.replace("24","vinte e quatro").replace("T-Rex","Tirex")
out=[];t=0;meta=[]
for L in lines:
    s,sr=k.create(fix(L),voice=voice,speed=sp,lang="pt-br")
    idx=np.where(np.abs(s)>.01)[0]; s=s[max(0,idx[0]-int(.02*sr)):idx[-1]+int(.05*sr)]
    meta.append({"text":L,"start":t,"dur":len(s)/sr}); out.append(s)
    g=.12+(.14 if L.endswith("?") else 0); out.append(np.zeros(int(g*sr),s.dtype)); t+=len(s)/sr+g
sf.write("audio/vo.wav",np.concatenate(out),sr); json.dump(meta,open("audio/lines.json","w"),indent=1)
words=[]
for li,m in enumerate(meta):
    ws=m["text"].split(); wt=[max(1,len(re.findall(r"[aeiouáéíóúâêôãõà]+",w.lower())))+.3 for w in ws]
    if "24" in ws: wt[ws.index("24")]=5
    tot=sum(wt); c=m["start"]
    for w,x in zip(ws,wt):
        d=m["dur"]*x/tot; words.append({"w":w,"s":round(c,3),"e":round(c+d,3),"line":li}); c+=d
open("web/words.js","w").write("const WORDS="+json.dumps(words)+";"); open("web/warp.js","w").write("window.WARP=null;")
print("total",t); [print(round(m["start"],2),round(m["dur"],2),m["text"]) for m in meta]
