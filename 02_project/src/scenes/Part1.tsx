// Cold open, title, intro, roadmap, 迷茫期
import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {Briefcase, Languages, MapPin, GraduationCap, Sparkles} from 'lucide-react';
import {C, SANS, SERIF} from '../theme';
import {FPS, kw} from '../timeline';
import {At, Card, Chip, Counter, DrawPath, EASE, EASE_IO, Label, Marker, Reveal, Title, TypeLine, lerp, prog} from '../components/anim';
import {Arcs, ChapterTag} from '../components/layout';

export type Cue = (src: number) => number; // src seconds -> local frame

// ------------------------------------------------------------ glucose glyph (hexagon ring)
export const Hexa: React.FC<{size: number; color?: string; face?: boolean; blink?: number; fill?: string}> = ({
  size,
  color = C.gold,
  face,
  blink = 1,
  fill = 'none',
}) => {
  const pts = new Array(6)
    .fill(0)
    .map((_, i) => {
      const a = (Math.PI / 3) * i - Math.PI / 2;
      return `${50 + 40 * Math.cos(a)},${50 + 40 * Math.sin(a)}`;
    })
    .join(' ');
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{overflow: 'visible'}}>
      <polygon points={pts} fill={fill} stroke={color} strokeWidth={5} strokeLinejoin="round" />
      <circle cx={50} cy={10} r={5} fill={color} />
      {face ? (
        <>
          <ellipse cx={38} cy={50} rx={4} ry={5 * blink} fill={C.ink} />
          <ellipse cx={62} cy={50} rx={4} ry={5 * blink} fill={C.ink} />
          <path d="M40 64 Q50 72 60 64" stroke={C.ink} strokeWidth={4} fill="none" strokeLinecap="round" />
          <circle cx={30} cy={62} r={5} fill={C.rose} opacity={0.45} />
          <circle cx={70} cy={62} r={5} fill={C.rose} opacity={0.45} />
        </>
      ) : null}
    </svg>
  );
};

// ------------------------------------------------------------ Cold open (hook)
export const ColdOpen: React.FC<{cue: Cue; dur: number}> = ({cue, dur}) => {
  const f = useCurrentFrame();
  const lines = [
    {t: '在生物化学的世界里，', at: cue(484.62)},
    {t: '葡萄糖在寻找自己', at: cue(486.24), hi: ['葡萄糖']},
    {t: '而故事之外的我，', at: cue(487.82)},
    {t: '也在寻找自己。', at: cue(489.34), hi: ['寻找自己']},
  ];
  const light = interpolate(f, [dur - 16, dur], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const particles = new Array(26).fill(0).map((_, i) => {
    const seed = Math.sin(i * 91.7) * 10000;
    const r = seed - Math.floor(seed);
    const x = (i * 197) % 1920;
    const y = 1080 - ((f * (0.6 + r) + i * 83) % 1250);
    return {x, y, s: 22 + r * 56, o: 0.12 + r * 0.25, rot: f * (r - 0.5) * 0.8 + i * 20};
  });
  return (
    <AbsoluteFill style={{background: `radial-gradient(1200px 800px at 50% 45%, #3A1E2A 0%, ${C.night} 70%)`}}>
      {particles.map((p, i) => (
        <div key={i} style={{position: 'absolute', left: p.x, top: p.y, opacity: p.o, rotate: `${p.rot}deg`, filter: 'blur(0.5px)'}}>
          <Hexa size={p.s} color={i % 3 === 0 ? C.rose : C.gold} />
        </div>
      ))}
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 26}}>
        {lines.map((l, i) => (
          <TypeLine
            key={i}
            text={l.t}
            at={l.at}
            perChar={1.4}
            highlight={l.hi}
            hiColor="#E7B7C5"
            style={{fontFamily: SERIF, fontWeight: i % 2 ? 700 : 400, fontSize: i % 2 ? 84 : 52, color: i % 2 ? '#FFF6F2' : '#CDB9C0', letterSpacing: '0.06em'}}
          />
        ))}
      </AbsoluteFill>
      <AbsoluteFill style={{background: C.paper, opacity: light}} />
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ Title card
export const TitleCard: React.FC<{dur: number}> = ({dur}) => {
  const f = useCurrentFrame();
  const draw = prog(f, 0, 40, EASE_IO);
  const out = interpolate(f, [dur - 10, dur], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{background: C.paper, opacity: out}}>
      <div style={{position: 'absolute', right: -160, top: 40, scale: String(lerp(prog(f, 0, 60), 0.94, 1))}}>
        <Arcs size={1000} draw={draw} color={C.rose} opacity={0.55} rotate={-20 + f * 0.15} />
      </div>
      <At x={210} y={300}>
        <div style={{display: 'flex', alignItems: 'flex-start', gap: 50}}>
          <Reveal at={6} y={40} blur={12}>
            <div style={{fontFamily: SERIF, fontWeight: 900, fontSize: 230, color: C.wine, lineHeight: 1}}>从心</div>
          </Reveal>
          <div style={{paddingTop: 20}}>
            <Reveal at={16} x={-30} y={0}>
              <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: 76, color: C.ink, letterSpacing: '0.2em'}}>重新认识自己</div>
            </Reveal>
            <Reveal at={26} y={14}>
              <div style={{marginTop: 26, height: 3, width: 120, background: C.wine}} />
              <div style={{marginTop: 26, fontFamily: SANS, fontSize: 34, color: C.sub, letterSpacing: '0.12em'}}>
                一个普通人，从迷茫到找到热爱
              </div>
            </Reveal>
          </div>
        </div>
      </At>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ Intro
