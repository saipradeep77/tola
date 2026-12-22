"""Builds audio.wav: Patrick's narration (narration.mp3) placed to picture, over synthesised music and effects."""
import numpy as np, wave, os, subprocess
R=48000; D=50; N=R*D; HERE=os.path.dirname(os.path.abspath(__file__)); rng=np.random.default_rng(3)
music=np.zeros((N,2)); fx=np.zeros((N,2)); vo=np.zeros(N)
def add(bus,s,t,g=1,pan=0):
    i=int(t*R); s=s[:max(0,N-i)]; bus[i:i+len(s),0]+=s*g*(1-max(0,pan)); bus[i:i+len(s),1]+=s*g*(1+min(0,pan))
T=lambda d:np.arange(int(d*R))/R
hz=lambda m:440*2**((m-69)/12)
def env(t,a,d): return np.minimum(1,t/a)*np.exp(-t/d)
def pluck(m,d=.5): t=T(d*2.2); f=hz(m); return (np.sin(2*np.pi*f*t)+.35*np.sin(4*np.pi*f*t)*np.exp(-t*9)+.14*np.sin(8*np.pi*f*t)*np.exp(-t*20))*env(t,.004,d*.38)
def pad(ms,d):
    t=T(d); s=sum(np.sin(2*np.pi*hz(m)*k*t+p)/(1 if k<1.5 else 3.5) for m in ms for k,p in((.997,0),(1.003,1),(2,2)))
    return s/len(ms)*np.clip(t/.5,0,1)*np.clip((d-t)/.5,0,1)
def kick(): t=T(.3); return np.sin(2*np.pi*(48*t+5*(1-np.exp(-t*28))))*env(t,.002,.09)
def hat(): t=T(.06); return np.diff(rng.standard_normal(len(t)+1))*np.exp(-t*85)
def whoosh(): t=T(.7); return np.convolve(rng.standard_normal(len(t)),np.ones(16)/16,'same')*np.sin(np.pi*t/.7)**2
def pop(f=620): t=T(.12); return np.sin(2*np.pi*(f*t+f*1.5*t*t))*env(t,.003,.035)
def chime(ms,t0,g=.2):
    for i,m in enumerate(ms): add(fx,pluck(m,1.1),t0+i*.09,g,(-.3,.3)[i%2])
# --- narration: (source start, source end, time in the video), cut in the pauses
raw=subprocess.run(['ffmpeg','-v','error','-i',os.path.join(HERE,'narration.mp3'),'-af','highpass=f=70,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120','-ac','1','-ar',str(R),'-f','f32le','-'],capture_output=True,check=True).stdout
v=np.frombuffer(raw,dtype=np.float32)
for a,b,at in ((0,5.3,.82),(5.35,11.0,6.79),(11.1,21.3,13.1),(21.4,24.15,23.8),(24.2,25.95,27.14),(25.9,29.15,30.08),(29.15,31.42,34.5),(31.42,36.8,37.42),(36.82,41.09,43.49)):
    s=v[int(a*R):int(b*R)].copy(); k=int(.02*R); s[:k]*=np.linspace(0,1,k); s[-k:]*=np.linspace(1,0,k); i=int(at*R); vo[i:i+len(s)]+=s
# --- effects
for b in (0,.6,2,2.6,4,4.6): # Irish ringtone: double burst, 400+450 Hz
    t=T(.4); add(fx,(np.sin(2*np.pi*400*t)+np.sin(2*np.pi*450*t)+.3*np.sin(2*np.pi*850*t))*np.clip(t/.01,0,1)*np.clip((.4-t)/.02,0,1),b,.13 if b<.9 else .055)
