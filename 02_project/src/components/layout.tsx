import React from 'react';
import {AbsoluteFill, Easing, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Video} from '@remotion/media';
import {C, PIP, SANS, SERIF, shadow} from '../theme';
import {FPS, SUBS} from '../timeline';
import {EASE, EASE_IO, prog} from './anim';

/** Concentric arcs motif (from the original "从心" title slide) */
export const Arcs: React.FC<{size: number; color?: string; opacity?: number; rings?: number; rotate?: number; draw?: number}> = ({
  size,
  color = C.rose,
  opacity = 1,
  rings = 6,
  rotate = 0,
  draw = 1,
}) => {
  const r0 = size / 2;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{opacity, rotate: `${rotate}deg`}}>
      {new Array(rings).fill(0).map((_, i) => {
        const r = r0 - i * (size / (rings * 2.3)) - 6;
        const len = Math.PI * r * 1.5;
        const local = Math.min(1, Math.max(0, draw * rings - i * 0.6));
        return (
          <circle
            key={i}
            cx={r0}
            cy={r0}
            r={r}
            fill="none"
            stroke={color}
            strokeWidth={size / (rings * 7)}
            strokeLinecap="round"
            strokeDasharray={`${len * local} ${Math.PI * 2 * r}`}
            transform={`rotate(${90 + i * 8} ${r0} ${r0})`}
            opacity={1 - i * 0.11}
          />
        );
      })}
    </svg>
  );
};

