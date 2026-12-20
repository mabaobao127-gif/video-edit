# Original BGM + SFX synthesized from scratch (no third-party samples). Run from 02_project/.
import numpy as np, wave, json, sys
from numpy.fft import rfft, irfft
SR=48000; rng=np.random.default_rng(7)
def save(path,x,ch=1):
    x=np.clip(x,-1,1); w=wave.open(path,"wb"); w.setnchannels(ch); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((x*32767).astype(np.int16).tobytes()); w.close()
def conv(x,h):
    n=len(x)+len(h); N=1<<(n-1).bit_length()
    return irfft(rfft(x,N)*rfft(h,N),N)[:len(x)]
def reverb(x,sec=2.8,mix=0.35,seed=1):
    r=np.random.default_rng(seed); t=np.arange(int(sec*SR))/SR
    h=r.standard_normal(len(t))*np.exp(-t*3.2/sec*2.2); h[:int(.012*SR)]=0
    # soften IR
    k=np.ones(24)/24; h=np.convolve(h,k,"same"); h/=np.sqrt((h**2).sum())
    return x*(1-mix)+conv(x,h)*mix*1.4
def lp(x,a):  # one-pole lowpass
    from scipy.signal import lfilter
    return lfilter([1-a],[1,-a],x)
note=lambda m:440*2**((m-69)/12)
def ep(f,dur,vel=0.5):
    t=np.arange(int(dur*SR))/SR
    env=np.exp(-t*2.2)*(1-np.exp(-t*400))
    x=np.sin(2*np.pi*f*t+0.8*np.exp(-t*6)*np.sin(2*np.pi*f*2*t))+0.18*np.sin(2*np.pi*f*3.0*t)*np.exp(-t*5)
    return x*env*vel
def pad(freqs,dur):
    t=np.arange(int(dur*SR))/SR; x=np.zeros_like(t)
    for f in freqs:
        for d in (-0.15,0.15):
            x+=np.sin(2*np.pi*(f+d)*t+rng.uniform(0,6))+0.25*np.sin(2*np.pi*2*(f+d)*t)
    a=np.minimum(1,t/1.6)*np.minimum(1,(dur-t)/1.6)
    return x*a/len(freqs)/2.5
BPM=68; beat=60/BPM; bar=4*beat
# chords (midi): Dmaj9, Bm9, Gmaj7#11-ish, A6sus
prog=[[50,57,61,64,66],[47,54,57,62,64],[43,50,54,59,62],[45,52,57,59,64]]
total=float(sys.argv[1]) if len(sys.argv)>1 else 470
N=int((total+4)*SR); L=np.zeros(N); R=np.zeros(N)
def add(buf,x,t0,g=1.0):
    i=int(t0*SR); j=min(N,i+len(x));
    if i<N: buf[i:j]+=x[:j-i]*g
