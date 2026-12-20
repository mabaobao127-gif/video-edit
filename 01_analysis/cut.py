import json, wave, numpy as np, subprocess
FPS=30; q=lambda t: round(t*FPS)/FPS
ws=json.load(open("words_clean.json")); ph=json.load(open("phrases.json"))
BEATS=[41.02,88.05,110.65,166.64,209.57,246.23,296.16,329.3,426.29,471.52,484.62,501.06]
COLD=(484.45,491.05); TITLE_GAP=3.4
START,END=0.30,511.9
keep=[]; cs=START
for a,b in zip(ws,ws[1:]):
    g=b["s"]-a["e"]
    beat=any(abs(b["s"]-x)<0.05 for x in BEATS)
    K=0.95 if beat else (0.45 if a["w"][-1:] in "。？！?!" else 0.30)
    if g>K+0.05:
        ce=q(a["e"]+K*0.55); keep.append((q(cs),ce)); cs=b["s"]-K*0.45
keep.append((q(cs),q(END)))
keep=[(a,b) for a,b in keep if b-a>0.02]
# --- refine cut points with the real audio envelope: Whisper word times can end early
#     (e.g. "我不知道" ended at 61.0s, Whisper said 60.39s). Never cut while she is still speaking.
import numpy as _np, wave as _wave
_w=_wave.open("audio16k.wav"); _sr=_w.getframerate()
_x=_np.frombuffer(_w.readframes(_w.getnframes()),dtype=_np.int16).astype(_np.float32)/32768
_hop=int(0.01*_sr); _n=len(_x)//_hop
_env=20*_np.log10(_np.sqrt((_x[:_n*_hop].reshape(_n,_hop)**2).mean(1))+1e-9)
_env=_np.convolve(_env,_np.ones(3)/3,"same")
loud=lambda t: _env[min(_n-1,max(0,int(t*100)))]>-42
ref=[]
for i,(a,b) in enumerate(keep):
    nxt=keep[i+1][0] if i+1<len(keep) else END
    prv=ref[-1][1] if ref else START
    e=b; k=0
    while k<150 and e<nxt and (loud(e) or loud(e+0.03)): e+=0.01; k+=1
    if k: e=min(nxt, e+0.12)          # breathe out after the last syllable
    s=a; k=0
    while k<80 and s>prv and loud(s-0.01): s-=0.01; k+=1
    if k: s=max(prv, s-0.05)
    s,e=q(s),q(e)
    if ref and s<=ref[-1][1]+0.04: ref[-1]=(ref[-1][0],e)   # merge touching segments
    else: ref.append((s,e))
print("refined", len(keep), "->", len(ref), "segments")
keep=ref
# output timeline: cold open, title gap, main
segs=[]; t=0.0
segs.append({"src":[q(COLD[0]),q(COLD[1])],"out":0.0,"kind":"cold"}); t=q(COLD[1])-q(COLD[0])
t+=TITLE_GAP; main_start=t
for a,b in keep: segs.append({"src":[a,b],"out":round(t,4),"kind":"main"}); t+=b-a
total=t+2.5  # outro tail
def m(x, kind="main"):
    for s in segs:
        if s["kind"]==kind and s["src"][0]-1e-6<=x<=s["src"][1]+1e-6: return s["out"]+x-s["src"][0]
    # in a cut gap: snap to next segment start
    for s in segs:
        if s["kind"]==kind and s["src"][0]>x: return s["out"]
    return None
subs=[]
for p in ph:
    if COLD[0]<=p["s"]<=COLD[1]:
        subs.append({"s":m(p["s"],"cold"),"e":m(min(p["e"]+0.15,COLD[1]),"cold"),"text":p["text"],"src":p["s"],"cold":True})
    subs.append({"s":m(p["s"]),"e":m(p["e"]+0.35),"text":p["text"],"src":p["s"]})
subs.sort(key=lambda x:x["s"])
for a,b in zip(subs,subs[1:]):
    if b["s"]-a["e"]<0.8: a["e"]=b["s"]-0.02  # hold until the next line
json.dump({"fps":FPS,"segments":segs,"mainStart":main_start,"total":round(total,3),"subs":subs},open("timeline.json","w"),ensure_ascii=False,indent=0)
print("segments",len(keep),"main length",round(t-main_start,1),"total",round(total,1))
# --- audio cut with 10ms fades
w=wave.open("voice_clean_full.wav"); sr=w.getframerate(); x=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(np.float32)
out=np.zeros(int(total*sr)+sr,dtype=np.float32); f=int(0.012*sr)
for s in segs:
    a,b=s["src"]; seg=x[int(a*sr):int(b*sr)].copy()
    if len(seg)>2*f:
        seg[:f]*=np.linspace(0,1,f); seg[-f:]*=np.linspace(1,0,f)
    o=int(round(s["out"]*sr)); out[o:o+len(seg)]+=seg
wo=wave.open("../02_project/public/voice.wav","wb"); wo.setnchannels(1); wo.setsampwidth(2); wo.setframerate(sr)
wo.writeframes(np.clip(out[:int(total*sr)],-32768,32767).astype(np.int16).tobytes()); wo.close()
# --- webcam: main segments only
expr="+".join(f"between(t,{a:.4f},{b-0.0005:.4f})" for a,b in keep)
open("select.txt","w").write(expr)
