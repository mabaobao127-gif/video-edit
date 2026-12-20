import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, SANS, SERIF} from './theme';
import {Arcs} from './components/layout';
import {PlayCard} from './scenes/Part2';
import {Hexa} from './scenes/Part1';

const Bg: React.FC = () => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(1100px 800px at 15% 10%, #FFF9F5 0%, ${C.paper} 60%), ${C.paper}`,
    }}
  >
    <div style={{position: 'absolute', right: -300, bottom: -380, opacity: 0.3}}>
      <Arcs size={1200} rotate={-30} />
    </div>
  </AbsoluteFill>
);

const Fan: React.FC<{scale?: number}> = ({scale = 1}) => (
  <div style={{position: 'relative', width: 760 * scale, height: 620 * scale}}>
    <div style={{position: 'absolute', left: 40 * scale, top: 120 * scale, rotate: '-16deg'}}>
      <PlayCard title="留学与保研" idx={1} w={250 * scale} tone="gray" />
    </div>
    <div style={{position: 'absolute', left: 220 * scale, top: 70 * scale, rotate: '-5deg'}}>
      <PlayCard title="雅思" idx={2} w={250 * scale} tone="gray" />
    </div>
    <div style={{position: 'absolute', left: 420 * scale, top: 20 * scale, rotate: '8deg'}}>
      <PlayCard title={"生物化学\n× 叙事"} sub="我的热爱" idx={3} w={290 * scale} tone="wine" />
    </div>
    <div style={{position: 'absolute', left: 590 * scale, top: 430 * scale, rotate: '10deg'}}>
      <Hexa size={150 * scale} face fill="rgba(194,155,95,0.18)" />
    </div>
  </div>
);

export const Cover: React.FC = () => (
  <AbsoluteFill>
    <Bg />
    <div style={{position: 'absolute', left: 130, top: 150}}>
      <div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 34, color: C.wine, letterSpacing: '0.4em'}}>从心 · 重新认识自己</div>
      <div style={{marginTop: 40, fontFamily: SERIF, fontWeight: 900, fontSize: 130, color: C.ink, lineHeight: 1.18}}>
        迷茫的时候，
        <br />
        先看看手里
        <br />
        有哪些<span style={{color: C.wine}}>牌</span>
      </div>
      <div style={{marginTop: 46, height: 4, width: 140, background: C.wine}} />
      <div style={{marginTop: 34, fontFamily: SANS, fontWeight: 500, fontSize: 36, color: C.sub}}>一个普通人，从内耗到找到热爱</div>
    </div>
    <div style={{position: 'absolute', right: 90, top: 230}}>
      <Fan />
    </div>
  </AbsoluteFill>
);

export const CoverVertical: React.FC = () => (
  <AbsoluteFill>
    <Bg />
    <div style={{position: 'absolute', left: 90, top: 120}}>
      <div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 32, color: C.wine, letterSpacing: '0.4em'}}>从心 · 重新认识自己</div>
      <div style={{marginTop: 34, fontFamily: SERIF, fontWeight: 900, fontSize: 112, color: C.ink, lineHeight: 1.2}}>
        迷茫的时候，
        <br />
        先看看手里
        <br />
        有哪些<span style={{color: C.wine}}>牌</span>
      </div>
      <div style={{marginTop: 30, fontFamily: SANS, fontWeight: 500, fontSize: 34, color: C.sub}}>一个普通人，从内耗到找到热爱</div>
    </div>
    <div style={{position: 'absolute', left: 130, top: 780}}>
      <Fan scale={1.05} />
    </div>
  </AbsoluteFill>
);
