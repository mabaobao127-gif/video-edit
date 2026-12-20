# 从心 · 重新认识自己：Remotion 工程

## 环境

Node 18+，Python 3.10+（只有重新生成音频或字体时需要，依赖 numpy、scipy、fonttools、brotli）。

```bash
npm install
npm run studio          # 打开 Remotion Studio，在浏览器里预览和改动
```

## 渲染

```bash
npx remotion render src/index.ts Main out/final.mp4 --crf=17
npx remotion still src/index.ts Cover out/cover.png          # 16:9 封面
npx remotion still src/index.ts CoverVertical out/cover_v.png # 3:4 封面
```

## 目录

| 路径 | 内容 |
|---|---|
| `src/Main.tsx` | 总时间轴：场景列表（按原片秒数起始）、音效列表、人声和 BGM |
| `src/scenes/Part1~4.tsx` | 22 个场景的画面 |
| `src/components/` | 动画工具（显现、马克笔高亮、路径描画、框选、计数器）、背景、字幕、画中画 |
| `src/theme.ts` | 配色、字体、安全区 |
| `src/timeline.ts` | 原片时间 → 成片帧号的映射，`kw('雅思', 120)` 可以查到某个词在原片里说出的时间 |
| `src/data/timeline.json` | 剪辑表（79 段）、字幕、逐字时间戳 |
| `public/voice.wav` | 已剪辑、降噪的人声 |
| `public/cam.mp4` | 已按同一剪辑表剪好的人像 |
| `public/bgm.wav` | 原创 BGM（已闪避）。`tools/make_audio.py` 生成原始音乐，`tools/duck_bgm.py` 负责闪避 |
| `public/sfx/` | 原创音效 |
| `tools/subset_fonts.sh` | 改了文字之后，**必须重新跑一次**，否则新加的字会显示成默认字体 |
| `tools/stills.mjs` | 批量导出静帧，用来检查画面 |
| `.agents/skills/` | Remotion 官方 Agent Skills |

## 重新剪辑

剪辑表由 `../01_analysis/build_phrases.py` 和 `../01_analysis/cut.py` 根据 Whisper 的词级时间戳生成。修改 `cut.py` 里的停顿参数后，先运行它，再执行 `python tools/sync_timeline.py` 把结果同步到 `src/data/timeline.json`，最后用 `../01_analysis/select_n.txt` 里的帧范围重新剪 `cam.mp4`（命令写在 `../01_analysis/README.md`）。场景的时间都按原片秒数写，会自动跟着新的剪辑走。

## 字体原文件

`tools/fonts_full/` 没有上传（约 43MB）。如果要改文字并重新裁剪字体，先下载这两个文件放进去，再运行 `tools/subset_fonts.sh`：

- https://github.com/google/fonts/raw/main/ofl/notosanssc/NotoSansSC%5Bwght%5D.ttf → 存为 `NotoSansSC.ttf`
- https://github.com/google/fonts/raw/main/ofl/notoserifsc/NotoSerifSC%5Bwght%5D.ttf → 存为 `NotoSerifSC.ttf`
