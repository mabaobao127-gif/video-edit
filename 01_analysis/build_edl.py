import json, re
FPS=30
segs=json.load(open("transcript_raw.json"))
fixes=[json.load(open("fix/0347.json")), json.load(open("fix/0402.json"))]
win=[(347.5,360.5),(402.5,419)]
ws=[w for s in segs for w in s["words"] if not any(a<=w["s"]<b for a,b in win)]
for f in fixes: ws+=[w for s in f for w in s["words"]]
ws=[w for w in ws if w["e"]-w["s"]>0.001 or w["w"].strip(" ,。")=="" ]
ws.sort(key=lambda w:w["s"])
# drop mumble 355.4-356.0 (no transcript in fix)
for w in ws: w["w"]=w["w"].strip()
json.dump(ws,open("words_clean.json","w"),ensure_ascii=False)

# ---- phrases
PUNC="，,。？?！!；;："
phr=[];cur=[]
def flush():
    global cur
    if cur: phr.append(cur); cur=[]
for w in ws:
    if cur and w["s"]-cur[-1]["e"]>0.6: flush()
    cur.append(w)
    if w["w"] and w["w"][-1] in PUNC: flush()
flush()
FIX=[("三连五万粉","3.5万粉"),("时间经验","实践经验"),("媒的名字","酶的名字"),("课间上","课件上"),
     ("广告商物","广告商务"),("体会不到快。","体会不到快乐。"),("10月15号","10月15号"),("他用很生动","她用很生动")]
out=[]
for p in phr:
    t="".join(w["w"] for w in p)
    for a,b in FIX: t=t.replace(a,b)
    t=t.replace(",","，").replace("?","？").replace("!","！")
    out.append({"s":round(p[0]["s"],3),"e":round(p[-1]["e"],3),"text":t,"n":len(p)})
# split long phrases (>17 chars visible) at word boundary near middle
final=[]
for o,p in zip(out,phr):
    vis=re.sub("[，。？！、；：]","",o["text"])
    if len(vis)<=17: final.append(o); continue
    # recursive split by char count
    texts=[w["w"] for w in p]
    n=len(p); best=None
    total=sum(len(x) for x in texts); acc=0
    for i in range(1,n):
        acc+=len(texts[i-1])
        d=abs(acc-total/2) - (3 if texts[i-1][-1] in "、" else 0)
        if best is None or d<best[0]: best=(d,i)
    i=best[1]
    for part in (p[:i],p[i:]):
        t="".join(w["w"] for w in part)
        for a,b in FIX: t=t.replace(a,b)
        t=t.replace(",","，").replace("?","？")
        final.append({"s":round(part[0]["s"],3),"e":round(part[-1]["e"],3),"text":t})
json.dump(final,open("phrases.json","w"),ensure_ascii=False,indent=0)
print(len(final))
for f in final: print(f'{f["s"]:7.2f} {f["e"]:7.2f} {f["text"]}')
