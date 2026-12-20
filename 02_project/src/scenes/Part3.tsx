// 第三张牌, 热不热爱, 另一张牌, 那节课, 葡萄糖与胰岛素, 两张牌合一
import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Activity, Coins, Landmark, Moon, TrendingUp, Utensils, Zap} from 'lucide-react';
import {C, SANS, SERIF, shadow} from '../theme';
import {kw} from '../timeline';
import {At, Card, Chip, DrawPath, EASE_IO, Label, Marker, Reveal, Title, TypeLine, lerp, prog} from '../components/anim';
import {ChapterTag} from '../components/layout';
import {Hexa, type Cue} from './Part1';
import {PlayCard} from './Part2';

const CheckRow: React.FC<{at: number; children: React.ReactNode}> = ({at, children}) => {
  const f = useCurrentFrame();
  const p = prog(f, at, 16);
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 20, opacity: p, translate: `${(1 - p) * -20}px 0`}}>
      <div style={{width: 44, height: 44, borderRadius: 12, background: C.wine, display: 'flex', alignItems: 'center', justifyContent: 'center', scale: String(lerp(prog(f, at + 4, 12), 0.3, 1))}}>
        <svg width={26} height={26} viewBox="0 0 24 24">
          <DrawPath d="M4 12.5 L10 18 L20 6" at={at + 6} dur={12} stroke="#fff" width={3.4} />
        </svg>
      </div>
      <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 36, color: C.ink}}>{children}</div>
    </div>
  );
};

// ------------------------------------------------------------ 第三张牌：食品营养与生物化学
export const CardBiochem: React.FC<{cue: Cue}> = ({cue}) => {
  const f = useCurrentFrame();
  const quote = cue(260.73);
  const loop = cue(267.59);
  const trend = cue(278.93);
  const table = cue(288.63);
  const vis = (a: number, b: number) => prog(f, a, 14) * (1 - prog(f, b - 8, 12));
  const loopItems = [
    {t: '广告佣金', at: cue(269.83)},
    {t: '粉丝基础', at: cue(271.45)},
    {t: '评论正反馈', at: cue(kw('评论', 274))},
  ];
  const cardOut = prog(f, table - 8, 14);
  return (
    <AbsoluteFill>
      <ChapterTag no="03" name="探索期 · 第三张牌" />
      <div style={{position: 'absolute', left: 260, top: 470, translate: '-50% -50%', rotate: '-4deg', opacity: 1 - cardOut}}>
        <Reveal at={cue(246.23)} scale={0.8} y={40}>
          <PlayCard title="食品营养与生物化学" idx={3} w={250} tone="wine" />
        </Reveal>
      </div>
      {/* checklist */}
      <div style={{opacity: 1 - prog(f, quote - 6, 12)}}>
        <At x={560} y={210}>
          <div style={{display: 'flex', flexDirection: 'column', gap: 34}}>
            <CheckRow at={cue(249.17)}>本科和研究生一直在学的专业</CheckRow>
            <CheckRow at={cue(253.39)}>未来会从事的领域</CheckRow>
            <CheckRow at={cue(kw('市场的需求', 257))}>
              看到了<span style={{color: C.wine}}>市场的需求</span>
            </CheckRow>
          </div>
        </At>
      </div>
      {/* quote */}
      <div style={{opacity: vis(quote, loop)}}>
        <At x={560} y={230} w={1000}>
          <div style={{fontFamily: SERIF, fontSize: 160, color: C.blush, lineHeight: 0.6, height: 70}}>“</div>
          <Title size={58}>热爱、擅长、市场，</Title>
          <Title size={58}>一定要选一个的话，</Title>
          <Reveal at={cue(265.69)}>
            <Title size={80} style={{color: C.wine, marginTop: 10}}>
              <Marker at={cue(265.69) + 10}>那就选择市场。</Marker>
            </Title>
          </Reveal>
        </At>
      </div>
      {/* business loop */}
      <div style={{opacity: vis(loop, trend)}}>
        <At x={560} y={180}>
          <Title size={52}>
            我已经走通了一个<span style={{color: C.wine}}>商业闭环</span>
          </Title>
        </At>
        <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
          <g style={{transformOrigin: '1000px 520px', rotate: `${f * 0.25}deg`}}>
            <DrawPath d="M 1000 330 A 190 190 0 1 1 999.9 330" at={loop + 10} dur={50} stroke={C.rose} width={4} />
          </g>
        </svg>
        {loopItems.map((it, i) => {
          const a = -90 + i * 120;
          const x = 1000 + 190 * Math.cos((a * Math.PI) / 180);
          const y = 520 + 190 * Math.sin((a * Math.PI) / 180);
          return (
            <div key={i} style={{position: 'absolute', left: x, top: y, translate: '-50% -50%'}}>
              <Reveal at={it.at} y={0} scale={0.6}>
                <Chip size={32} tone={i === 0 ? 'wine' : 'soft'} style={{boxShadow: shadow}}>{it.t}</Chip>
              </Reveal>
            </div>
          );
        })}
      </div>
      {/* trend */}
      <div style={{opacity: vis(trend, table)}}>
        <At x={560} y={180} w={1000}>
          <Title size={52}>
            看好<span style={{color: C.wine}}>营养健康</span>领域的发展
          </Title>
        </At>
        <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
          <line x1={580} y1={640} x2={1400} y2={640} stroke={C.line} strokeWidth={3} />
          <DrawPath d="M 580 620 C 760 610, 860 560, 980 520 S 1220 400, 1400 330" at={trend + 6} dur={40} width={6} />
        </svg>
        <div style={{position: 'absolute', left: 1400, top: 330, translate: '-50% -50%', opacity: prog(f, trend + 40, 10)}}>
          <div style={{width: 64, height: 64, borderRadius: 64, background: C.wine, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: shadow}}>
            <TrendingUp size={36} color="#fff" />
          </div>
        </div>
        <At x={580} y={680} w={900}>
          <Reveal at={cue(283.43)}>
            <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
              <Chip size={30} tone="wine">食物化学</Chip>
              <div style={{fontFamily: SANS, fontSize: 30, color: C.ink}}>
                理解人体<b style={{color: C.wine}}>营养与代谢</b>的重要基础
              </div>
            </div>
          </Reveal>
        </At>
      </div>
      {/* summary table */}
      <SummaryTable at={table} />
    </AbsoluteFill>
  );
};

