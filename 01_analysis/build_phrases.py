import json, re, jieba
segs=json.load(open("transcript_raw.json"))
fx=[w for f in ("fix/0347.json","fix/0402.json") for s in json.load(open(f)) for w in s["words"]]
win=[(347.58,360.5),(402.5,419)]
ws=[w for s in segs for w in s["words"] if not any(a<=w["s"]<b for a,b in win)]
ws+=[w for w in fx if w["s"]>=347.58]
ws=[w for w in ws if w["e"]-w["s"]>0.001]
ws.sort(key=lambda w:w["s"])
for w in ws: w["w"]=w["w"].strip()
json.dump(ws,open("words_clean.json","w"),ensure_ascii=False)
PUNC="，,。？?！!；;："
FIX=[("三连五万粉","3.5万粉"),("时间经验","实践经验"),("媒的名字","酶的名字"),("课间上","课件上"),
     ("广告商物","广告商务"),("体会不到快。","体会不到快乐。"),("他用很生动","她用很生动"),("树兰","树懒"),("苏灵哥","树林哥"),("银行。\u0001用很生动","银行。\u0001她用很生动")]
# char stream with times
chars=[]
for w in ws:
    t=w["w"].replace(",","，").replace("?","？").replace("!","！")
    n=len(t); d=(w["e"]-w["s"])/max(n,1)
    for i,c in enumerate(t): chars.append({"c":c,"s":w["s"]+i*d,"e":w["s"]+(i+1)*d,"we":w["e"]})
# raw phrases: break at punctuation or gap>0.6
phr=[];cur=[]
for i,c in enumerate(chars):
    if cur and c["s"]-cur[-1]["e"]>0.6 and cur[-1]["c"] in PUNC: phr.append(cur);cur=[]
    cur.append(c)
    if c["c"] in "，。？！；：": phr.append(cur);cur=[]
if cur: phr.append(cur)
def text(p): return "".join(c["c"] for c in p)
def vis(p): return len(re.sub("[，。？！、；：]","",text(p)))
# merge very short phrases into next
m=[]
i=0
while i<len(phr):
    p=phr[i]
    while i+1<len(phr) and (vis(p)<=3 or text(p)[-1] not in "，。？！；：") and vis(p)+vis(phr[i+1])<=17 and phr[i+1][0]["s"]-p[-1]["e"]<1.2:
        i+=1; p=p+phr[i]
    m.append(p); i+=1
MAX=17
def split(p):
    if vis(p)<=MAX: return [p]
    t=text(p); bounds=set(); pos=0
    for tok in jieba.cut(t): pos+=len(tok); bounds.add(pos)
    best=None
    for b in bounds:
        if b<=2 or b>=len(t)-2: continue
        score=abs(b-len(t)/2)
        if t[b-1] in "、，": score-=4
        if t[b-1]=="的" : score-=1
        if best is None or score<best[0]: best=(score,b)
    b=best[1]
    return split(p[:b])+split(p[b:])
final=[]
for p in m:
    for q in split(p):
        t=text(q)
        final.append({"s":round(q[0]["s"],3),"e":round(q[-1]["we"] if q[-1]["c"] in PUNC else q[-1]["e"],3),"text":t})
# apply text fixes on joined stream then re-split by mapping lengths
full="\u0001".join(f["text"] for f in final)
for a,b in FIX:
    full=full.replace(a,b)
    # fixes that span a boundary
    full=full.replace(a[:len(a)//2]+"\u0001"+a[len(a)//2:], b[:len(b)//2]+"\u0001"+b[len(b)//2:])
for f,t in zip(final, full.split("\u0001")): f["text"]=t
json.dump(final,open("phrases.json","w"),ensure_ascii=False,indent=0)
for f in final: print(f'{f["s"]:7.2f} {f["e"]:7.2f} {f["text"]}')
