// 行动与反馈, 我的牌, 怎么打, 三个维度, 第一/第二张牌
import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Check, Filter, Heart, MessageCircle, Wallet, X} from 'lucide-react';
import {C, SANS, SERIF, shadow} from '../theme';
import {kw} from '../timeline';
import {At, Card, Chip, Counter, DrawPath, EASE_IO, FocusBox, Label, Marker, Reveal, Title, lerp, prog} from '../components/anim';
import {ChapterTag} from '../components/layout';
import type {Cue} from './Part1';

// ------------------------------------------------------------ 10月15日 · 抖音 · 反馈
export const Action: React.FC<{cue: Cue}> = ({cue}) => {
  const f = useCurrentFrame();
  const quote = cue(105.87);
  const qp = prog(f, quote, 18);
  const gridIn = prog(f, cue(89.15), 26);
  return (
    <AbsoluteFill>
      <ChapterTag no="02" name="转折" />
      <div style={{opacity: 1 - qp, filter: `blur(${qp * 6}px)`}}>
        <At x={150} y={180}>
          <Reveal at={cue(88.05)}>
            <div style={{fontFamily: SERIF, fontWeight: 900, fontSize: 120, color: C.wine, lineHeight: 1}}>10.15</div>
            <div style={{fontFamily: SANS, fontSize: 36, color: C.ink, marginTop: 20, fontWeight: 600}}>我在抖音发布了自己的作品</div>
          </Reveal>
        </At>
        <At x={150} y={430} w={760}>
          <div style={{display: 'flex', flexDirection: 'column', gap: 22}}>
            <Reveal at={cue(93.37)} x={-30} y={0}>
              <Img src={staticFile('img/stats.png')} style={{width: 620, borderRadius: 18, boxShadow: shadow}} />
            </Reveal>
            <div style={{display: 'flex', gap: 18, flexWrap: 'wrap'}}>
              <Reveal at={cue(94.39)} y={20} scale={0.9}>
                <Chip size={30}>
                  <MessageCircle size={30} color={C.wine} />
                  考试同学的感谢
                </Chip>
              </Reveal>
              <Reveal at={cue(96.63)} y={20} scale={0.9}>
                <Chip size={30} tone="wine">
                  <Wallet size={30} />
                  有人愿意为作品付费
                </Chip>
              </Reveal>
            </div>
            <Reveal at={cue(99.25)} y={16}>
              <div style={{fontFamily: SERIF, fontSize: 40, color: C.ink, marginTop: 8}}>
                感受到自己的<Marker at={cue(99.25) + 10}>能力</Marker>，能给别人<Marker at={cue(101.19) + 20}>创造价值</Marker>
              </div>
            </Reveal>
          </div>
        </At>
        {/* screenshot of her Douyin works */}
        <div
          style={{
            position: 'absolute',
            left: 980,
            top: 120,
            width: 540,
            opacity: gridIn,
            translate: `${(1 - gridIn) * 80}px 0`,
            rotate: `${lerp(gridIn, 6, 0)}deg`,
            scale: String(interpolate(f, [cue(91.85), cue(91.85) + 30], [1, 1.04], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})),
          }}
        >
          <Img src={staticFile('img/douyin_grid.png')} style={{width: 540, borderRadius: 18, boxShadow: shadow}} />
          <FocusBox at={cue(91.85)} x={338} y={152} w={172} h={222} label="单条 367.9 万播放" labelSide="top" />
        </div>
      </div>
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', paddingBottom: 140, opacity: qp}}>
        <Label>当我做了之后</Label>
        <Title size={96} style={{marginTop: 22, textAlign: 'center'}}>
          有了<Marker at={cue(107.43)}>反馈</Marker>，
        </Title>
        <Reveal at={cue(108.25)}>
          <Title size={96} style={{textAlign: 'center'}}>
            我就<span style={{color: C.wine}}>不再迷茫</span>了。
          </Title>
        </Reveal>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ Playing cards
export const PlayCard: React.FC<{title: string; sub?: string; idx: number; w?: number; tone?: 'light' | 'wine' | 'gray'; style?: React.CSSProperties}> = ({
  title,
  sub,
  idx,
  w = 210,
  tone = 'light',
  style,
}) => {
  const bg = tone === 'wine' ? C.wine : tone === 'gray' ? '#ECE6E3' : C.surface;
  const fg = tone === 'wine' ? '#fff' : tone === 'gray' ? C.faint : C.ink;
  return (
    <div
      style={{
        width: w,
        height: w * 1.42,
        borderRadius: w * 0.09,
        background: bg,
        boxShadow: shadow,
        border: `1px solid ${tone === 'wine' ? C.wineDeep : C.line}`,
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
        ...style,
      }}
    >
      <div style={{position: 'absolute', left: w * 0.08, top: w * 0.06, fontFamily: SERIF, fontWeight: 700, fontSize: w * 0.13, color: tone === 'wine' ? C.blush : C.rose}}>
        {String(idx).padStart(2, '0')}
      </div>
      <div style={{position: 'absolute', inset: w * 0.05, borderRadius: w * 0.06, border: `1.5px solid ${tone === 'wine' ? 'rgba(255,255,255,0.25)' : C.blush}`}} />
      <div style={{fontFamily: SERIF, fontWeight: 700, fontSize: title.length > 4 ? w * 0.15 : w * 0.18, color: fg, textAlign: 'center', lineHeight: 1.25, padding: '0 10%', whiteSpace: 'pre-line'}}>
        {title}
      </div>
      {sub ? <div style={{fontFamily: SANS, fontSize: w * 0.075, color: tone === 'wine' ? C.blush : C.sub, marginTop: w * 0.06}}>{sub}</div> : null}
    </div>
  );
};

export const CARDS = ['食品营养', '生物化学', '留学', '保研', '雅思', '叙事与想象'];

export const Hand: React.FC<{cue: Cue}> = ({cue}) => {
  const f = useCurrentFrame();
  const ats = [
    cue(kw('食品营养', 116)),
    cue(kw('生物化学', 117)),
    cue(kw('留学', 118)),
    cue(kw('保研', 119.5)),
    cue(kw('雅思', 120.5)),
    cue(kw('叙事', 121)),
  ];
  const how = cue(126.68);
  const lift = prog(f, how, 20);
  return (
    <AbsoluteFill>
      <ChapterTag no="03" name="探索期" />
      <At x={150} y={170}>
        <Reveal at={cue(110.65)}>
          <Label>于是我开始进入了探索期</Label>
          <Title size={64} style={{marginTop: 10}}>
            把我所拥有的能力，<Marker at={cue(113.67)}>列出来</Marker>
          </Title>
        </Reveal>
      </At>
      {CARDS.map((c, i) => {
        const p = prog(f, ats[i], 20);
        const n = CARDS.length;
        const a = (i - (n - 1) / 2) * 9;
        const x = 960 + (i - (n - 1) / 2) * 175;
        const y = 600 + Math.abs(i - (n - 1) / 2) ** 2 * 9 - lift * 20;
        return (
          <div
            key={c}
            style={{
              position: 'absolute',
              left: x,
              top: y,
              translate: `-50% -50%`,
              rotate: `${lerp(p, -30, a)}deg`,
              opacity: p,
              scale: String(lerp(p, 0.6, 1) * (1 + lift * 0.02 * Math.sin(f / 10 + i))),
              marginTop: (1 - p) * 300,
            }}
          >
            <PlayCard title={c} idx={i + 1} tone={i === 5 ? 'wine' : 'light'} />
          </div>
        );
      })}
      <At x={1460} y={230}>
        <Reveal at={cue(123.38)}>
          <div style={{fontFamily: SERIF, fontSize: 42, color: C.sub, textAlign: 'right'}}>这是我手上所有的牌</div>
        </Reveal>
        <Reveal at={how}>
          <Title size={64} style={{textAlign: 'right', marginTop: 8}}>
            要<span style={{color: C.wine}}>怎么打</span>？
          </Title>
        </Reveal>
      </At>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 怎么打：能力 → 输出
export const HowToPlay: React.FC<{cue: Cue}> = ({cue}) => {
  const f = useCurrentFrame();
  const rows = [
    {from: '保研 · 留学', to: '经验分享', at: cue(140.32)},
    {from: '雅思', to: '教培', at: cue(142.18)},
    {from: '食品营养', to: '科普', at: cue(kw('食品营养', 143.8))},
    {from: '生物化学', to: '教学', at: cue(kw('生物化学', 145))},
  ];
  const check = cue(148.24);
  const filter = cue(151.02);
  return (
    <AbsoluteFill>
      <ChapterTag no="03" name="探索期" />
      <At x={150} y={170}>
        <Reveal at={cue(133.24)}>
          <Label>把这些输出出去，创造价值</Label>
          <Title size={64} style={{marginTop: 10}}>我可以做些什么？</Title>
        </Reveal>
      </At>
      <At x={150} y={330}>
        <Reveal at={cue(138.74)} x={-20} y={0}>
          <Chip tone="dark" size={28}>与机构合作</Chip>
        </Reveal>
      </At>
      {rows.map((r, i) => {
        const y = 420 + i * 100;
        const p = prog(f, r.at, 18);
        const ok = prog(f, check + i * 5, 14);
        return (
          <div key={i}>
            <div style={{position: 'absolute', left: 150, top: y, opacity: p, translate: `${(1 - p) * -30}px 0`}}>
              <Chip size={34} style={{minWidth: 300, justifyContent: 'center'}}>{r.from}</Chip>
            </div>
            <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
              <DrawPath d={`M 500 ${y + 36} L 700 ${y + 36}`} at={r.at + 4} dur={14} arrow width={3} />
            </svg>
            <div style={{position: 'absolute', left: 740, top: y, opacity: prog(f, r.at + 12, 16), display: 'flex', alignItems: 'center', gap: 20}}>
              <Card style={{padding: '14px 34px', borderRadius: 20}}>
                <span style={{fontFamily: SERIF, fontWeight: 700, fontSize: 40, color: C.ink}}>{r.to}</span>
              </Card>
              <div style={{opacity: ok, scale: String(lerp(ok, 0.4, 1)), width: 46, height: 46, borderRadius: 46, background: C.ok, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                <Check size={30} color="#fff" strokeWidth={3} />
              </div>
            </div>
          </div>
        );
      })}
      <At x={1180} y={400} w={420}>
        <Reveal at={check} x={20} y={0}>
          <div style={{fontFamily: SERIF, fontSize: 40, color: C.sub}}>好像每个方向</div>
          <div style={{fontFamily: SERIF, fontSize: 40, color: C.sub}}>都有一定的可行性</div>
        </Reveal>
        <Reveal at={filter} y={20}>
          <div style={{marginTop: 50, display: 'flex', alignItems: 'center', gap: 18}}>
            <div style={{width: 84, height: 84, borderRadius: 24, background: C.wine, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <Filter size={46} color="#fff" />
            </div>
            <Title size={60}>如何筛选？</Title>
          </div>
        </Reveal>
      </At>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 三个维度（韦恩图）
export const Venn: React.FC<{cue: Cue}> = ({cue}) => {
  const f = useCurrentFrame();
  const items = [
    {t: '热爱', at: cue(kw('热爱', 161)), x: 830, y: 530, c: 'rgba(198,125,147,0.30)'},
    {t: '擅长', at: cue(kw('擅长', 162)), x: 1090, y: 530, c: 'rgba(194,155,95,0.28)'},
    {t: '市场', at: cue(kw('市场', 163)), x: 960, y: 720, c: 'rgba(140,53,83,0.22)'},
  ];
  const all = items[2].at + 16;
  return (
    <AbsoluteFill>
      <ChapterTag no="03" name="探索期" />
      <At x={150} y={170}>
        <Reveal at={cue(157.76)}>
          <Label>筛选方法</Label>
          <Title size={60} style={{marginTop: 10}}>三个老生常谈的维度</Title>
        </Reveal>
      </At>
      {items.map((it, i) => {
        const p = prog(f, it.at, 22);
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: it.x,
              top: it.y - 60,
              width: 340,
              height: 340,
              translate: '-50% -50%',
              borderRadius: '50%',
              background: it.c,
              border: `2px solid rgba(140,53,83,0.25)`,
              opacity: p,
              scale: String(lerp(p, 0.5, 1)),
              mixBlendMode: 'multiply',
            }}
          />
        );
      })}
      {items.map((it, i) => {
        const p = prog(f, it.at + 4, 18);
        const off = [
          [-80, -60],
          [80, -60],
          [0, 90],
        ][i];
        return (
          <div key={'t' + i} style={{position: 'absolute', left: it.x + off[0], top: it.y - 60 + off[1], translate: '-50% -50%', opacity: p}}>
            <Title size={56}>{it.t}</Title>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 960, top: 545, translate: '-50% -50%', opacity: prog(f, all, 16), scale: String(0.9 + 0.1 * Math.sin(f / 12))}}>
        <Heart size={44} color={C.wine} fill={C.wine} />
      </div>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 评分条 (热爱/擅长/市场)
const Meter: React.FC<{label: string; v: number; at: number; tone?: string; note?: string}> = ({label, v, at, tone = C.wine, note}) => {
  const f = useCurrentFrame();
  const p = prog(f, at, 24, EASE_IO);
  return (
    <div style={{opacity: prog(f, at, 10)}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
        <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 28, color: C.ink, width: 70}}>{label}</div>
        <div style={{width: 200, height: 14, borderRadius: 14, background: C.line, overflow: 'hidden'}}>
          <div style={{width: `${v * p * 100}%`, height: '100%', background: tone, borderRadius: 14}} />
        </div>
      </div>
      {note ? <div style={{fontFamily: SANS, fontSize: 24, color: C.sub, marginTop: 8, marginLeft: 88}}>{note}</div> : null}
    </div>
  );
};

// ------------------------------------------------------------ 第一张牌：留学与保研
export const CardStudyAbroad: React.FC<{cue: Cue}> = ({cue}) => {
  const f = useCurrentFrame();
  const need = ['招生政策', '录取偏好', '申请要求', '每年的信息变化'];
  const needAt = [cue(kw('招生政策', 181)), cue(kw('录取偏好', 183)), cue(kw('申请要求', 185)), cue(kw('变化', 186))];
  const have = ['我个人的经历', '自己学校的政策', '朋友学校的政策'];
  const haveAt = [cue(kw('个人的经历', 191)), cue(193.49), cue(195.03)];
  const gap = cue(kw('信息差', 199));
  const drop = cue(206.65);
  const dp = prog(f, drop + 10, 24, EASE_IO);
  return (
    <AbsoluteFill>
      <ChapterTag no="03" name="探索期 · 第一张牌" />
      {/* the card */}
      <div style={{position: 'absolute', left: 260, top: 470, translate: `-50% -50%`, rotate: `${lerp(dp, -4, -20)}deg`, opacity: 1 - dp * 0.65, marginLeft: -dp * 60, marginTop: dp * 60}}>
        <Reveal at={cue(166.64)} scale={0.8} y={40}>
          <PlayCard title="留学与保研" idx={1} w={250} tone={dp > 0.2 ? 'gray' : 'light'} />
        </Reveal>
        <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: prog(f, drop, 12)}}>
          <div style={{width: 120, height: 120, borderRadius: 120, background: C.wine, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: shadow, scale: String(lerp(prog(f, drop, 14), 1.6, 1))}}>
            <X size={74} color="#fff" strokeWidth={3} />
          </div>
        </div>
      </div>
      <At x={150} y={720}>
        <Reveal at={cue(168.46)}>
          <div style={{display: 'flex', flexDirection: 'column', gap: 10}}>
            <Meter label="擅长" v={0.55} at={cue(170.12)} note="积累了一些经验" />
          </div>
        </Reveal>
      </At>
      {/* need vs have */}
      <At x={560} y={170} w={960}>
        <Reveal at={cue(174.1)}>
          <Title size={50}>
            持续为别人创造价值，<span style={{color: C.wine}}>需要什么能力？</span>
          </Title>
        </Reveal>
      </At>
      <At x={560} y={290} w={430}>
        <Reveal at={cue(181.27)}>
          <Label style={{letterSpacing: '0.1em', marginBottom: 16}}>需要掌握</Label>
        </Reveal>
        <div style={{display: 'flex', flexDirection: 'column', gap: 16}}>
          {need.map((t, i) => (
            <Reveal key={t} at={needAt[i]} x={-20} y={0}>
              <Card style={{padding: '16px 26px', fontFamily: SANS, fontWeight: 600, fontSize: 32, color: C.ink, borderRadius: 18}}>{t}</Card>
            </Reveal>
          ))}
        </div>
      </At>
      <At x={1080} y={290} w={430}>
        <Reveal at={cue(190.47)}>
          <Label style={{letterSpacing: '0.1em', marginBottom: 16}}>我目前拥有</Label>
        </Reveal>
        <div style={{display: 'flex', flexDirection: 'column', gap: 16}}>
          {have.map((t, i) => (
            <Reveal key={t} at={haveAt[i]} x={20} y={0}>
              <div style={{padding: '16px 26px', fontFamily: SANS, fontWeight: 500, fontSize: 32, color: C.sub, borderRadius: 18, border: `2px dashed ${C.faint}`}}>{t}</div>
            </Reveal>
          ))}
        </div>
      </At>
      {/* the gap */}
      <div style={{position: 'absolute', left: 1003, top: 300, width: 64, height: 380, opacity: prog(f, gap, 14)}}>
        <div style={{position: 'absolute', left: 30, top: 0, bottom: 0, width: 4, background: `repeating-linear-gradient(${C.wine} 0 10px, transparent 10px 18px)`}} />
        <div style={{position: 'absolute', left: 32, top: '50%', translate: '-50% -50%', background: C.wine, color: '#fff', fontFamily: SERIF, fontWeight: 700, fontSize: 34, padding: '14px 10px', borderRadius: 14, writingMode: 'vertical-rl', boxShadow: shadow, scale: String(lerp(prog(f, gap, 16), 1.4, 1))}}>
          信息差
        </div>
      </div>
      <At x={1080} y={660} w={460}>
        <Reveal at={cue(197.25)}>
          <div style={{fontFamily: SANS, fontSize: 26, color: C.sub}}>没有足够的人脉、信息渠道</div>
        </Reveal>
      </At>
      <At x={560} y={770}>
        <Reveal at={drop}>
          <div style={{fontFamily: SERIF, fontSize: 44, fontWeight: 700, color: C.wine}}>→ 放弃这张牌</div>
        </Reveal>
      </At>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 第二张牌：雅思
export const CardIelts: React.FC<{cue: Cue}> = ({cue}) => {
  const f = useCurrentFrame();
  const steps = [
    {t: '四级考了两次', at: cue(214.01), h: 90},
    {t: '一年时间', at: cue(216.65), h: 170},
    {t: '无数种方法', at: cue(kw('无数', 218)), h: 250},
    {t: '雅思 6.5', at: cue(kw('6.5', 219)), h: 330, hi: true},
  ];
  const z1 = cue(kw('从0到1', 222));
  const deep = cue(230.17);
  const notEnough = cue(233.29);
  const cost = cue(235.17);
  const phase2 = prog(f, deep - 4, 18);
  return (
    <AbsoluteFill>
      <ChapterTag no="03" name="探索期 · 第二张牌" />
      <div style={{position: 'absolute', left: 260, top: 470, translate: '-50% -50%', rotate: '-4deg'}}>
        <Reveal at={cue(209.57)} scale={0.8} y={40}>
          <PlayCard title="雅思与托福" idx={2} w={250} tone={prog(f, cost + 30, 10) > 0.5 ? 'gray' : 'light'} />
        </Reveal>
      </div>
      {/* phase 1: comeback staircase */}
      <div style={{opacity: 1 - phase2}}>
        <At x={560} y={170}>
          <Reveal at={cue(211.43)}>
            <Title size={56}>
              这方面我算是<Marker at={cue(kw('学渣逆袭', 212))}>学渣逆袭</Marker>
            </Title>
          </Reveal>
        </At>
        <div style={{position: 'absolute', left: 560, top: 330, height: 460, display: 'flex', alignItems: 'flex-end', gap: 24}}>
          {steps.map((s, i) => {
            const p = prog(f, s.at, 22, EASE_IO);
            return (
              <div key={i} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, opacity: prog(f, s.at, 8)}}>
                <div style={{fontFamily: SANS, fontWeight: 600, fontSize: s.hi ? 36 : 28, color: s.hi ? C.wine : C.ink, whiteSpace: 'nowrap'}}>{s.t}</div>
                <div style={{width: 190, height: s.h * p, borderRadius: '16px 16px 4px 4px', background: s.hi ? C.wine : C.blush}} />
              </div>
            );
          })}
        </div>
        <At x={1500} y={330} w={300}>
          <Reveal at={z1} scale={0.8}>
            <div style={{fontFamily: SERIF, fontWeight: 900, fontSize: 96, color: C.wine, textAlign: 'center'}}>0 → 1</div>
            <div style={{fontFamily: SANS, fontSize: 26, color: C.sub, textAlign: 'center', marginTop: 8}}>最能帮助基础差的人</div>
          </Reveal>
        </At>
      </div>
      {/* phase 2: 6.5 is not enough */}
      <div style={{opacity: phase2}}>
        <At x={560} y={170}>
          <Title size={56}>
            如果要<Marker at={deep + 10}>深耕</Marker>雅思教学
          </Title>
        </At>
        <At x={560} y={330} w={900}>
          <div style={{fontFamily: SANS, fontSize: 26, color: C.sub, marginBottom: 16}}>个人分数</div>
          <div style={{position: 'relative', height: 64, borderRadius: 16, background: C.line}}>
            <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${(6.5 / 9) * 100 * prog(f, deep + 6, 24)}%`, borderRadius: 16, background: C.rose}} />
            <div style={{position: 'absolute', left: `${(6.5 / 9) * 100}%`, top: -54, translate: '-50% 0', fontFamily: SERIF, fontWeight: 700, fontSize: 38, color: C.wine, opacity: prog(f, deep + 20, 10)}}>6.5</div>
            <div style={{position: 'absolute', left: `${(8 / 9) * 100}%`, top: -8, bottom: -8, width: 4, background: C.ink, opacity: prog(f, notEnough - 6, 10)}} />
            <div style={{position: 'absolute', left: `${(8 / 9) * 100}%`, top: 80, translate: '-50% 0', fontFamily: SANS, fontSize: 24, color: C.ink, whiteSpace: 'nowrap', opacity: prog(f, notEnough - 6, 10)}}>
              长期教学需要的水平
            </div>
          </div>
          <Reveal at={notEnough} scale={1.2} y={0}>
            <div style={{marginTop: 60, display: 'inline-block', fontFamily: SERIF, fontWeight: 900, fontSize: 64, color: '#fff', background: C.wine, padding: '8px 26px', borderRadius: 16, rotate: '-2deg'}}>
              6.5 分不够
            </div>
          </Reveal>
        </At>
        <At x={560} y={640}>
          <div style={{display: 'flex', gap: 16}}>
            {['大量时间', '精力', '英语水平', '市场认可'].map((t, i) => (
              <Reveal key={t} at={cost + [0, 12, 40, 70][i]} y={20}>
                <Chip size={30} tone="ghost">重新投入 · {t}</Chip>
              </Reveal>
            ))}
          </div>
        </At>
      </div>
    </AbsoluteFill>
  );
};