export const SummaryTable: React.FC<{at: number; heart?: string; heartAt?: number}> = ({at, heart, heartAt = 0}) => {
  const f = useCurrentFrame();
  const head = ['方向', '热爱', '擅长', '市场需求'];
  const rows = [
    ['留学与保研', '不感兴趣', '有申请经验 · 信息渠道有限', '升学规划与申请指导'],
    ['雅思', '不感兴趣', '6.5 分 · 需重新投入提高', '雅思备考与提分'],
    ['食品营养与生物化学', heart ?? '？', '本硕专业积累', '专业学习 · 大众营养科普'],
  ];
  const cols = [330, 260, 430, 400];
  const p = prog(f, at, 18);
  return (
    <div style={{position: 'absolute', left: 150, top: 170, opacity: p, translate: `0 ${(1 - p) * 20}px`}}>
      <Title size={54} style={{marginBottom: 34}}>
        我愿意<Marker at={at + 14}>一直做</Marker>哪件事？
      </Title>
      <Card style={{padding: '20px 40px', width: 1500}}>
        <div style={{display: 'flex', borderBottom: `2px solid ${C.line}`, padding: '16px 0'}}>
          {head.map((h, i) => (
            <div key={h} style={{width: cols[i], fontFamily: SANS, fontWeight: 700, fontSize: 28, color: C.sub}}>{h}</div>
          ))}
        </div>
        {rows.map((r, ri) => {
          const rp = prog(f, at + 10 + ri * 8, 14);
          const hi = ri === 2;
          return (
            <div
              key={ri}
              style={{
                display: 'flex',
                padding: '26px 16px',
                margin: '0 -16px',
                borderBottom: ri < 2 ? `1px solid ${C.line}` : undefined,
                background: hi ? `rgba(242,220,226,${0.75 * prog(f, at + 40, 14)})` : undefined,
                borderRadius: hi ? 14 : 0,
                opacity: rp,
              }}
            >
              {r.map((c, ci) => (
                <div
                  key={ci}
                  style={{
                    width: cols[ci],
                    fontFamily: ci === 0 ? SERIF : SANS,
                    fontWeight: ci === 0 || hi ? 700 : 500,
                    fontSize: ci === 0 ? 32 : 28,
                    color: hi ? C.wine : ri < 2 && ci === 1 ? C.faint : C.ink,
                    paddingRight: 20,
                  }}
                >
                  {ci === 1 && hi && heart ? <span style={{opacity: prog(f, heartAt, 14)}}>{c}</span> : c}
                </div>
              ))}
            </div>
          );
        })}
      </Card>
    </div>
  );
};

