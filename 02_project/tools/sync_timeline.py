# Copy ../01_analysis/timeline.json (+ per-char timestamps) into src/data/timeline.json
import json
t=json.load(open("../01_analysis/timeline.json")); ws=json.load(open("../01_analysis/words_clean.json"))
chars=[]
for w in ws:
    s=w["w"]; d=(w["e"]-w["s"])/max(len(s),1)
    for i,c in enumerate(s): chars.append([c,round(w["s"]+i*d,3)])
t["chars"]=chars
for s in t["subs"]: s["s"]=round(s["s"],3); s["e"]=round(s["e"],3)
json.dump(t,open("src/data/timeline.json","w"),ensure_ascii=False)
print("synced", len(t["subs"]), "subs")
