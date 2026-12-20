// 广告, 游戏与反馈, 向内, 结尾
import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {CalendarDays, Clock, FileText, Heart, ThumbsUp} from 'lucide-react';
import {C, SANS, SERIF, shadow} from '../theme';
import {kw} from '../timeline';
import {At, Card, Chip, EASE_IO, FocusBox, Label, Marker, Reveal, Title, TypeLine, lerp, prog} from '../components/anim';
import {Arcs, ChapterTag} from '../components/layout';
import {Hexa, type Cue} from './Part1';

// ------------------------------------------------------------ 接广告
export const Ads: React.FC<{cue: Cue}> = ({cue}) => {
  const f = useCurrentFrame();
  const joyless = cue(442.07);
  const gray = prog(f, joyless, 30);
  const docs = new Array(7).fill(0);
  return (
    <AbsoluteFill>
      <ChapterTag no="05" name="向外 · 反馈" />
      <div style={{filter: `grayscale(${gray})`, opacity: 1 - gray * 0.35}}>
        <At x={150} y={180} w={760}>
          <Reveal at={cue(426.29)}>
            <Label>账号做起来之后</Label>
            <Title size={60} style={{marginTop: 10}}>
              很多广告商找我<span style={{color: C.wine}}>接广</span>
            </Title>
          </Reveal>
          <Reveal at={cue(429.25)} style={{marginTop: 30}}>
            <div style={{fontFamily: SERIF, fontSize: 38, color: C.sub}}>
              但只有广告商务，并不是<Marker at={cue(kw('长久之计', 431))}>长久之计</Marker>
            </div>
          </Reveal>
        </At>
        <At x={150} y={520}>
          <div style={{display: 'flex', flexDirection: 'column', gap: 18}}>
            <Reveal at={cue(432.99)} x={-20} y={0}>
              <Chip size={30} tone="ghost">
                <FileText size={30} />
                按照别人的脚本制作
              </Chip>
            </Reveal>
            <Reveal at={cue(435.03)} x={-20} y={0}>
              <Chip size={30} tone="ghost">没有自己创作的过程</Chip>
            </Reveal>
            <Reveal at={cue(436.89)} x={-20} y={0}>
              <Chip size={30} tone="soft">
                <Clock size={30} color={C.wine} />
                半个月 · 探讨修改一个产品广告
              </Chip>
            </Reveal>
          </div>
        </At>
        {/* stack of revisions */}
        {docs.map((_, i) => {
          const at = cue(432.99) + i * 9;
          const p = prog(f, at, 16);
          return (
            <div key={i} style={{position: 'absolute', left: 1180 + i * 14, top: 230 + i * 26, opacity: p, rotate: `${(i % 2 ? 1 : -1) * (2 + i)}deg`, translate: `0 ${(1 - p) * -40}px`}}>
              <Card style={{width: 380, height: 300, padding: 30, borderRadius: 16}}>
                <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: SANS, fontSize: 22, color: C.sub}}>
                  <span>广告脚本</span>
                  <span style={{color: C.wine, fontWeight: 700}}>v{i + 1}</span>
                </div>
                {[0, 1, 2, 3, 4].map((k) => (
                  <div key={k} style={{height: 12, borderRadius: 6, background: k === 2 && i > 0 ? 'rgba(140,53,83,0.35)' : C.line, width: `${90 - k * 12}%`, marginTop: 24}} />
                ))}
                {i > 0 ? (
                  <div style={{position: 'absolute', right: 24, bottom: 24, fontFamily: SANS, fontWeight: 700, fontSize: 22, color: C.wine, border: `2px solid ${C.wine}`, padding: '2px 10px', borderRadius: 8, rotate: '-8deg'}}>
                    需修改
                  </div>
                ) : null}
              </Card>
            </div>
          );
        })}
      </div>
      <At x={1060} y={790} center>
        <Reveal at={joyless}>
          <Title size={58} style={{whiteSpace: 'nowrap'}}>
            体会不到<span style={{color: C.wine}}>创作的快乐</span>
          </Title>
        </Reveal>
      </At>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 做游戏 · 弹幕反馈