// ------------------------------------------------------------ 热不热爱？
export const LoveQuestion: React.FC<{cue: Cue}> = ({cue}) => {
  const f = useCurrentFrame();
  const pain = cue(302.3);
  const why = cue(312.24);
  const terms = ['糖酵解', '三羧酸循环', '电子传递链', '氧化磷酸化', '己糖激酶', '丙酮酸脱氢酶', 'β-氧化', '尿素循环', '磷酸戊糖途径', '糖异生', '乙酰辅酶A', 'NADH', '柠檬酸合酶', 'ATP 合酶', '酮体生成'];
  const wp = prog(f, why, 18);
  return (
    <AbsoluteFill>
      <ChapterTag no="03" name="探索期" />
      <div style={{opacity: 1 - wp}}>
        {terms.map((t, i) => {
          const s = Math.sin(i * 77.7) * 1000;
          const r = s - Math.floor(s);
          const p = prog(f, pain + 8 + i * 4, 20);
          return (
            <div
              key={t}
              style={{
                position: 'absolute',
                left: 150 + ((i * 263) % 1500),
                top: 330 + ((i * 131) % 420) + Math.sin(f / 20 + i) * 8,
                fontFamily: i % 3 ? SANS : SERIF,
                fontSize: 30 + r * 34,
                fontWeight: 600,
                color: i % 4 === 0 ? C.wine : C.faint,
                opacity: p * (0.35 + r * 0.45),
                filter: `blur(${(1 - r) * 2.2}px)`,
                rotate: `${(r - 0.5) * 14}deg`,
                whiteSpace: 'nowrap',
              }}
            >
              {t}
            </div>
          );
        })}
        <At x={960} y={250} center>
          <Reveal at={cue(296.16)}>
            <div style={{textAlign: 'center'}}>
              <Label>讲到这里，我依然没有办法回答</Label>
              <Title size={80} style={{marginTop: 16, whiteSpace: 'nowrap'}}>
                我究竟<span style={{color: C.wine}}>热不热爱</span>生物化学？
              </Title>
            </div>
          </Reveal>
        </At>
        <At x={960} y={790} center>
          <Reveal at={cue(kw('痛苦', 309))}>
            <Chip tone="dark" size={30}>复习它们时，十分痛苦</Chip>
          </Reveal>
        </At>
      </div>
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', paddingBottom: 140, opacity: wp}}>
        <Title size={84}>
          那为什么最后选择了<span style={{color: C.wine}}>它</span>？
        </Title>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 另外一张牌（翻牌）
export const HiddenCard: React.FC<{cue: Cue}> = ({cue}) => {
  const f = useCurrentFrame();
  const flipAt = cue(325.68);
  const flip = prog(f, flipAt - 6, 18, EASE_IO);
  const rot = flip * 180;
  const front = rot > 90;
  return (
    <AbsoluteFill>
      <ChapterTag no="03" name="探索期 · 另一张牌" />
      <At x={150} y={170} w={700}>
        <Reveal at={cue(315.38)}>
          <Label>这就要提到</Label>
          <Title size={64} style={{marginTop: 10}}>我的另外一张牌</Title>
        </Reveal>
        <Reveal at={cue(318.66)} style={{marginTop: 50}}>
          <div style={{fontFamily: SERIF, fontSize: 38, color: C.sub, lineHeight: 1.6}}>
            过去很长时间里，
            <br />
            我甚至没有意识到
            <br />
            它能产生<Marker at={cue(322.74)}>价值</Marker>
          </div>
        </Reveal>
      </At>
      <div style={{position: 'absolute', left: 1180, top: 480, translate: '-50% -50%', perspective: 1400}}>
        <Reveal at={cue(315.38) + 8} y={60} scale={0.85}>
          <div style={{rotate: `y ${front ? rot - 180 : rot}deg`, scale: String(1 + Math.sin(flip * Math.PI) * 0.08)}}>
            {front ? (
              <PlayCard title="想象力" sub={f > cue(326.46) ? '+ 叙事能力' : undefined} idx={6} w={330} tone="wine" />
            ) : (
              <div
                style={{
                  width: 330,
                  height: 330 * 1.42,
                  borderRadius: 30,
                  background: `repeating-linear-gradient(45deg, ${C.wineDeep} 0 14px, ${C.wine} 14px 28px)`,
                  boxShadow: shadow,
                  border: '10px solid #fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <div style={{fontFamily: SERIF, fontSize: 120, color: 'rgba(255,255,255,0.85)'}}>?</div>
              </div>
            )}
          </div>
        </Reveal>
        {/* glow burst */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            width: 900,
            height: 900,
            translate: '-50% -50%',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(242,220,226,0.9) 0%, rgba(242,220,226,0) 60%)',
            zIndex: -1,
            opacity: prog(f, flipAt + 4, 20),
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 那节课：能量 = 货币，线粒体 = 银行，人体 = 社会，稳态
export const Lecture: React.FC<{cue: Cue}> = ({cue}) => {
  const f = useCurrentFrame();
  const money = cue(340.04);
  const bank = cue(kw('线粒体', 345));
  const society = cue(348.2);
  const body = cue(355.44);
  const home = cue(360.62);
  const busy = cue(372.62);
  const v = (a: number, b: number) => prog(f, a, 14) * (1 - prog(f, b - 6, 12));
  return (
    <AbsoluteFill>
      <ChapterTag no="04" name="那节课" />
      {/* intro */}
      <div style={{opacity: v(0, money)}}>
        <At x={960} y={400} center>
          <div style={{textAlign: 'center'}}>
            <Reveal at={cue(329.3)}>
              <Label>一切要从这里说起</Label>
              <Title size={88} style={{marginTop: 16, whiteSpace: 'nowrap'}}>
                <span style={{color: C.wine}}>9 月</span>的一节生物化学课
              </Title>
            </Reveal>
            <Reveal at={cue(336.66)}>
              <Chip size={32} style={{marginTop: 34}}>
                <Zap size={32} color={C.wine} />
                老师在讲解：能量代谢
              </Chip>
            </Reveal>
          </div>
        </At>
      </div>
      {/* money <-> energy, mitochondria = bank */}
      <div style={{opacity: v(money, society)}}>
        <At x={150} y={180}>
          <Title size={52}>用现实中流通的货币，解释能量的转移</Title>
        </At>
        <div style={{position: 'absolute', left: 150, top: 360, display: 'flex', alignItems: 'center', gap: 30}}>
          <Reveal at={money + 6} scale={0.7}>
            <Card style={{width: 300, height: 300, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20}}>
              <Coins size={80} color={C.gold} />
              <div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 40}}>货币</div>
            </Card>
          </Reveal>
          <svg width={160} height={60} style={{overflow: 'visible'}}>
            <DrawPath d="M 10 22 L 150 22" at={money + 16} dur={14} arrow />
            <DrawPath d="M 150 42 L 10 42" at={money + 24} dur={14} arrow stroke={C.rose} />
          </svg>
          <Reveal at={money + 20} scale={0.7}>
            <Card style={{width: 300, height: 300, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20}}>
              <Zap size={80} color={C.wine} />
              <div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 40}}>能量 ATP</div>
            </Card>
          </Reveal>
        </div>
        {/* mitochondrion */}
        <div style={{position: 'absolute', left: 1040, top: 300, opacity: prog(f, bank, 18), translate: `${(1 - prog(f, bank, 24)) * 60}px 0`}}>
          <div style={{width: 640, height: 440, borderRadius: 40, overflow: 'hidden', background: C.surface, boxShadow: shadow, border: `1px solid ${C.line}`, position: 'relative'}}>
            <Img
              src={staticFile('img/mito.png')}
              style={{
                position: 'absolute',
                width: 1100,
                left: -270,
                top: -150,
                filter: 'saturate(0.55) sepia(0.25) hue-rotate(-18deg) contrast(1.05)',
                scale: String(interpolate(f, [bank, bank + 120], [1, 1.08], {extrapolateRight: 'clamp', extrapolateLeft: 'clamp'})),
              }}
            />
          </div>
          <div style={{position: 'absolute', left: -30, bottom: -40, display: 'flex', alignItems: 'center', gap: 16, opacity: prog(f, bank + 18, 14), scale: String(lerp(prog(f, bank + 18, 16), 0.8, 1))}}>
            <Chip size={36} tone="wine" style={{boxShadow: shadow}}>
              线粒体 = <Landmark size={36} /> 银行
            </Chip>
          </div>
          <div style={{position: 'absolute', right: 10, top: -40, fontFamily: SANS, fontSize: 18, color: C.faint}}>图：Mariana Ruiz Villarreal / Wikimedia Commons（公有领域）</div>
        </div>
      </div>
      {/* metabolism = society  */}
      <div style={{opacity: v(society, home)}}>
        <At x={150} y={180} w={1500}>
          <Title size={52}>
            把抽象的代谢过程，描绘成<Marker at={society + 50}>一个正在运转的社会</Marker>
          </Title>
        </At>
        <Network at={society + 10} cx={960} cy={540} />
        <At x={960} y={820} center>
          <Reveal at={body}>
            <Title size={56} style={{whiteSpace: 'nowrap'}}>
              而<span style={{color: C.wine}}>人体</span>，又何尝不是一个社会呢？
            </Title>
          </Reveal>
        </At>
      </div>
      {/* homeostasis */}
      <div style={{opacity: v(home, busy)}}>
        <div style={{position: 'absolute', left: 150, top: 200, display: 'flex', gap: 18}}>
          {[
            {t: '吃饭', i: <Utensils size={30} />},
            {t: '睡觉', i: <Moon size={30} />},
            {t: '运动', i: <Activity size={30} />},
          ].map((x, k) => (
            <Reveal key={x.t} at={home + k * 18} y={20}>
              <Chip size={32}>
                {x.i}
                {x.t}
              </Chip>
            </Reveal>
          ))}
        </div>
        <At x={150} y={330} w={620}>
          {['相互联系', '相互制约', '相互协作'].map((t, k) => (
            <Reveal key={t} at={cue(kw(t, 363)) || home + 60 + k * 20} x={-20} y={0}>
              <div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 48, color: k === 2 ? C.wine : C.ink, marginBottom: 18}}>{t}</div>
            </Reveal>
          ))}
        </At>
        <Balance at={cue(366.82)} stateAt={cue(kw('稳态', 369))} />
      </div>
      {/* quiet outside, busy inside */}
      <div style={{opacity: prog(f, busy, 14)}}>
        <Busy at={busy} innerAt={cue(375.08)} />
      </div>
    </AbsoluteFill>
  );
};