export const Intro: React.FC<{cue: Cue}> = ({cue}) => {
  const f = useCurrentFrame();
  const dim = prog(f, cue(11.2), 20);
  const ordinary = cue(15.84);
  const joy = cue(18.92);
  const toJoy = prog(f, joy, 24);
  return (
    <AbsoluteFill>
      {/* identity block */}
      <div style={{position: 'absolute', left: 150, top: 210, opacity: 1 - prog(f, ordinary - 6, 16) * 0.85, filter: `blur(${prog(f, ordinary - 6, 16) * 4}px)`}}>
        <Reveal at={cue(0.5)}>
          <Label>HELLO · 大家好</Label>
          <Title size={120} style={{marginTop: 10}}>
            我是<span style={{color: C.wine}}>树懒</span>
          </Title>
        </Reveal>
        <div style={{display: 'flex', flexDirection: 'column', gap: 22, marginTop: 50, opacity: 1 - dim * 0.45}}>
          <Reveal at={cue(2.52)} x={-30} y={0}>
            <Chip size={34}>
              <GraduationCap size={34} color={C.wine} />
              香港中文大学 · 食品营养硕士
            </Chip>
          </Reveal>
          <Reveal at={cue(5.96)} x={-30} y={0}>
            <Chip size={34}>
              <Sparkles size={34} color={C.wine} />
              生物化学账号 ·{' '}
              <b style={{color: C.wine}}>
                <Counter at={cue(5.96)} to={3.5} decimals={1} suffix="万" />
              </b>{' '}
              粉丝
            </Chip>
          </Reveal>
        </div>
        <Reveal at={cue(11.2)} y={10}>
          <div style={{marginTop: 34, fontFamily: SANS, fontSize: 30, color: C.sub}}>
            在这个社群里，<Marker at={cue(13.3)}>其实都不算什么</Marker>
          </div>
        </Reveal>
      </div>
      {/* ordinary person */}
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', paddingBottom: 140}}>
        <div style={{opacity: prog(f, ordinary, 18) * (1 - toJoy), position: 'absolute'}}>
          <Title size={100}>
            一个<Marker at={ordinary + 12}>很普通</Marker>的人
          </Title>
        </div>
        <div style={{position: 'absolute', opacity: toJoy, textAlign: 'center'}}>
          <Reveal at={joy}>
            <Label>找到自己喜欢的、一直想做的事</Label>
          </Reveal>
          <Reveal at={cue(21.47)} style={{marginTop: 26}}>
            <Title size={96}>
              那种<span style={{color: C.wine}}>快乐</span>
            </Title>
          </Reveal>
          <Reveal at={cue(24.61)}>
            <div style={{fontFamily: SERIF, fontSize: 46, color: C.sub, marginTop: 16}}>让我很难忘</div>
          </Reveal>
          {/* warm glow */}
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              width: 700,
              height: 700,
              translate: '-50% -50%',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(242,220,226,0.9) 0%, rgba(242,220,226,0) 65%)',
              zIndex: -1,
              scale: String(0.8 + 0.2 * Math.sin(f / 20)),
            }}
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ Roadmap of the talk
export const Roadmap: React.FC<{cue: Cue}> = ({cue}) => {
  const f = useCurrentFrame();
  const nodes = [
    {t: '迷茫内耗期', at: cue(kw('迷茫', 30)), x: 330},
    {t: '探索期', at: cue(kw('探索期', 33)), x: 760},
    {t: '寻找热爱', at: cue(35.88), x: 1170},
    {t: '走出探索期', at: cue(kw('走出', 37)), x: 1590},
  ];
  const y = 520;
  return (
    <AbsoluteFill>
      <At x={150} y={170}>
        <Reveal at={cue(27.16)}>
          <Label>今天想分享</Label>
          <Title size={70} style={{marginTop: 12}}>
            一个普通人，如何走出<span style={{color: C.wine}}>迷茫</span>
          </Title>
        </Reveal>
      </At>
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        <line x1={330} y1={y} x2={1590} y2={y} stroke={C.line} strokeWidth={4} strokeDasharray="2 12" strokeLinecap="round" />
        {nodes.slice(1).map((n, i) => (
          <DrawPath key={i} d={`M ${nodes[i].x} ${y} L ${n.x} ${y}`} at={n.at - 14} dur={16} width={4} />
        ))}
      </svg>
      {nodes.map((n, i) => {
        const p = prog(f, n.at, 16);
        const active = i === nodes.length - 1 ? p : 1 - prog(f, (nodes[i + 1]?.at ?? 0) + 6, 16) * 0.5;
        return (
          <div key={i} style={{position: 'absolute', left: n.x, top: y, translate: '-50% -50%', opacity: p, scale: String(lerp(p, 0.6, 1))}}>
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: 34,
                background: i === 0 ? C.faint : C.wine,
                border: '6px solid #fff',
                boxShadow: '0 0 0 2px ' + (i === 0 ? C.faint : C.wine),
                margin: '0 auto',
              }}
            />
            <div style={{position: 'absolute', top: 60, left: '50%', translate: '-50% 0', whiteSpace: 'nowrap', textAlign: 'center', opacity: active}}>
              <div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 46, color: i === 0 ? C.sub : C.ink}}>{n.t}</div>
              <div style={{fontFamily: SANS, fontSize: 22, color: C.faint, letterSpacing: '0.3em', marginTop: 6}}>0{i + 1}</div>
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 迷茫期
export const Confusion: React.FC<{cue: Cue}> = ({cue}) => {
  const f = useCurrentFrame();
  const unknown = cue(59.91);
  const u = prog(f, unknown, 14);
  const items = [
    {t: '学粤语', icon: <Languages size={36} />, at: cue(49.48)},
    {t: '找实习', icon: <Briefcase size={36} />, at: cue(50.82)},
    {t: '找一份好工作', icon: <Briefcase size={36} />, at: cue(51.9)},
  ];
  const qs = [
    {t: '在哪个城市上班？', at: cue(kw('哪个城市', 55)), x: 1220, y: 250, icon: <MapPin size={34} />},
    {t: '找什么样的工作？', at: cue(57.44), x: 1260, y: 400, icon: <Briefcase size={34} />},
  ];
  return (
    <AbsoluteFill>
      <ChapterTag no="01" name="迷茫期" />
      <div style={{opacity: 1 - u * 0.85, filter: `blur(${u * 6}px)`}}>
        <At x={150} y={170}>
          <Reveal at={cue(41.02)}>
            <Label>两个月前</Label>
            <Title size={64} style={{marginTop: 10}}>
              我还处于非常<Marker at={cue(kw('迷茫', 42))}>迷茫</Marker>的状态
            </Title>
          </Reveal>
        </At>
        {/* graduation timeline */}
        <At x={150} y={370}>
          <div style={{display: 'flex', alignItems: 'center', gap: 0}}>
            <Reveal at={cue(44.5)} x={-20} y={0}>
              <Card style={{padding: '18px 28px'}}>
                <div style={{fontFamily: SANS, fontSize: 22, color: C.sub}}>今年 9 月</div>
                <div style={{fontFamily: SERIF, fontSize: 36, fontWeight: 700, color: C.ink}}>刚毕业</div>
              </Card>
            </Reveal>
            <div style={{width: 120 * prog(f, cue(46.2), 16), height: 3, background: C.rose, margin: '0 10px'}} />
            <Reveal at={cue(46.66)} x={-20} y={0}>
              <Card style={{padding: '18px 28px', border: `2px solid ${C.wine}`}}>
                <div style={{fontFamily: SANS, fontSize: 22, color: C.sub}}>明年 9 月</div>
                <div style={{fontFamily: SERIF, fontSize: 36, fontWeight: 700, color: C.wine}}>又要毕业了</div>
              </Card>
            </Reveal>
          </div>
        </At>
        <At x={150} y={560}>
          <div style={{display: 'flex', gap: 22}}>
            {items.map((it, i) => (
              <Reveal key={i} at={it.at} y={30}>
                <Chip size={32} tone={i === 2 ? 'wine' : 'soft'}>
                  {it.icon}
                  我要去{it.t}
                </Chip>
              </Reveal>
            ))}
          </div>
        </At>
        {qs.map((q, i) => {
          const p = prog(f, q.at, 20);
          return (
            <div key={i} style={{position: 'absolute', left: q.x, top: q.y, opacity: p, translate: `0 ${Math.sin((f + i * 30) / 18) * 6 + (1 - p) * 30}px`}}>
              <Card style={{padding: '26px 36px', display: 'flex', alignItems: 'center', gap: 16, borderRadius: '30px 30px 30px 6px'}}>
                <span style={{color: C.wine}}>{q.icon}</span>
                <span style={{fontFamily: SANS, fontWeight: 600, fontSize: 38, color: C.ink}}>{q.t}</span>
              </Card>
            </div>
          );
        })}
        {[0, 1, 2, 3, 4].map((i) => {
          const p = prog(f, cue(55.3) + i * 6, 20);
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: 1120 + (i % 3) * 170,
                top: 160 + i * 110,
                fontFamily: SERIF,
                fontSize: 60 + (i % 2) * 40,
                color: C.rose,
                opacity: p * 0.5,
                rotate: `${(i - 2) * 12 + Math.sin(f / 15 + i) * 6}deg`,
              }}
            >
              ?
            </div>
          );
        })}
      </div>
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', paddingBottom: 120, opacity: u}}>
        <div style={{scale: String(lerp(u, 1.15, 1)), letterSpacing: `${lerp(u, 0.5, 0.15)}em`}}>
          <Title size={150}>我不知道。</Title>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 内耗循环
export const Loop: React.FC<{cue: Cue}> = ({cue}) => {
  const f = useCurrentFrame();
  const cx = 700;
  const cy = 560;
  const R = 220;
  const nodes = [
    {t: '想象未来', at: cue(kw('想象', 64)), a: -90},
    {t: '反复权衡', at: cue(kw('反复权衡', 71)), a: 30},
    {t: '内耗', at: cue(kw('内耗', 72)), a: 150},
  ];
  const spin = prog(f, cue(71.63), 60) * 360 + Math.max(0, f - cue(73)) * 1.6;
  const q = cue(79.43);
  const qp = prog(f, q, 20);
  return (
    <AbsoluteFill>
      <ChapterTag no="01" name="迷茫期" />
      <At x={150} y={170}>
        <Reveal at={cue(61.93)} out={q}>
          <Title size={58}>
            试图靠<Marker at={cue(64.69)}>想象未来</Marker>，寻找方向
          </Title>
        </Reveal>
      </At>
      <div style={{opacity: 1 - qp * 0.9, filter: `blur(${qp * 5}px)`}}>
        <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
          <circle cx={cx} cy={cy} r={R} fill="none" stroke={C.line} strokeWidth={3} />
          <g style={{transformOrigin: `${cx}px ${cy}px`, rotate: `${spin}deg`}}>
            <DrawPath d={`M ${cx} ${cy - R} A ${R} ${R} 0 1 1 ${cx - 0.1} ${cy - R}`} at={cue(71.63)} dur={40} width={5} stroke={C.rose} />
            <circle cx={cx} cy={cy - R} r={10} fill={C.wine} opacity={prog(f, cue(71.63), 10)} />
          </g>
        </svg>
        {nodes.map((n, i) => {
          const x = cx + R * Math.cos((n.a * Math.PI) / 180);
          const y = cy + R * Math.sin((n.a * Math.PI) / 180);
          return (
            <div key={i} style={{position: 'absolute', left: x, top: y, translate: '-50% -50%'}}>
              <Reveal at={n.at} y={0} scale={0.7}>
                <Chip size={36} tone={i === 2 ? 'wine' : 'soft'} style={{boxShadow: '0 8px 20px rgba(94,31,54,0.12)'}}>
                  {n.t}
                </Chip>
              </Reveal>
            </div>
          );
        })}
        <At x={cx} y={cy} center>
          <Reveal at={cue(71.63) + 20}>
            <div style={{fontFamily: SERIF, fontSize: 40, color: C.sub, textAlign: 'center'}}>
              死循环
            </div>
          </Reveal>
        </At>
        <At x={1130} y={380} w={620}>
          <Reveal at={cue(75.13)} x={30} y={0}>
            <Card style={{padding: '34px 40px', borderLeft: `6px solid ${C.wine}`}}>
              <Label style={{letterSpacing: '0.1em'}}>根本原因</Label>
              <div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 50, color: C.ink, marginTop: 10}}>
                缺乏足够的<span style={{color: C.wine}}>实践经验</span>
              </div>
            </Card>
          </Reveal>
        </At>
      </div>
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', paddingBottom: 140, opacity: qp}}>
        <Label style={{textAlign: 'center'}}>所以我在想</Label>
        <Title size={110} style={{marginTop: 20}}>
          我<Marker at={q + 18}>当下</Marker>拥有什么？
        </Title>
        <Reveal at={cue(83.61)}>
          <div style={{fontFamily: SERIF, fontSize: 48, color: C.sub, marginTop: 24, textAlign: 'center'}}>自己有什么可以做的？</div>
        </Reveal>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const fps = FPS;
export {EASE};
