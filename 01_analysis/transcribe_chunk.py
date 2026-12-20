import json, sys, os
from faster_whisper import WhisperModel
start, end = float(sys.argv[1]), float(sys.argv[2])
out = f"chunks/{int(start):04d}.json"
if os.path.exists(out): print("skip", out); sys.exit()
import numpy as np, wave
w=wave.open("audio16k.wav"); sr=w.getframerate(); audio=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(np.float32)/32768
clip = audio[int(start*sr):int(end*sr)]
m = WhisperModel("large-v3", device="cpu", compute_type="int8", cpu_threads=int(os.environ.get("THREADS",8)))
segs, _ = m.transcribe(clip, language="zh", word_timestamps=True, beam_size=5,
    initial_prompt="以下是普通话的句子，使用简体中文和标点符号。雅思、留学、保研、生物化学、叙事与想象、抖音、人体代谢、食品营养。")
res=[]
for s in segs:
    res.append({"start":s.start+start,"end":s.end+start,"text":s.text,
      "words":[{"s":w.start+start,"e":w.end+start,"w":w.word} for w in s.words]})
    print(f"[{s.start+start:7.2f}-{s.end+start:7.2f}] {s.text}", flush=True)
json.dump(res, open(out,"w"), ensure_ascii=False, indent=1)