const Network: React.FC<{at: number; cx: number; cy: number}> = ({at, cx, cy}) => {
  const f = useCurrentFrame();
  const nodes = new Array(14).fill(0).map((_, i) => {
    const a = (i / 14) * Math.PI * 2 + (i % 2) * 0.3;
    const r = 120 + (i % 3) * 90;
    return {x: cx + Math.cos(a) * r * 1.7, y: cy - 40 + Math.sin(a) * r * 0.68, i};
  });
  const labels = ['葡萄糖', 'ATP', '胰岛素', '酶', '氨基酸', '脂肪酸', '氧气'];
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      {nodes.map((n, i) => {
        const m = nodes[(i + 3) % nodes.length];
        const k = nodes[(i + 5) % nodes.length];
        return (
          <g key={i}>
            <DrawPath d={`M ${n.x} ${n.y} L ${m.x} ${m.y}`} at={at + i * 3} dur={20} stroke={C.line} width={2} />
            <DrawPath d={`M ${n.x} ${n.y} L ${k.x} ${k.y}`} at={at + 10 + i * 3} dur={20} stroke={C.blush} width={2} />
          </g>
        );
      })}
      {nodes.map((n, i) => {
        // packets travelling along edges
        const m = nodes[(i + 3) % nodes.length];
        const t = ((f - at + i * 11) % 60) / 60;
        const show = f > at + 30;
        return show ? <circle key={'p' + i} cx={lerp(t, n.x, m.x)} cy={lerp(t, n.y, m.y)} r={5} fill={C.gold} opacity={0.8} /> : null;
      })}
      {nodes.map((n, i) => {
        const p = prog(f, at + i * 3, 14);
        return (
          <g key={'n' + i} opacity={p}>
            <circle cx={n.x} cy={n.y} r={i < labels.length ? 46 : 16} fill={i < labels.length ? C.surface : C.blush} stroke={i % 3 === 0 ? C.wine : C.rose} strokeWidth={3} />
            {i < labels.length ? (
              <text x={n.x} y={n.y + 9} textAnchor="middle" style={{fontFamily: SANS, fontWeight: 700, fontSize: labels[i].length > 2 ? 20 : 24, fill: C.ink}}>
                {labels[i]}
              </text>
            ) : null}
          </g>
        );
      })}
    </svg>
  );
};

