# 分析与剪辑中间文件

- `transcript_raw.json`：Whisper large-v3 原始识别结果（分 9 段识别，`fix/` 里是两处段落交界的重新识别）
- `words_clean.json`、`phrases.json`：清洗后的词级时间戳和字幕短句（`build_phrases.py` 生成）
- `timeline.json`、`select_n.txt`：剪辑表（`cut.py` 生成）
- `voice_clean_full.wav`：整段降噪后的人声

重新剪人像（在 01_analysis 目录下执行）：

    ffmpeg -i ../16218162e19a8cdbad455d9f5eae7a6d.mp4 -filter_complex "[0:v]fps=30,crop=100:75:834:229,select='$(cat select_n.txt)',setpts=N/30/TB,scale=640:480:flags=lanczos,unsharp=5:5:0.6[v]" -map "[v]" -an -c:v libx264 -crf 16 -pix_fmt yuv420p -r 30 ../02_project/public/cam.mp4


## 仓库里没有上传的中间文件（都可以重新生成）

在 01_analysis 目录下执行：

    # 16kHz 识别用音频
    ffmpeg -i ../16218162e19a8cdbad455d9f5eae7a6d.mp4 -ac 1 -ar 16000 audio16k.wav
    # 降噪、响度标准化后的人声（cut.py 会用到）
    ffmpeg -i ../16218162e19a8cdbad455d9f5eae7a6d.mp4 -af "highpass=f=75,lowpass=f=15000,afftdn=nr=14:nf=-42:tn=1,deesser=i=0.3,acompressor=threshold=-22dB:ratio=2.5:attack=8:release=120:makeup=2,loudnorm=I=-16:TP=-1.5:LRA=9,aresample=48000" -ac 1 voice_clean_full.wav