export const Game: React.FC<{cue: Cue}> = ({cue}) => {
  const f = useCurrentFrame();
  const post = cue(450.19);
  const danmaku = cue(455.25);
  const proud = cue(463.11);
  const enough = cue(468.85);
  const v = (a: number, b: number) => prog(f, a, 14) * (1 - prog(f, b - 6, 12));
  const dm = [
    {t: '我全家都爱玩这个游戏', at: cue(kw('全家', 457)), y: 250, big: true},
    {t: '真的有帮助', at: cue(460.63), y: 360, big: true},
    {t: '真的记住了', at: cue(461.59), y: 470, big: true},
    {t: '弹幕反馈还可以', at: danmaku, y: 580},
    {t: '真的有帮助', at: cue(460.63) + 12, y: 660},
    {t: '真的记住了', at: cue(461.59) + 16, y: 300},
  ];
  return (
    <AbsoluteFill>
      <ChapterTag no="05" name="向外 · 反馈" />
      {/* comment + post */}
      <div style={{opacity: v(0, danmaku)}}>
        <At x={150} y={190}>
          <Reveal at={cue(444.77)} x={-30} y={0}>
            <Card style={{padding: '26px 34px', width: 640, borderRadius: '28px 28px 28px 6px'}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 12, fontFamily: SANS, fontSize: 22, color: C.sub}}>
                <ThumbsUp size={24} color={C.wine} /> 高赞评论
              </div>
              <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 38, color: C.ink, marginTop: 12}}>
                建议我去<Marker at={cue(kw('游戏', 446))}>做游戏</Marker>
              </div>
            </Card>
          </Reveal>
        </At>
        <At x={150} y={430}>
          <Reveal at={cue(447.55)} y={20}>
            <Chip size={32}>
              <CalendarDays size={32} color={C.wine} />
              趁着考研将至
            </Chip>
          </Reveal>
        </At>
        <At x={150} y={540} w={700}>
          <Reveal at={cue(451.53)} y={20}>
            <div style={{fontFamily: SERIF, fontSize: 44, color: C.ink}}>
              吸引了一波<span style={{color: C.wine, fontWeight: 700}}>考研的学生</span>
            </div>
          </Reveal>
        </At>
        {/* the actual game video tile, cropped from her Douyin page */}
        <div style={{position: 'absolute', left: 1020, top: 150, opacity: prog(f, post, 18), translate: `${(1 - prog(f, post, 24)) * 60}px 0`}}>
          <div style={{width: 400, height: 560, borderRadius: 26, overflow: 'hidden', boxShadow: shadow, position: 'relative', border: '6px solid #fff'}}>
            <Img src={staticFile('img/douyin_grid.png')} style={{position: 'absolute', width: 1360, left: -500, top: -950, rotate: '-1.4deg'}} />
          </div>
          <div style={{position: 'absolute', right: -24, bottom: 40}}>
            <Chip size={26} tone="wine" style={{boxShadow: shadow}}>生化游戏 · 考研复习</Chip>
          </div>
        </div>
      </div>
      {/* danmaku */}
      <div style={{opacity: v(danmaku, proud)}}>
        <At x={150} y={170}>
          <Label>弹幕和粉丝群里的反馈</Label>
        </At>
        {dm.map((d, i) => {
          const x = interpolate(f, [d.at, d.at + 150], [1700, 120 + (i % 3) * 60], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE_IO});
          const p = prog(f, d.at, 10);
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: x,
                top: d.y,
                opacity: p * (d.big ? 1 : 0.55),
                fontFamily: SANS,
                fontWeight: d.big ? 700 : 500,
                fontSize: d.big ? 54 : 34,
                color: d.big ? C.ink : C.sub,
                background: d.big ? 'rgba(255,253,251,0.9)' : undefined,
                padding: d.big ? '10px 28px' : 0,
                borderRadius: 999,
                boxShadow: d.big ? shadow : undefined,
                whiteSpace: 'nowrap',
                display: 'flex',
                alignItems: 'center',
                gap: 12,
              }}
            >
              {d.big ? <Heart size={36} color={C.wine} fill={C.wine} /> : null}
              {d.t}
            </div>
          );
        })}
      </div>
      {/* proud + private message evidence */}
      <div style={{opacity: prog(f, proud, 14)}}>
        <At x={150} y={200} w={700}>
          <Reveal at={proud}>
            <Label>这个时候带给我的</Label>
            <Title size={96} style={{color: C.wine, marginTop: 10}}>成就感</Title>
          </Reveal>
          <Reveal at={cue(465.31)} style={{marginTop: 20}}>
            <div style={{fontFamily: SERIF, fontSize: 40, color: C.ink}}>更加坚定了做这件事的<Marker at={cue(kw('决心', 466))}>决心</Marker></div>
          </Reveal>
          <Reveal at={enough} style={{marginTop: 60}}>
            <Chip tone="dark" size={32}>外部的反馈，已经足够</Chip>
          </Reveal>
        </At>
        <div style={{position: 'absolute', left: 980, top: 170, opacity: prog(f, proud + 8, 18), rotate: `${lerp(prog(f, proud + 8, 24), 4, 1)}deg`}}>
          <Img src={staticFile('img/chat.png')} style={{width: 560, borderRadius: 22, boxShadow: shadow, clipPath: 'inset(1% 1% 2% 3% round 22px)'}} />
          <div style={{position: 'absolute', left: -10, top: -50, fontFamily: SANS, fontSize: 22, color: C.sub}}>与粉丝的私信交流</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 向内