const Balance: React.FC<{at: number; stateAt: number}> = ({at, stateAt}) => {
  const f = useCurrentFrame();
  const p = prog(f, at, 20);
  const settle = prog(f, stateAt, 30, EASE_IO);
  const wob = Math.sin(f / 9) * 12 * (1 - settle) + 0;
  const cx = 1240;
  const cy = 520;
  return (
    <div style={{position: 'absolute', left: cx, top: cy, translate: '-50% -50%', opacity: p}}>
      <svg width={640} height={460} viewBox="0 0 640 460" style={{overflow: 'visible'}}>
        <circle cx={320} cy={220} r={200} fill="none" stroke={C.line} strokeWidth={2} strokeDasharray="4 10" />
        <g style={{transformOrigin: '320px 220px', rotate: `${wob}deg`}}>
          <line x1={110} y1={220} x2={530} y2={220} stroke={C.ink} strokeWidth={6} strokeLinecap="round" />
          <circle cx={110} cy={220} r={44} fill={C.blush} stroke={C.rose} strokeWidth={3} />
          <circle cx={530} cy={220} r={44} fill={C.blush} stroke={C.rose} strokeWidth={3} />
          <text x={110} y={230} textAnchor="middle" style={{fontFamily: SANS, fontWeight: 700, fontSize: 26, fill: C.wineDeep}}>
            摄入
          </text>
          <text x={530} y={230} textAnchor="middle" style={{fontFamily: SANS, fontWeight: 700, fontSize: 26, fill: C.wineDeep}}>
            消耗
          </text>
        </g>
        <polygon points="320,232 296,300 344,300" fill={C.wine} />
      </svg>
      <div style={{position: 'absolute', left: '50%', top: 360, translate: '-50% 0', textAlign: 'center', opacity: prog(f, stateAt, 14), whiteSpace: 'nowrap'}}>
        <div style={{fontFamily: SERIF, fontWeight: 900, fontSize: 72, color: C.wine}}>稳态</div>
        <div style={{fontFamily: SANS, fontSize: 22, color: C.sub, letterSpacing: '0.3em'}}>HOMEOSTASIS · 动态的平衡</div>
      </div>
    </div>
  );
};

