# Duck BGM under the voice track: -26 dB-ish under speech, rises in pauses / title cards.
import numpy as np, wave
from scipy.ndimage import maximum_filter1d, uniform_filter1d
def rd(p):
    w=wave.open(p); x=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(np.float32)/32768
    return x.reshape(-1,w.getnchannels()), w.getframerate()
v,sr=rd("public/voice.wav"); b,_=rd("tools/out/bgm_raw.wav")
hop=480; n=len(v)//hop
env=np.sqrt((v[:n*hop,0].reshape(n,hop)**2).mean(1))
speech=(env>0.01).astype(float)
speech=maximum_filter1d(speech,size=40)          # hold 0.4s
g_db=np.where(speech>0,-15.0,-7.0)
g_db=uniform_filter1d(g_db,size=50)              # 0.5s smoothing
g=10**(g_db/20); g=np.repeat(g,hop)
L=min(len(g),len(b)); out=b[:L]*g[:L,None]*0.85
w=wave.open("public/bgm.wav","wb"); w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr)
w.writeframes((np.clip(out,-1,1)*32767).astype(np.int16).tobytes()); w.close()