export const Inward: React.FC<{cue: Cue}> = ({cue}) => {
  const f = useCurrentFrame();
  const at = cue(471.52);
  const inP = prog(f, cue(472.2), 60, EASE_IO);
  return (
    <AbsoluteFill>
      <ChapterTag no="06" name="向内" />
      <At x={150} y={200} w={720}>
        <Reveal at={at}>
          <Label>接下来</Label>
          <Title size={64} style={{marginTop: 10}}>
            我会<span style={{color: C.wine}}>向内</span>寻求
          </Title>
          <Title size={64}>做这件事的意愿</Title>
        </Reveal>
        <Reveal at={cue(475.3)} style={{marginTop: 40}}>
          <div style={{fontFamily: SERIF, fontSize: 38, color: C.sub, lineHeight: 1.6}}>
            弄清楚究竟是什么，
            <br />
            让我<Marker at={cue(kw('发自内心', 478))}>发自内心</Marker>地愿意投入
          </div>
        </Reveal>
        <Reveal at={cue(481.78)} style={{marginTop: 36}}>
          <Chip size={30}>然后，慢慢入门</Chip>
        </Reveal>
      </At>
      {/* outer feedback rings collapse inward to a core */}
      <div style={{position: 'absolute', left: 1240, top: 490}}>
        {[0, 1, 2, 3].map((i) => {
          const r = lerp(inP, 460 - i * 80, 120 + i * 12);
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                width: r,
                height: r,
                translate: '-50% -50%',
                borderRadius: '50%',
                border: `2px ${i % 2 ? 'dashed' : 'solid'} ${C.rose}`,
                opacity: (0.7 - i * 0.12) * prog(f, at, 20),
                rotate: `${f * (i % 2 ? 0.4 : -0.3)}deg`,
              }}
            />
          );
        })}
        <div
          style={{
            position: 'absolute',
            width: 110,
            height: 110,
            translate: '-50% -50%',
            borderRadius: '50%',
            background: `radial-gradient(circle, ${C.wine} 0%, ${C.wineDeep} 100%)`,
            boxShadow: `0 0 ${60 * inP}px rgba(140,53,83,0.5)`,
            scale: String(0.7 + inP * 0.3 + Math.sin(f / 14) * 0.03),
            opacity: prog(f, at + 10, 20),
          }}
        />
        <div style={{position: 'absolute', translate: '-50% -50%', top: 120, fontFamily: SANS, fontSize: 24, color: C.sub, letterSpacing: '0.3em', opacity: inP, whiteSpace: 'nowrap'}}>
          外部反馈 → 内在意愿
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 回扣开头：寻找自己
export const Callback: React.FC<{cue: Cue}> = ({cue}) => {
  const f = useCurrentFrame();
  const walk = (f / 30) * 40;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 640, height: 2, background: C.line}} />
      <div style={{position: 'absolute', left: 520 + walk, top: 560, translate: '-50% -50%', rotate: `${Math.sin(f / 6) * 6}deg`}}>
        <Reveal at={cue(486.24)} scale={0.6}>
          <Hexa size={130} face blink={(f % 80) < 4 ? 0.15 : 1} fill="rgba(194,155,95,0.12)" />
        </Reveal>
      </div>
      <At x={960} y={330} center>
        <div style={{textAlign: 'center', whiteSpace: 'nowrap'}}>
          <TypeLine text="在生物化学的世界里，" at={cue(484.62)} style={{fontFamily: SERIF, fontSize: 46, color: C.sub}} />
          <TypeLine text="葡萄糖在寻找自己" at={cue(486.24)} highlight={['葡萄糖']} hiColor={C.gold} style={{fontFamily: SERIF, fontWeight: 700, fontSize: 76, color: C.ink, marginTop: 10}} />
        </div>
      </At>
      <At x={960} y={760} center>
        <div style={{textAlign: 'center', whiteSpace: 'nowrap'}}>
          <TypeLine text="而故事之外的我，也在寻找自己。" at={cue(487.82)} highlight={['寻找自己']} perChar={1.8} style={{fontFamily: SERIF, fontWeight: 700, fontSize: 56, color: C.ink}} />
        </div>
      </At>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ 有限的生命
