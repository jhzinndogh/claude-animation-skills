import numpy as np, soundfile as sf
from scipy import signal
SR=44100; vo,sr=sf.read('audio/vo.wav'); vo=signal.resample_poly(vo,SR,sr) if sr!=SR else vo
N=int(38.0*SR); out=np.zeros(N); out[:len(vo)]+=vo; r=np.random.default_rng(1)
T=lambda n:np.arange(n)/SR
def place(x,at,g): i=int(at*SR); j=min(N,i+len(x)); out[i:j]+=x[:j-i]*g
def thud(f=60,d=.5): n=int(d*SR);t=T(n);return np.sin(2*np.pi*np.cumsum(f*(1+2*np.exp(-t*30)))/SR)*np.exp(-t*9)
def whoosh(d=.35): n=int(d*SR);x=r.standard_normal(n);b,a=signal.butter(2,[400/22050,4000/22050],'band');return signal.lfilter(b,a,x)*np.sin(np.pi*T(n)/d)**1.5
def tick(): n=int(.05*SR);t=T(n);return np.sin(2*np.pi*2400*t)*np.exp(-t*120)
def hit(): n=int(1.2*SR);t=T(n);return (np.sin(2*np.pi*55*t)+.5*r.standard_normal(n)*np.exp(-t*20))*np.exp(-t*3)
def drone(d): n=int(d*SR);t=T(n);return (np.sin(2*np.pi*55*t)+.6*np.sin(2*np.pi*82.4*t+np.sin(t*.7)))*np.minimum(1,t/1.5)*np.minimum(1,(d-t)/.5)
rain=signal.lfilter(*signal.butter(2,3000/22050,'low'),r.standard_normal(int(7.2*SR)))*.15
place(rain,0,.6); place(thud(),1.35,.9)
for at in [4.4,6.95,16.0,18.15,26.6,30.15]: place(whoosh(),at,.35)
for k in range(12): place(tick(),14.0+k*.146,.5)
place(hit(),15.8,.7); place(hit(),33.8,.6)
place(drone(37.2),0.2,.08)
place(np.sin(2*np.pi*3*T(int(.8*SR)))*0,0,0)
out[int(37.25*SR):]=0  # hard cut
out/=max(1,np.abs(out).max()/0.95); sf.write('audio/mix.wav',out,SR)