t=T(1.6); add(fx,np.diff(rng.standard_normal(len(t)+1))*np.sin(np.pi*t/1.6)**2,3,.045,.3) # water spray
for i,m in enumerate((64,60,55)): add(fx,pluck(m,.7),5.5+i*.13,.24)
for t0 in (6.6,13,23.8,27,37.2,43.2): add(fx,whoosh(),t0-.1,.32)
for t0,f in ((11.9,520),(14.4,420),(16,480),(17.6,540),(19.2,300),(28.9,620),(30.6,480),(32,620),(33.4,480),(38.5,880),(39.2,560),(39.9,620),(40.6,680)): add(fx,pop(f),t0,.24)
for k in range(24): add(fx,pop(700+k*22),19.5+1.2*(1-(1-k/24)**(1/3)),.05)
t=T(1.4); add(fx,np.sin(2*np.pi*(44*t+6*(1-np.exp(-t*12))))*env(t,.003,.45),20.7,.5)
chime((64,68,71,76),25.8,.15); chime((72,76,79,84),34.3,.17); chime((76,81),38.3,.13); chime((67,72,76,79,84),45.4,.15)
# --- music: uneasy first half, bright second half
for k,ch in enumerate([(45,52,57,60),(41,48,57,60),(43,50,55,59),(45,52,57,60),(41,48,57,60),(40,52,56,59)]): add(music,pad(ch,3.4),6.6+k*2.87,.14)
for k in range(30): add(music,pluck([57,60,64,60][k%4]-12,.4),6.6+k*.575,.12,(-.3,.3)[k%2]); add(music,kick(),6.6+k*.575,.16)
add(music,pad((52,56,59,64),3.3),23.9,.13)
prog=[(48,55,60,64),(43,50,59,62),(45,52,60,64),(41,48,57,60)]; bt=.5; k=0
while 27+k*bt<47.8:
    ch=prog[(k//4)%4]; t0=27+k*bt
    if k%4==0: add(music,pad(ch,2.4),t0,.12)
    if k%2==0: add(music,pluck(ch[0]-12,.7),t0,.24)
    add(music,kick(),t0,.24); add(music,hat(),t0+bt/2,.03)
    for j in(0,1): add(music,pluck(ch[1+(k*2+j)%3]+12,.35),t0+j*bt/2,.08,(-.45,.45)[j])
    k+=1
chime((60,64,67,72,76),48,.12); add(music,pad((48,55,60,64),2.2),47.8,.14)
def verb(x,wet): # small synthetic room
    t=T(1.3); n=1<<int(np.ceil(np.log2(N+len(t)))); o=np.empty_like(x)
    for c in(0,1):
        ir=np.convolve(rng.standard_normal(len(t)),np.ones(6)/6,'same')*np.exp(-t*5); ir/=np.sqrt((ir**2).sum())
        o[:,c]=x[:,c]+wet*np.fft.irfft(np.fft.rfft(x[:,c],n)*np.fft.rfft(ir,n),n)[:N]
    return o
music=verb(music,.3); fx=verb(fx,.14)
# duck everything else under the voice
w=int(.12*R); e=np.sqrt(np.convolve(vo**2,np.ones(w)/w,'same')); act=np.clip(e/.03,0,1); act=np.convolve(act,np.hanning(int(.3*R))/np.hanning(int(.3*R)).sum(),'same')
voice=vo*(.17/np.sqrt((vo[e>.02]**2).mean()))
bed=music*(1-.62*act)[:,None]*.75+fx*(1-.45*act)[:,None]*.85
sp=e>.02; print('voice over bed while speaking: %.1f dB'%(20*np.log10(np.sqrt((voice[sp]**2).mean())/np.sqrt((bed[sp]**2).mean()))))
mix=bed+voice[:,None]; f=np.ones(N); k=int(.8*R); f[-k:]=np.linspace(1,0,k); mix=np.tanh(mix*f[:,None]*1.3); mix*=.74/np.abs(mix).max()
o=wave.open(os.path.join(HERE,'audio.wav'),'wb'); o.setnchannels(2); o.setsampwidth(2); o.setframerate(R); o.writeframes((mix*32767).astype('<i2').tobytes()); o.close()