export const Ending: React.FC<{cue: Cue}> = ({cue}) => {
  const f = useCurrentFrame();
  const know = cue(494.16);
  const life = cue(495.96);
  const lp = prog(f, life, 90, EASE_IO);
  return (
    <AbsoluteFill>
      <At x={960} y={420} center>
        <div style={{textAlign: 'center', whiteSpace: 'nowrap'}}>
          <Reveal at={cue(491.78)}>
            <div style={{fontFamily: SERIF, fontSize: 46, color: C.faint}}>我依然不知道未来会怎么样</div>
          </Reveal>
          <Reveal at={know} style={{marginTop: 30}}>
            <div style={{fontFamily: SERIF, fontSize: 46, color: C.sub}}>但我已经开始知道——</div>
          </Reveal>
          <Reveal at={life} style={{marginTop: 30}}>
            <Title size={72}>
              愿意将<span style={{color: C.wine}}>有限的生命</span>
            </Title>
            <Title size={72}>投入到什么样的事情当中</Title>
          </Reveal>
        </div>
      </At>
      <div style={{position: 'absolute', left: 960 - 400, top: 760, width: 800, height: 3, background: C.line, borderRadius: 3}}>
        <div style={{width: `${lp * 100}%`, height: '100%', background: C.wine, borderRadius: 3}} />
        <div style={{position: 'absolute', left: `${lp * 100}%`, top: 1, translate: '-50% -50%', width: 16, height: 16, borderRadius: 16, background: C.wine, opacity: prog(f, life, 10), boxShadow: '0 0 20px rgba(140,53,83,0.6)'}} />
      </div>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------ Outro
export const Outro: React.FC<{cue: Cue; dur: number}> = ({cue, dur}) => {
  const f = useCurrentFrame();
  const draw = prog(f, 0, 60, EASE_IO);
  const end = prog(f, cue(507.66), 20);
  const fadeOut = interpolate(f, [dur - 20, dur], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{opacity: fadeOut}}>
      <div style={{position: 'absolute', left: 960, top: 470, translate: '-50% -50%'}}>
        <Arcs size={760} draw={draw} opacity={0.35} rotate={f * 0.2} />
      </div>
      <At x={960} y={360} center>
        <div style={{textAlign: 'center', whiteSpace: 'nowrap'}}>
          <Reveal at={cue(501.06)}>
            <Label>感谢收听 · 今晚的分享就到这里</Label>
          </Reveal>
          <Reveal at={cue(504.16)} style={{marginTop: 24}}>
            <div style={{fontFamily: SERIF, fontSize: 44, color: C.sub}}>未来的路，我们还会一起走</div>
          </Reveal>
        </div>
      </At>
      <At x={960} y={560} center>
        <div style={{opacity: end, scale: String(lerp(end, 0.96, 1)), textAlign: 'center', whiteSpace: 'nowrap'}}>
          <Title size={96}>
            愿我们<span style={{color: C.wine}}>各自生长</span>
          </Title>
          <Title size={64} style={{marginTop: 12, letterSpacing: '0.4em'}}>一路同行</Title>
        </div>
      </At>
      <At x={960} y={800} center>
        <Reveal at={cue(509.78) + 20}>
          <div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 30, color: C.wine, letterSpacing: '0.4em', whiteSpace: 'nowrap'}}>从心 · 重新认识自己</div>
        </Reveal>
      </At>
    </AbsoluteFill>
  );
};

export {FocusBox};
