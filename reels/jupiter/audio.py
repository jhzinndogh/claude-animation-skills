import numpy as np, soundfile as sf
from scipy import signal
SR=44100; vo,sr=sf.read('audio/vo.wav'); vo=vo if vo.ndim==1 else vo.mean(1)
DUR=80.6; N=int(DUR*SR); rng=np.random.default_rng(5); T=lambda n:np.arange(n)/SR
def lp(x,f): b,a=signal.butter(2,f/(SR/2),'low'); return signal.lfilter(b,a,x)
def hp(x,f): b,a=signal.butter(2,f/(SR/2),'high'); return signal.lfilter(b,a,x)
def bp(x,l,h): b,a=signal.butter(2,[l/(SR/2),h/(SR/2)],'band'); return signal.lfilter(b,a,x)
sfx=np.zeros(N); mus=np.zeros(N)
def place(buf,x,at,g=1.):
    i=int(at*SR); j=min(len(buf),i+len(x))
    if 0<=i<len(buf): buf[i:j]+=x[:j-i]*g
def thud(f0=55,d=.7):
    n=int(d*SR);t=T(n);f=f0*(1+2*np.exp(-t*25));return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*6)+lp(rng.standard_normal(n),700)*np.exp(-t*30)*.5
def stamp(): n=int(.3*SR);t=T(n);return thud(90,.3)*.7+bp(rng.standard_normal(n),300,3000)*np.exp(-t*40)
def static(d,g=1): n=int(d*SR);return bp(rng.standard_normal(n),800,7000)*g*np.minimum(1,T(n)/.02)*np.minimum(1,(d-T(n))/.03)
def beep(f=1000,d=.15): n=int(d*SR);t=T(n);return np.sin(2*np.pi*f*t)*np.minimum(1,t/.005)*np.minimum(1,(d-t)/.01)*.5
def whoosh(d=.4): n=int(d*SR);t=T(n);return bp(rng.standard_normal(n),300,4000)*np.sin(np.pi*t/d)**2*1.2
def boom(d=3): n=int(d*SR);t=T(n);return lp(rng.standard_normal(n),180)*np.exp(-t*1.2)*3+np.sin(2*np.pi*40*t)*np.exp(-t*1.5)
def riser(d): n=int(d*SR);t=T(n);f=120*2**(t/d*3);return (np.sin(2*np.pi*np.cumsum(f)/SR)*.3+bp(rng.standard_normal(n),900,6000)*.4)*(t/d)**2
# music: low dark drone + heartbeat-ish pulse, swelling
t=T(N); drone=sum(np.sin(2*np.pi*f*t+k)*a for k,(f,a) in enumerate([(55,.5),(55.4,.4),(82.4,.25),(110.7,.12),(77.8,.15)]))
drone*= .6+.4*np.sin(2*np.pi*t/9)**2
inten=np.interp(t,[0,25,30,42,57,62,73,76,80.2,80.3,DUR],[.5,.6,.9,1.1,1.3,.7,.8,1,1.1,0,0])
mus+=drone*inten*.5
for b in np.arange(30.3,57.3,.85): place(mus,thud(48,.4),b,.35); place(mus,thud(44,.4),b+.22,.2)
mus+=hp(rng.standard_normal(N),3000)*.02  # tape hiss
# sfx cues
place(sfx,static(.3),0,.6); place(sfx,beep(1400,.08),.2,.3)
for k in [3.3,3.9,4.5,5.1]: place(sfx,stamp(),k+.15,.9)
place(sfx,thud(40,1.5),6.12,.9)
for k in [11.4,11.95,12.65,13.35,13.8]: place(sfx,whoosh(.25),k,.5)
place(sfx,stamp(),16.5,.9); place(sfx,whoosh(),21.3,.6); place(sfx,stamp(),21.6,.5)
place(sfx,boom(2.5),23.8,.7); place(sfx,whoosh(),25.7,.6); place(sfx,riser(2.4),30.3,.6)
for k in np.arange(32.4,34,.25): place(sfx,beep(880,.12),k,.35)
place(sfx,static(.9),34.04,.7); place(sfx,beep(600,.8),35,.35)
place(sfx,riser(2.2),39.6,.5); place(sfx,static(1.5,.5),41.5,.6)
for k in [45.32,46.02,46.52,47.02]: place(sfx,thud(70,.6),k,1.)
for k in np.arange(47.6,52.5,1.3): place(sfx,static(.15,.4),k,.4)
for k in np.arange(52.7,57.3,.66): place(sfx,beep(1000,.09),k,.3)
for k in [54.04,54.84,55.64,56.34]: place(sfx,beep(1000,.9),k,.45)
place(sfx,boom(2),57.9,.8); place(sfx,whoosh(.6),58,.6)
place(sfx,whoosh(.8),60.72,.4); place(sfx,stamp(),67.2,1.); place(sfx,thud(35,2),66.64,.6)
for k in [70.7,71.4]: place(sfx,stamp(),k,1.)
place(sfx,thud(40,2),72.1,.8); place(sfx,static(.3),73.32,.6); place(sfx,stamp(),74.2,.8)
place(sfx,riser(4.4),75.8,.5); place(sfx,beep(200,.05),80.2,0)
# duck music under voice
env=np.abs(np.pad(vo,(0,max(0,N-len(vo))))[:N]); env=lp(env,4); duck=1-np.clip(env*6,0,.55)
mix=np.pad(vo,(0,max(0,N-len(vo))))[:N]*1.0+mus*.22*duck+sfx*.38
mix[int(80.25*SR):]=0
sf.write('audio/mix.wav',mix/np.max(np.abs(mix))*.9,SR)