const Busy: React.FC<{at: number; innerAt: number}> = ({at, innerAt}) => {
  const f = useCurrentFrame();
  const ip = prog(f, innerAt, 30);
  const dots = new Array(90).fill(0).map((_, i) => {
    const s = Math.sin(i * 12.9898) * 43758.5453;
    const r = s - Math.floor(s);
    const a = i * 2.39996 + f * 0.012 * (r > 0.5 ? 1 : -1.3);
    const rad = 26 + Math.sqrt((i + 1) / 90) * 228;
    return {x: Math.cos(a) * rad, y: Math.sin(a) * rad * 1.05, c: i % 5 === 0 ? C.gold : i % 3 === 0 ? C.wine : C.rose, s: 6 + (i % 4) * 3};
  });
  return (
    <AbsoluteFill>
      <At x={150} y={200} w={720}>
        <Reveal at={at}>
          <Title size={58}>我们看上去只是</Title>
          <Title size={58}>安安静静地坐着</Title>
        </Reveal>
        <Reveal at={innerAt} style={{marginTop: 40}}>
          <div style={{fontFamily: SERIF, fontSize: 40, color: C.sub, lineHeight: 1.6}}>
            身体里有<span style={{color: C.wine}}>无数个微小的存在</span>，
            <br />
            正为维持这份秩序而忙碌着
          </div>
        </Reveal>
      </At>
      <div style={{position: 'absolute', left: 1240, top: 500}}>
        <div
          style={{
            position: 'absolute',
            width: 560,
            height: 560,
            translate: '-50% -50%',
            borderRadius: '50%',
            background: C.surface,
            boxShadow: shadow,
            border: `1px solid ${C.line}`,
            opacity: prog(f, at, 16),
          }}
        />
        {dots.map((d, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: d.x,
              top: d.y,
              width: d.s,
              height: d.s,
              borderRadius: d.s,
              background: d.c,
              translate: '-50% -50%',
              opacity: ip * 0.85,
              scale: String(ip),
            }}
          />
        ))}
        <div style={{position: 'absolute', translate: '-50% -50%', opacity: 1 - ip * 0.6, fontFamily: SERIF, fontSize: 40, color: C.faint}}>静</div>
      </div>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 葡萄糖与胰岛素