/** Persistent paper background with very slow ambient motion */
export const Background: React.FC<{dark?: number}> = ({dark = 0}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  return (
    <AbsoluteFill style={{background: C.paper}}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(1200px 800px at ${20 + Math.sin(t / 14) * 6}% ${18 + Math.cos(t / 17) * 5}%, #FFF9F5 0%, rgba(255,249,245,0) 70%),
          radial-gradient(900px 700px at 92% 96%, rgba(242,220,226,0.75) 0%, rgba(242,220,226,0) 70%)`,
        }}
      />
      <div style={{position: 'absolute', right: -380, top: -360, opacity: 0.09}}>
        <Arcs size={1100} rotate={t * 1.2} />
      </div>
      {/* subtle paper grain */}
      <svg width="1920" height="1080" style={{position: 'absolute', inset: 0, opacity: 0.05, mixBlendMode: 'multiply'}}>
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={3} stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="1920" height="1080" filter="url(#grain)" />
      </svg>
      {dark > 0 ? <AbsoluteFill style={{background: C.night, opacity: dark}} /> : null}
    </AbsoluteFill>
  );
};

/** Chapter tag at top-left */
export const ChapterTag: React.FC<{no: string; name: string}> = ({no, name}) => {
  const f = useCurrentFrame();
  const p = prog(f, 4, 22);
  return (
    <div style={{position: 'absolute', left: 96, top: 74, display: 'flex', alignItems: 'center', gap: 18, opacity: p}}>
      <div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 30, color: C.wine}}>{no}</div>
      <div style={{width: 60 * p, height: 2, background: C.wine, opacity: 0.6}} />
      <div style={{fontFamily: SANS, fontWeight: 500, fontSize: 24, color: C.sub, letterSpacing: '0.24em'}}>{name}</div>
    </div>
  );
};

/** Wraps a scene: soft cross-fade in/out so cuts between visuals feel continuous */
export const SceneFade: React.FC<{dur: number; children: React.ReactNode; fadeIn?: number; fadeOut?: number}> = ({
  dur,
  children,
  fadeIn = 12,
  fadeOut = 10,
}) => {
  const f = useCurrentFrame();
  const o = Math.min(
    interpolate(f, [0, fadeIn], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE}),
    interpolate(f, [dur - fadeOut, dur], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE_IO}),
  );
  const y = interpolate(f, [0, fadeIn + 6], [14, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE});
  return <AbsoluteFill style={{opacity: o, translate: `0 ${y}px`}}>{children}</AbsoluteFill>;
};

// ---------------------------------------------------------------- subtitles
const KEYWORDS = [
  '普通的人', '快乐', '迷茫内耗期', '探索期', '热爱', '迷茫', '内耗', '实践经验', '拥有什么',
  '爆火', '付费', '创造价值', '反馈', '不再迷茫', '所有的牌', '怎么打', '筛选', '擅长', '市场',
  '信息差', '放弃了这张牌', '学渣逆袭', '6.5', '从0到1', '6.5分不够', '商业闭环', '正反馈',
  '痛苦', '另外一张牌', '想象力', '叙事能力', '货币', '线粒体', '银行', '社会', '稳态',
  '葡萄糖', '胰岛素', '自己的思想', '渴望', '享受创造', '向下探索', '两张牌', '主动投入',
  '长久之计', '游戏', '真的有帮助', '真的记住了', '成就感', '决心', '向内', '发自内心',
  '寻找自己', '有限的生命', '各自生长', '一路同行', '3.5万粉',
];

const renderSub = (raw: string) => {
  const text = raw.replace(/[，。、；：]+$/u, '');
  const marks = new Array(text.length).fill(false);
  for (const k of KEYWORDS) {
    let i = text.indexOf(k);
    while (i >= 0) {
      for (let j = i; j < i + k.length; j++) marks[j] = true;
      i = text.indexOf(k, i + k.length);
    }
  }
  const out: React.ReactNode[] = [];
  let buf = '';
  let cur = marks[0];
  const flush = (hi: boolean, key: number) => {
    if (!buf) return;
    out.push(
      <span key={key} style={hi ? {color: C.wine, fontWeight: 800} : undefined}>
        {buf}
      </span>,
    );
    buf = '';
  };
  for (let i = 0; i < text.length; i++) {
    if (marks[i] !== cur) {
      flush(cur, i);
      cur = marks[i];
    }
    buf += text[i];
  }
  flush(cur, text.length);
  return out;
};

export const Subtitles: React.FC<{hidden?: (frame: number) => boolean}> = ({hidden}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  if (hidden && hidden(f)) return null;
  const s = SUBS.find((x) => t >= x.s && t < x.e && !x.cold);
  if (!s) return null;
  const local = (t - s.s) * fps;
  const p = interpolate(local, [0, 6], [0, 1], {extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const endFade = interpolate((s.e - t) * fps, [0, 4], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        top: 930,
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          maxWidth: 1300,
          fontFamily: SANS,
          fontWeight: 600,
          fontSize: 50,
          lineHeight: 1.25,
          color: C.ink,
          letterSpacing: '0.03em',
          textAlign: 'center',
          opacity: p * endFade,
          translate: `0 ${(1 - p) * 8}px`,
          textShadow: '0 0 18px rgba(246,240,234,0.95), 0 0 6px rgba(246,240,234,0.95), 0 1px 0 rgba(255,255,255,0.8)',
        }}
      >
        {renderSub(s.text)}
      </div>
    </div>
  );
};

// ---------------------------------------------------------------- webcam picture-in-picture
export const PiP: React.FC<{startFrame: number; visible: (f: number) => number}> = ({startFrame, visible}) => {
  const f = useCurrentFrame();
  const v = visible(f);
  if (v <= 0.001) return null;
  return (
    <div
      style={{
        position: 'absolute',
        left: PIP.x,
        top: PIP.y,
        width: PIP.w,
        height: PIP.h,
        borderRadius: 24,
        overflow: 'hidden',
        boxShadow: shadow,
        border: '5px solid #fff',
        opacity: v,
        scale: String(0.92 + 0.08 * v),
        transformOrigin: '100% 100%',
        background: C.paper2,
      }}
    >
      <Video
        src={staticFile('cam.mp4')}
        muted
        trimBefore={0}
        objectFit="cover"
        style={{width: '100%', height: '100%'}}
        // the clip is pre-cut to the same edit as the voice track and starts at MAIN_START
      />
      <div style={{position: 'absolute', inset: 0, boxShadow: 'inset 0 0 40px rgba(42,31,36,0.18)'}} />
    </div>
  );
};

export const Dots: React.FC<{n: number; active: number}> = ({n, active}) => (
  <div style={{display: 'flex', gap: 10}}>
    {new Array(n).fill(0).map((_, i) => (
      <div key={i} style={{width: i === active ? 34 : 10, height: 10, borderRadius: 10, background: i <= active ? C.wine : C.line}} />
    ))}
  </div>
);
