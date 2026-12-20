import React from 'react';
import {AbsoluteFill, Sequence, staticFile, interpolate} from 'remotion';
import {Audio} from '@remotion/media';
import {F, FC, FPS, MAIN_START, TOTAL_FRAMES, kw} from './timeline';
import {Background, PiP, SceneFade, Subtitles} from './components/layout';
import {ColdOpen, Confusion, Intro, Loop, Roadmap, TitleCard, type Cue} from './scenes/Part1';
import {Action, CardIelts, CardStudyAbroad, Hand, HowToPlay, Venn} from './scenes/Part2';
import {CardBiochem, Characters, Combine, HiddenCard, Lecture, LoveQuestion} from './scenes/Part3';
import {Ads, Callback, Ending, Game, Inward, Outro} from './scenes/Part4';

const COLD_END = FC(491.05);
const MAIN = Math.round(MAIN_START * FPS);

// Scene list. `src` = where the scene starts in the ORIGINAL recording (seconds).
const SCENES: {name: string; src: number; C: React.FC<{cue: Cue; dur: number}>}[] = [
  {name: '开场自我介绍', src: 0.3, C: Intro},
  {name: '分享路线', src: 27.0, C: Roadmap},
  {name: '迷茫期', src: 40.9, C: Confusion},
  {name: '内耗循环', src: 61.8, C: Loop},
  {name: '行动与反馈', src: 87.9, C: Action},
  {name: '我手上的牌', src: 110.5, C: Hand},
  {name: '怎么打', src: 133.1, C: HowToPlay},
  {name: '三个维度', src: 157.6, C: Venn},
  {name: '第一张牌 留学保研', src: 166.5, C: CardStudyAbroad},
  {name: '第二张牌 雅思', src: 209.4, C: CardIelts},
  {name: '第三张牌 生物化学', src: 246.1, C: CardBiochem},
  {name: '热不热爱', src: 296.0, C: LoveQuestion},
  {name: '另一张牌', src: 315.2, C: HiddenCard},
  {name: '那节课', src: 329.1, C: Lecture},
  {name: '葡萄糖与胰岛素', src: 383.4, C: Characters},
  {name: '两张牌合一', src: 396.0, C: Combine},
  {name: '接广告', src: 426.1, C: Ads},
  {name: '做游戏', src: 444.6, C: Game},
  {name: '向内', src: 471.4, C: Inward},
  {name: '回扣：寻找自己', src: 484.5, C: Callback},
  {name: '有限的生命', src: 491.6, C: Ending},
  {name: '结尾', src: 500.9, C: Outro},
];
const starts = SCENES.map((s) => F(s.src));
const CALLBACK_START = starts[19];

// Sound design (frames on the output timeline)
type Sfx = {at: number; s: string; v: number};
const SFX: Sfx[] = [
  {at: 0, s: 'impact_soft', v: 0.5},
  {at: COLD_END - 6, s: 'whoosh', v: 0.55},
  {at: COLD_END + 6, s: 'impact_soft', v: 0.45},
  ...starts.slice(1).map((at) => ({at: at - 4, s: 'swoosh_soft', v: 0.28})),
  {at: F(59.91), s: 'impact_soft', v: 0.4},
  {at: F(91.85), s: 'tick', v: 0.5},
  ...['食品营养', '生物化学', '留学', '保研', '雅思', '叙事'].map((k, i) => ({at: F(kw(k, [116, 117, 118, 119.5, 120.5, 121][i])), s: 'card', v: 0.5})),
  ...[140.32, 142.18, 143.82, 145.38].map((x) => ({at: F(x) + 4, s: 'tick', v: 0.35})),
  ...[0, 1, 2].map((i) => ({at: F(161.52) + i * 22, s: 'pop', v: 0.35})),
  {at: F(206.65), s: 'impact_soft', v: 0.45},
  {at: F(233.29), s: 'pop', v: 0.45},
  ...[249.17, 253.39, 257.03].map((x) => ({at: F(x) + 6, s: 'tick', v: 0.45})),
  {at: F(325.68) - 6, s: 'card', v: 0.6},
  {at: F(325.68) + 4, s: 'ding', v: 0.35},
  {at: F(409.98) + 40 - 66, s: 'riser', v: 0.4},
  {at: F(409.98) + 38, s: 'ding', v: 0.45},
  ...[457, 460.63, 461.59].map((x) => ({at: F(x), s: 'pop', v: 0.35})),
  {at: F(463.11), s: 'ding', v: 0.25},
];

export const Main: React.FC = () => {
  const pipVisible = (f: number) =>
    interpolate(f, [MAIN + 4, MAIN + 20, CALLBACK_START - 16, CALLBACK_START], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill>
      <Background />

      <Sequence name="冷开场" durationInFrames={COLD_END}>
        <ColdOpen cue={(x) => FC(x)} dur={COLD_END} />
      </Sequence>
      <Sequence name="片头标题" from={COLD_END} durationInFrames={MAIN - COLD_END}>
        <TitleCard dur={MAIN - COLD_END} />
      </Sequence>

      {SCENES.map((s, i) => {
        const from = starts[i];
        const to = i + 1 < SCENES.length ? starts[i + 1] : TOTAL_FRAMES;
        const dur = to - from + 8; // small overlap for cross-fade
        return (
          <Sequence key={s.name} name={s.name} from={from} durationInFrames={dur}>
            <SceneFade dur={dur}>
              <s.C cue={(x) => F(x) - from} dur={dur} />
            </SceneFade>
          </Sequence>
        );
      })}

      <Sequence name="人像画中画" from={MAIN} durationInFrames={CALLBACK_START - MAIN}>
        <PiP startFrame={MAIN} visible={(f) => pipVisible(f + MAIN)} />
      </Sequence>

      <Subtitles hidden={(f) => f < MAIN || f >= CALLBACK_START} />

      {/* audio */}
      <Audio name="人声（已降噪、响度标准化）" src={staticFile('voice.wav')} />
      <Audio name="背景音乐（原创合成，已自动闪避）" src={staticFile('bgm.wav')} />
      {SFX.map((x, i) => (
        <Sequence key={i} name={`音效 ${x.s}`} from={Math.max(0, x.at)} durationInFrames={90}>
          <Audio src={staticFile(`sfx/${x.s}.wav`)} volume={x.v} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
