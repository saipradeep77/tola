"""Synthesises the soundtrack (no samples, no licensing). Writes audio.wav."""
import numpy as np, wave, os
R=48000; D=39; N=R*D; mix=np.zeros((N,2)); rng=np.random.default_rng(3)
def add(s,t,g=1,pan=0):
    i=int(t*R); s=s[:max(0,N-i)]; mix[i:i+len(s),0]+=s*g*(1-max(0,pan)); mix[i:i+len(s),1]+=s*g*(1+min(0,pan))
T=lambda d:np.arange(int(d*R))/R
hz=lambda m:440*2**((m-69)/12)
def env(t,a,d): return np.minimum(1,t/a)*np.exp(-t/d)
def pluck(m,d=.5): t=T(d*2); f=hz(m); return (np.sin(2*np.pi*f*t)+.35*np.sin(4*np.pi*f*t)*np.exp(-t*9)+.12*np.sin(6*np.pi*f*t)*np.exp(-t*14))*env(t,.004,d*.35)
def pad(ms,d):
    t=T(d); s=sum(np.sin(2*np.pi*hz(m)*k*t+p)/ (1 if k<1.5 else 3) for m in ms for k,p in((1,0),(1.003,1),(2,2)))
    return s/len(ms)*np.clip(t/.3,0,1)*np.clip((d-t)/.3,0,1)
def kick(): t=T(.3); return np.sin(2*np.pi*(48*t+5*(1-np.exp(-t*28))))*env(t,.002,.09)
def hat(): t=T(.06); return np.diff(rng.standard_normal(len(t)+1))*np.exp(-t*85)
def whoosh(): t=T(.55); n=np.convolve(rng.standard_normal(len(t)),np.ones(14)/14,'same'); return n*np.sin(np.pi*t/.55)**2
def pop(f=620): t=T(.12); return np.sin(2*np.pi*(f*t+f*1.5*t*t))*env(t,.003,.035)
def chime(ms,t0,g=.2):
    for i,m in enumerate(ms): add(pluck(m,1.1),t0+i*.09,g,(-.3,.3)[i%2])
# ringtone: Irish double burst, 400+450 Hz
for b in (0,.6,2,2.6):
    t=T(.4); add((np.sin(2*np.pi*400*t)+np.sin(2*np.pi*450*t)+.3*np.sin(2*np.pi*850*t))*np.clip(t/.01,0,1)*np.clip((.4-t)/.02,0,1),b,.13)
for i,m in enumerate((64,60,55)): add(pluck(m,.7),3.2+i*.13,.3)
# tense half
for k,ch in enumerate([(45,52,57,60),(41,48,57,60),(43,50,55,59),(45,52,57,60)]):
    st=4.4+k*3.3; add(pad(ch,3.5),st,.1)
for k in range(24): add(pluck([57,60,64,60][k%4]-12,.35),4.4+k*.55,.13)
for k in range(24): add(kick(),4.4+k*.55,.22)
for t0 in (4.4,9.6,17.6,20.4,30,34.2): add(whoosh(),t0-.1,.35)
for t0,f in ((7.8,520),(10.5,420),(11.4,480),(12.3,540),(13.3,300)): add(pop(f),t0,.3)
for k in range(26): add(pop(700+k*22),13.6+1.6*(1-(1-k/26)**(1/3)),.07)
t=T(1.4); add(np.sin(2*np.pi*(44*t+6*(1-np.exp(-t*12))))*env(t,.003,.45),15.2,.5)
add(pad((52,56,59,64),2.7),17.7,.11); chime((64,68,71,76),18.5,.17)
# bright half, 120 bpm
prog=[(48,55,60,64),(43,50,59,62),(45,52,60,64),(41,48,57,60)]; s0=20.4; bt=.5; k=0
while s0+k*bt<37.2:
    ch=prog[(k//4)%4]; t0=s0+k*bt
    if k%4==0: add(pad(ch,2.15),t0,.085); 
    if k%2==0: add(pluck(ch[0]-12,.7),t0,.26)
    add(kick(),t0,.3); add(hat(),t0+bt/2,.035)
    for j in(0,1): add(pluck(ch[1+(k*2+j)%3]+12,.3),t0+j*bt/2,.075,(-.4,.4)[j])
    k+=1
for t0,f in ((21.7,620),(23.3,480),(24.9,620),(26.4,480),(31,880),(31.6,560),(32,620),(32.4,680)): add(pop(f),t0,.24)
chime((72,76,79,84),27.3,.17); chime((67,72,76,79,84),35.4,.17)
add(pad((48,55,60,64),2.6),37,.1); chime((60,64,67,72),37.2,.14)
f=np.ones(N); f[-int(.9*R):]=np.linspace(1,0,int(.9*R)); mix*=f[:,None]
mix=np.tanh(mix*1.25); mix*=.84/np.abs(mix).max()
w=wave.open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'audio.wav'),'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(R); w.writeframes((mix*32767).astype('<i2').tobytes())
