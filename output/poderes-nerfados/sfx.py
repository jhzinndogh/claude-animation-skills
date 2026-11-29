import json, numpy as np, wave
SR=44100; rng=np.random.default_rng(1)
def T(d): return np.arange(int(SR*d))/SR
def env(d,a=.005,r=None):
    t=T(d); r=r or d*.8; e=np.minimum(1,t/a)*np.exp(-t/max(r,1e-3)*3); return e
def noise(d): return rng.uniform(-1,1,int(SR*d))
def lp(x,k): # simple one-pole lowpass, k 0..1
    y=np.zeros_like(x); a=0
    for i in range(len(x)): a+=k*(x[i]-a); y[i]=a
    return y
def sweep(f0,f1,d,shape='sin'):
    t=T(d); f=np.geomspace(f0,f1,len(t)); ph=2*np.pi*np.cumsum(f)/SR
    return np.sin(ph) if shape=='sin' else np.sign(np.sin(ph))*.5
def lpf(x,cut):  # fft lowpass
    X=np.fft.rfft(x); fr=np.fft.rfftfreq(len(x),1/SR); X[fr>cut]=0; return np.fft.irfft(X,len(x))
def hpf(x,cut):
    X=np.fft.rfft(x); fr=np.fft.rfftfreq(len(x),1/SR); X[fr<cut]=0; return np.fft.irfft(X,len(x))
def bp(x,lo,hi): return hpf(lpf(x,hi),lo)
S={}
d=.45; t=T(d); S['whoosh']=bp(noise(d),300,3000)*np.sin(np.pi*t/d)**2*.8
S['hit']=np.concatenate([lpf(noise(.25),2500)*env(.25,.001,.08)*1.0])+np.pad(sweep(180,50,.25)*env(.25,.001,.12),(0,0))
S['boom']=lpf(noise(1.4),600)*env(1.4,.003,.6)*1.2+sweep(90,35,1.4)*env(1.4,.003,.5)
S['pop']=sweep(400,1400,.09)*env(.09,.001,.05)
S['ding']=(np.sin(2*np.pi*1320*T(.9))+.5*np.sin(2*np.pi*2640*T(.9)))*env(.9,.002,.5)*.5
S['zap']=sweep(2000,200,.35,'sq')*env(.35,.002,.2)*.6+bp(noise(.35),2000,6000)*env(.35,.002,.15)*.3
S['snip']=bp(noise(.12),3000,9000)*env(.12,.001,.03)*1.2
S['clank']=(np.sin(2*np.pi*620*T(.6))+np.sin(2*np.pi*1730*T(.6))*.6)*env(.6,.001,.25)*.5+bp(noise(.6),1500,5000)*env(.6,.001,.05)*.5
S['heal']=sum(np.sin(2*np.pi*f*T(1.2))*np.sin(np.pi*T(1.2)/1.2) for f in [880,1100,1320,1760])*.12
S['aura']=bp(noise(1.6),80,700)*np.sin(np.pi*T(1.6)/1.6)*1.0
S['rise']=sweep(80,600,6.5,'sq')*np.linspace(.05,.35,int(SR*6.5))+bp(noise(6.5),100,800)*np.linspace(.1,.6,int(SR*6.5))
S['charge']=sweep(200,900,2.8)*np.linspace(.05,.4,int(SR*2.8))
S['freeze']=sweep(1200,80,1.0)*env(1.0,.002,.6)*.5+bp(noise(1.0),200,2000)*env(1.0,.002,.2)*.4
S['tick']=bp(noise(.05),2000,6000)*env(.05,.0005,.01)*1.2
b=[]; 
for i in range(10): b.append(S['hit'][:int(SR*.12)]*.6)
S['barrage']=np.concatenate(b)
S['door']=lpf(noise(.5),900)*env(.5,.01,.2)*.8+sweep(300,180,.5)*env(.5,.01,.2)*.3
S['splash']=bp(noise(1.0),300,5000)*env(1.0,.01,.4)*1.0
S['deflate']=sweep(500,120,.8)*env(.8,.01,.6)*.4
S['dome']=sweep(150,500,1.2)*np.sin(np.pi*T(1.2)/1.2)*.35+bp(noise(1.2),500,3000)*np.sin(np.pi*T(1.2)/1.2)*.2
S['swap']=sweep(300,2400,.25)*env(.25,.001,.2)*.4+sweep(2400,300,.25)*env(.25,.001,.2)*.2
S['bubbles']=np.concatenate([sweep(300+i*40,900+i*60,.08)*env(.08,.001,.05)*.4 for i in range(12)]+[np.zeros(int(SR*.05))])
S['crackle']=bp(noise(2.0),1500,7000)*(rng.random(int(SR*2.0))>.97)*1.5
S['fizzle']=bp(noise(.6),2000,8000)*env(.6,.002,.25)*.5+sweep(900,200,.6)*env(.6,.002,.3)*.2
S['bonk']=sweep(700,250,.25)*env(.25,.001,.12)*.8
S['glass']=sum(np.sin(2*np.pi*f*T(.9)) for f in [2300,3100,4200])*env(.9,.001,.3)*.2
S['laugh']=np.concatenate([sweep(320,260,.13)*env(.13,.01,.08)*.4 for i in range(6)])
S['swirl']=bp(noise(1.6),150,1500)*np.sin(np.pi*T(1.6)/1.6)*(.6+.4*np.sin(2*np.pi*6*T(1.6)))
S['hum']=(np.sin(2*np.pi*110*T(2.5))+.5*np.sin(2*np.pi*220.5*T(2.5)))*np.sin(np.pi*T(2.5)/2.5)*.25
S['slow']=sweep(900,90,4.5)*np.linspace(.3,.05,int(SR*4.5))
S['tele']=sweep(3000,400,.18)*env(.18,.001,.1)*.4
S['yawn']=sweep(420,180,1.2)*np.sin(np.pi*T(1.2)/1.2)*.25
DUR=545; out=np.zeros(SR*DUR)
for at,k,g in json.load(open('sfx.json')):
    x=S[k]*g*.55; i=int(at*SR); j=min(len(out),i+len(x)); out[i:j]+=x[:j-i]
out=np.tanh(out*1.2)*.8
with wave.open('sfx.wav','wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out*32767).astype(np.int16).tobytes())
print('ok')
