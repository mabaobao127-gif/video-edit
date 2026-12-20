import json
from faster_whisper import WhisperModel
m = WhisperModel("large-v3", device="cpu", compute_type="int8", cpu_threads=8)
segs, info = m.transcribe("audio16k.wav", language="zh", word_timestamps=True, vad_filter=False,
    initial_prompt="以下是普通话的句子，使用简体中文和标点符号。雅思、留学、保研、生物化学、叙事与想象、抖音、人体代谢。")
out=[]
for s in segs:
    out.append({"start":s.start,"end":s.end,"text":s.text,"words":[{"s":w.start,"e":w.end,"w":w.word} for w in s.words]})
    print(f"[{s.start:7.2f}-{s.end:7.2f}] {s.text}", flush=True)
json.dump(out, open("transcript.json","w"), ensure_ascii=False, indent=1)
print("DONE")