nb=int(total/bar)+2
arp_pat=[0,2,3,4,3,2,1,3]
for b in range(nb):
    ch=prog[(b//2)%4]; t0=b*bar
    sec=b//16  # 16-bar sections, vary density
    if b%2==0:
        p=pad([note(m+12) for m in ch[1:4]],2*bar+1.5); add(L,p,t0,0.16); add(R,p,t0,0.16)
        bass=ep(note(ch[0]-12),2*bar,0.55); bass=lp(bass,0.97); add(L,bass,t0,0.5); add(R,bass,t0,0.5)
    dens = 0 if b<2 else (1 if sec%3==0 else 2 if sec%3==1 else 1)
    for k in range(8):
        if dens==1 and k%2==1: continue
        m=ch[arp_pat[k]]+12+(12 if k==4 and b%4==3 else 0)
        v=0.20+0.05*rng.random()
        x=ep(note(m),2.2,v); pan=0.5+0.35*np.sin(k*0.9+b)
        add(L,x,t0+k*beat/2+rng.uniform(0,0.012),1-pan*0.6); add(R,x,t0+k*beat/2+rng.uniform(0,0.012),0.4+pan*0.6)
    if b%4==0 and b>3:  # sparse high bell
        x=ep(note(ch[4]+24),3,0.10); add(L,x,t0+beat*2.5,0.8); add(R,x,t0+beat*2.5,1.0)
L=reverb(lp(L,0.55),3.2,0.42,1); R=reverb(lp(R,0.55),3.2,0.42,2)
st=np.stack([L,R],1)[:int(total*SR)]
fade=int(3*SR); st[:fade]*=np.linspace(0,1,fade)[:,None]; st[-int(5*SR):]*=np.linspace(1,0,int(5*SR))[:,None]
st/=np.abs(st).max()/0.7
save("tools/out/bgm_raw.wav",st.reshape(-1),2)
# ---------- SFX
t=lambda d:np.arange(int(d*SR))/SR
def norm(x,p=0.8): return x/np.abs(x).max()*p
def bp_noise(d,f0,f1,q=6):
    n=rng.standard_normal(int(d*SR)); X=rfft(n); fr=np.fft.rfftfreq(len(n),1/SR)
    out=np.zeros(len(n)); seg=int(0.02*SR)
    for i in range(0,len(n),seg):
        tt=i/len(n); fc=f0*(f1/f0)**tt
        m=np.exp(-((np.log(fr+1)-np.log(fc))**2)*q)
        out[i:i+seg]=irfft(X*m,len(n))[i:i+seg]
    return out
tw=t(0.7); wh=bp_noise(0.7,300,3500,4)*np.sin(np.pi*tw/0.7)**2; save("public/sfx/whoosh.wav",reverb(norm(wh,0.6),1.0,0.25))
tw=t(0.5); wh2=bp_noise(0.5,2500,400,4)*np.sin(np.pi*tw/0.5)**3; save("public/sfx/swoosh_soft.wav",reverb(norm(wh2,0.5),0.8,0.2))
tp=t(0.25); f=np.linspace(900,620,len(tp)); pop=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-tp*28)*(1-np.exp(-tp*900)); save("public/sfx/pop.wav",reverb(norm(pop,0.6),0.6,0.2))
tk=t(0.08); tick=np.sin(2*np.pi*2400*tk)*np.exp(-tk*90)+0.3*rng.standard_normal(len(tk))*np.exp(-tk*300); save("public/sfx/tick.wav",norm(tick,0.45))
tb=t(2.5); bell=sum(a*np.sin(2*np.pi*f*tb)*np.exp(-tb*d) for f,a,d in [(1318.5,1,2.2),(1976,0.5,3),(2637,0.3,4),(3951,0.12,6)])*(1-np.exp(-tb*600)); save("public/sfx/ding.wav",reverb(norm(bell,0.45),2,0.3))
tr=t(2.2); riser=bp_noise(2.2,200,6000,3)*(tr/2.2)**2.2; riser+= 0.3*np.sin(2*np.pi*np.cumsum(np.linspace(220,880,len(tr)))/SR)*(tr/2.2)**2
save("public/sfx/riser.wav",reverb(norm(riser,0.5),1.5,0.3))
tf=t(0.35); flip=np.zeros(len(tf)); 
for o in (0,0.07): i=int(o*SR); m=int(0.05*SR); flip[i:i+m]+=bp_noise(0.05,1800,900,3)*np.exp(-t(0.05)*60)
save("public/sfx/card.wav",reverb(norm(flip,0.55),0.5,0.15))
ti=t(1.6); imp=np.sin(2*np.pi*55*ti)*np.exp(-ti*3)+0.4*bp_noise(1.6,800,120,2)*np.exp(-ti*4); save("public/sfx/impact_soft.wav",reverb(norm(imp,0.6),2.5,0.35))
tt2=t(0.12); typ=rng.standard_normal(len(tt2))*np.exp(-tt2*120); save("public/sfx/key.wav",norm(np.convolve(typ,np.ones(6)/6,"same"),0.35))
print("ok")