const Insulin: React.FC<{size: number; blink?: number}> = ({size, blink = 1}) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{overflow: 'visible'}}>
    <rect x={18} y={14} width={64} height={76} rx={30} fill="none" stroke={C.wine} strokeWidth={5} />
    <path d="M40 14 L40 4 M60 14 L60 4" stroke={C.wine} strokeWidth={5} strokeLinecap="round" />
    <ellipse cx={38} cy={48} rx={4} ry={5 * blink} fill={C.ink} />
    <ellipse cx={62} cy={48} rx={4} ry={5 * blink} fill={C.ink} />
    <path d="M42 62 Q50 68 58 62" stroke={C.ink} strokeWidth={4} fill="none" strokeLinecap="round" />
    <circle cx={30} cy={60} r={5} fill={C.rose} opacity={0.45} />
    <circle cx={70} cy={60} r={5} fill={C.rose} opacity={0.45} />
  </svg>
);

export const Characters: React.FC<{cue: Cue}> = ({cue}) => {
  const f = useCurrentFrame();
  const appear = cue(383.54);
  const alive = cue(387.54);
  const think = cue(391.92);
  const a = prog(f, alive, 20);
  const blink = (o: number) => ((f + o) % 90 < 5 ? 0.15 : 1);
  const bob = (o: number) => Math.sin((f + o) / 8) * 10 * a;
  return (
    <AbsoluteFill>
      <ChapterTag no="04" name="那节课" />
      <At x={150} y={170}>
        <Reveal at={appear}>
          <Label>当时，课件上的</Label>
          <Title size={64} style={{marginTop: 10}}>
            <span style={{color: C.gold}}>葡萄糖</span> 与 <span style={{color: C.wine}}>胰岛素</span>
          </Title>
        </Reveal>
      </At>
      {/* glucose */}
      <div style={{position: 'absolute', left: 720, top: 560 + bob(0), translate: '-50% -50%'}}>
        <Reveal at={appear + 8} scale={0.4} y={40}>
          <div style={{rotate: `${Math.sin(f / 12) * 6 * a}deg`}}>
            <Hexa size={250} face={f > alive} blink={blink(0)} fill={f > alive ? 'rgba(194,155,95,0.12)' : 'none'} />
          </div>
          <div style={{textAlign: 'center', fontFamily: SERIF, fontWeight: 700, fontSize: 36, color: C.gold, marginTop: 4}}>葡萄糖</div>
        </Reveal>
      </div>
      {/* insulin */}
      <div style={{position: 'absolute', left: 1160, top: 560 + bob(20), translate: '-50% -50%'}}>
        <Reveal at={appear + 20} scale={0.4} y={40}>
          <div style={{rotate: `${Math.sin(f / 10 + 1) * 6 * a}deg`}}>
            {f > alive ? <Insulin size={250} blink={blink(40)} /> : <Insulin size={250} blink={0.1} />}
          </div>
          <div style={{textAlign: 'center', fontFamily: SERIF, fontWeight: 700, fontSize: 36, color: C.wine, marginTop: 4}}>胰岛素</div>
        </Reveal>
      </div>
      {/* thought bubbles */}
      {[0, 1].map((k) => {
        const p = prog(f, think + k * 10, 18);
        const x = k === 0 ? 520 : 1360;
        return (
          <div key={k} style={{position: 'absolute', left: x, top: 400, translate: '-50% -50%', opacity: p, scale: String(lerp(p, 0.5, 1))}}>
            <Card style={{padding: '18px 30px', borderRadius: 40}}>
              <span style={{fontFamily: SERIF, fontSize: 36, color: C.ink}}>{k === 0 ? '我是谁？' : '……'}</span>
            </Card>
          </div>
        );
      })}
      <At x={940} y={800} center>
        <Reveal at={think + 20}>
          <div style={{fontFamily: SERIF, fontSize: 44, color: C.sub, whiteSpace: 'nowrap'}}>
            他们，会不会也有<span style={{color: C.wine}}>自己的思想</span>？
          </div>
        </Reveal>
      </At>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 两张牌合一
export const Combine: React.FC<{cue: Cue}> = ({cue}) => {
  const f = useCurrentFrame();
  const want = cue(396.18);
  const deep = cue(402.98);
  const merge = cue(409.98);
  const wish = cue(413.42);
  const v = (a: number, b: number) => prog(f, a, 14) * (1 - prog(f, b - 6, 12));
  const m = prog(f, merge + 6, 30, EASE_IO);
  const flash = interpolate(f, [merge + 34, merge + 40, merge + 70], [0, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill>
      <ChapterTag no="04" name="那节课" />
      {/* desire + creation */}
      <div style={{opacity: v(want, deep)}}>
        <At x={960} y={420} center>
          <div style={{display: 'flex', gap: 60, alignItems: 'center'}}>
            <Reveal at={cue(398.12)} scale={0.8}>
              <Card style={{padding: '40px 60px', textAlign: 'center'}}>
                <Label>我对知识</Label>
                <Title size={72} style={{color: C.wine, marginTop: 10}}>有渴望</Title>
              </Card>
            </Reveal>
            <Reveal at={cue(400.0)} scale={0.8}>
              <Card style={{padding: '40px 60px', textAlign: 'center'}}>
                <Label>同时也</Label>
                <Title size={72} style={{color: C.wine, marginTop: 10}}>享受创造</Title>
              </Card>
            </Reveal>
          </div>
        </At>
      </div>
      {/* depth: molecule -> cell -> body */}
      <div style={{opacity: v(deep, merge)}}>
        <At x={150} y={180} w={900}>
          <Title size={52}>
            生物化学，一个可以<Marker at={cue(406.28) + 10}>不断向下探索</Marker>的领域
          </Title>
        </At>
        {['人体', '器官', '细胞', '分子'].map((t, i) => {
          const p = prog(f, deep + 10 + i * 14, 20);
          const s = 560 - i * 130;
          return (
            <div
              key={t}
              style={{
                position: 'absolute',
                left: 1180,
                top: 540,
                width: s,
                height: s,
                translate: '-50% -50%',
                borderRadius: '50%',
                border: `3px solid ${i === 3 ? C.wine : C.rose}`,
                background: i === 3 ? C.wine : `rgba(242,220,226,${0.25 + i * 0.12})`,
                opacity: p,
                scale: String(lerp(p, 1.2, 1)),
              }}
            >
              <div style={{position: 'absolute', top: i === 3 ? '50%' : 22, left: '50%', translate: i === 3 ? '-50% -50%' : '-50% 0', fontFamily: SANS, fontWeight: 700, fontSize: 28, color: i === 3 ? '#fff' : C.wineDeep}}>{t}</div>
            </div>
          );
        })}
      </div>
      {/* merge cards */}
      <div style={{opacity: prog(f, merge, 12)}}>
        <div style={{position: 'absolute', left: lerp(m, 600, 790), top: 470, translate: '-50% -50%', rotate: `${lerp(m, -8, -3)}deg`}}>
          <PlayCard title="生物化学" idx={2} w={280} />
        </div>
        <div style={{position: 'absolute', left: lerp(m, 1320, 1130), top: 470, translate: '-50% -50%', rotate: `${lerp(m, 8, 3)}deg`}}>
          <PlayCard title="叙事与想象" idx={6} w={280} tone="wine" />
        </div>
        <div style={{position: 'absolute', left: 960, top: 470, translate: '-50% -50%', fontFamily: SERIF, fontSize: 90, color: C.wine, opacity: prog(f, merge + 20, 10) * (1 - flash), scale: String(lerp(prog(f, merge + 20, 14), 2, 1))}}>
          ×
        </div>
        <div
          style={{
            position: 'absolute',
            left: 960,
            top: 470,
            width: 1400,
            height: 1400,
            translate: '-50% -50%',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255,250,246,1) 0%, rgba(242,220,226,0.6) 30%, rgba(242,220,226,0) 60%)',
            opacity: flash,
          }}
        />
        <At x={960} y={800} center>
          <Reveal at={wish}>
            <div style={{textAlign: 'center', whiteSpace: 'nowrap'}}>
              <div style={{fontFamily: SERIF, fontSize: 36, color: C.sub}}>第一次如此清晰地感受到</div>
              <Title size={60} style={{marginTop: 6}}>
                <Marker at={cue(416.08)}>主动投入一件事</Marker>的愿望
              </Title>
            </div>
          </Reveal>
        </At>
      </div>
    </AbsoluteFill>
  );
};

export {TypeLine};
