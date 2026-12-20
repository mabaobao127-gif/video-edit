import React from 'react';
import {Easing, interpolate, useCurrentFrame} from 'remotion';
import {evolvePath} from '@remotion/paths';
import {C, SANS, SERIF, shadow} from '../theme';

export const EASE = Easing.bezier(0.16, 1, 0.3, 1);
export const EASE_IO = Easing.bezier(0.65, 0, 0.35, 1);
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

/** 0→1 progress starting at frame `at` lasting `dur` frames */
export const prog = (frame: number, at: number, dur = 18, easing = EASE) =>
  interpolate(frame, [at, at + dur], [0, 1], {...cl, easing});

export const lerp = (p: number, a: number, b: number) => a + (b - a) * p;

/** Fade/slide/blur-in wrapper. `at` is a local frame. */
export const Reveal: React.FC<{
  at: number;
  dur?: number;
  y?: number;
  x?: number;
  scale?: number;
  blur?: number;
  out?: number; // local frame to start fading out
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({at, dur = 20, y = 28, x = 0, scale = 1, blur = 8, out, style, children}) => {
  const f = useCurrentFrame();
  const p = prog(f, at, dur);
  const o = out !== undefined ? 1 - prog(f, out, 12, EASE_IO) : 1;
  return (
    <div
      style={{
        opacity: p * o,
        translate: `${(1 - p) * x}px ${(1 - p) * y}px`,
        scale: String(lerp(p, scale, 1)),
        filter: blur ? `blur(${(1 - p) * blur}px)` : undefined,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/** Text revealed character by character (for titles / quotes) */
export const TypeLine: React.FC<{
  text: string;
  at: number;
  perChar?: number;
  style?: React.CSSProperties;
  highlight?: string[];
  hiColor?: string;
}> = ({text, at, perChar = 1.6, style, highlight = [], hiColor = C.wine}) => {
  const f = useCurrentFrame();
  const marks = new Array(text.length).fill(false);
  for (const h of highlight) {
    let i = text.indexOf(h);
    while (i >= 0) {
      for (let k = i; k < i + h.length; k++) marks[k] = true;
      i = text.indexOf(h, i + h.length);
    }
  }
  return (
    <div style={{whiteSpace: 'pre', ...style}}>
      {text.split('').map((ch, i) => {
        const p = prog(f, at + i * perChar, 14);
        return (
          <span
            key={i}
            style={{
              display: 'inline-block',
              opacity: p,
              translate: `0px ${(1 - p) * 18}px`,
              filter: `blur(${(1 - p) * 6}px)`,
              color: marks[i] ? hiColor : undefined,
            }}
          >
            {ch === ' ' ? '\u00a0' : ch}
          </span>
        );
      })}
    </div>
  );
};

/** Marker-pen highlight behind text, sweeping left→right */
export const Marker: React.FC<{at: number; color?: string; children: React.ReactNode; height?: string}> = ({
  at,
  color = 'rgba(198,125,147,0.28)',
  children,
  height = '38%',
}) => {
  const f = useCurrentFrame();
  const p = prog(f, at, 16, EASE_IO);
  return (
    <span style={{position: 'relative', display: 'inline-block'}}>
      <span
        style={{
          position: 'absolute',
          left: '-4%',
          bottom: '6%',
          height,
          width: `${p * 108}%`,
          background: color,
          borderRadius: 6,
          zIndex: 0,
        }}
      />
      <span style={{position: 'relative'}}>{children}</span>
    </span>
  );
};

/** SVG path that draws itself */
export const DrawPath: React.FC<{
  d: string;
  at: number;
  dur?: number;
  stroke?: string;
  width?: number;
  dash?: boolean;
  arrow?: boolean;
}> = ({d, at, dur = 24, stroke = C.wine, width = 3, arrow}) => {
  const f = useCurrentFrame();
  const p = prog(f, at, dur, EASE_IO);
  const {strokeDasharray, strokeDashoffset} = evolvePath(Math.max(0.0001, p), d);
  const id = React.useMemo(() => 'ah' + Math.random().toString(36).slice(2, 8), []);
  return (
    <>
      {arrow ? (
        <defs>
          <marker id={id} markerWidth="10" markerHeight="10" refX="6" refY="5" orient="auto">
            <path d="M0,0 L8,5 L0,10" fill="none" stroke={stroke} strokeWidth={1.6} opacity={p > 0.95 ? 1 : 0} />
          </marker>
        </defs>
      ) : null}
      <path
        d={d}
        fill="none"
        stroke={stroke}
        strokeWidth={width}
        strokeLinecap="round"
        strokeDasharray={strokeDasharray}
        strokeDashoffset={strokeDashoffset}
        markerEnd={arrow ? `url(#${id})` : undefined}
      />
    </>
  );
};

/** Animated rectangle outline (框选) */
export const FocusBox: React.FC<{
  at: number;
  x: number;
  y: number;
  w: number;
  h: number;
  color?: string;
  label?: string;
  labelSide?: 'top' | 'bottom' | 'right';
  r?: number;
}> = ({at, x, y, w, h, color = C.wine, label, labelSide = 'top', r = 14}) => {
  const f = useCurrentFrame();
  const d = `M ${x + r} ${y} H ${x + w - r} Q ${x + w} ${y} ${x + w} ${y + r} V ${y + h - r} Q ${x + w} ${y + h} ${x + w - r} ${y + h} H ${x + r} Q ${x} ${y + h} ${x} ${y + h - r} V ${y + r} Q ${x} ${y} ${x + r} ${y} Z`;
  const p = prog(f, at + 14, 14);
  const pos: React.CSSProperties =
    labelSide === 'top'
      ? {left: x, top: y - 58}
      : labelSide === 'bottom'
      ? {left: x, top: y + h + 14}
      : {left: x + w + 20, top: y + h / 2 - 22};
  return (
    <>
      <svg style={{position: 'absolute', inset: 0, overflow: 'visible'}} width={1920} height={1080}>
        <DrawPath d={d} at={at} dur={22} stroke={color} width={4} />
      </svg>
      {label ? (
        <div
          style={{
            position: 'absolute',
            ...pos,
            opacity: p,
            translate: `0 ${(1 - p) * 10}px`,
            background: color,
            color: '#fff',
            fontFamily: SANS,
            fontWeight: 700,
            fontSize: 26,
            padding: '6px 16px',
            borderRadius: 10,
            whiteSpace: 'nowrap',
            boxShadow: shadow,
          }}
        >
          {label}
        </div>
      ) : null}
    </>
  );
};

/** Number counter */
export const Counter: React.FC<{at: number; to: number; dur?: number; decimals?: number; suffix?: string; style?: React.CSSProperties}> = ({
  at,
  to,
  dur = 36,
  decimals = 0,
  suffix = '',
  style,
}) => {
  const f = useCurrentFrame();
  const v = to * prog(f, at, dur, Easing.out(Easing.cubic));
  return <span style={{fontVariantNumeric: 'tabular-nums', ...style}}>{v.toFixed(decimals) + suffix}</span>;
};

export const Card: React.FC<{style?: React.CSSProperties; children?: React.ReactNode}> = ({style, children}) => (
  <div
    style={{
      background: C.surface,
      borderRadius: 26,
      boxShadow: shadow,
      border: `1px solid ${C.line}`,
      ...style,
    }}
  >
    {children}
  </div>
);

export const Chip: React.FC<{children: React.ReactNode; tone?: 'wine' | 'soft' | 'ghost' | 'dark'; size?: number; style?: React.CSSProperties}> = ({
  children,
  tone = 'soft',
  size = 30,
  style,
}) => {
  const tones = {
    wine: {background: C.wine, color: '#fff', border: `1px solid ${C.wine}`},
    soft: {background: C.blush2, color: C.wineDeep, border: `1px solid ${C.blush}`},
    ghost: {background: 'rgba(255,255,255,0.6)', color: C.sub, border: `1px solid ${C.line}`},
    dark: {background: C.ink, color: '#fff', border: `1px solid ${C.ink}`},
  }[tone];
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 10,
        fontFamily: SANS,
        fontWeight: 600,
        fontSize: size,
        padding: `${size * 0.34}px ${size * 0.8}px`,
        borderRadius: 999,
        whiteSpace: 'nowrap',
        ...tones,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export const Title: React.FC<{children: React.ReactNode; size?: number; style?: React.CSSProperties}> = ({children, size = 64, style}) => (
  <div style={{fontFamily: SERIF, fontWeight: 700, fontSize: size, color: C.ink, letterSpacing: '0.02em', lineHeight: 1.3, ...style}}>
    {children}
  </div>
);

export const Label: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <div style={{fontFamily: SANS, fontWeight: 500, fontSize: 24, color: C.sub, letterSpacing: '0.18em', ...style}}>{children}</div>
);

/** Absolute positioning helper */
export const At: React.FC<{x: number; y: number; w?: number; center?: boolean; style?: React.CSSProperties; children: React.ReactNode}> = ({
  x,
  y,
  w,
  center,
  style,
  children,
}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, translate: center ? '-50% -50%' : undefined, ...style}}>{children}</div>
);
