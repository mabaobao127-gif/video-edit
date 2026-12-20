// Maps times in the ORIGINAL recording (src seconds) to frames in the edited video.
// All scene cues are written in src seconds so they stay synced with speech after re-cutting.
import tl from './data/timeline.json';

export const FPS = 30;
export const TOTAL_FRAMES = Math.round(tl.total * FPS);
export const MAIN_START = tl.mainStart; // seconds in output where the main talk begins

type Seg = {src: number[]; out: number; kind: string};
const segs = tl.segments as Seg[];
const main = segs.filter((s) => s.kind === 'main');
const cold = segs.filter((s) => s.kind === 'cold');

const mapIn = (list: Seg[], x: number) => {
  for (const s of list) {
    if (x >= s.src[0] - 1e-6 && x <= s.src[1] + 1e-6) return s.out + x - s.src[0];
    if (x < s.src[0]) return s.out; // inside a removed pause: snap to next kept segment
  }
  const last = list[list.length - 1];
  return last.out + last.src[1] - last.src[0];
};

/** src seconds -> output seconds (main talk) */
export const srcToOut = (x: number) => mapIn(main, x);
/** src seconds -> output frame (main talk) */
export const F = (x: number) => Math.round(srcToOut(x) * FPS);
/** src seconds -> output frame (cold open copy) */
export const FC = (x: number) => Math.round(mapIn(cold, x) * FPS);

const chars = tl.chars as [string, number][];
const joined = chars.map((c) => c[0]).join('');
/** src time of the first occurrence of `text` spoken at or after `after` seconds */
export const kw = (text: string, after: number): number => {
  let i = chars.findIndex((c) => c[1] >= after - 0.05);
  if (i < 0) i = 0;
  const idx = joined.indexOf(text, i);
  if (idx < 0) {
    console.warn('kw not found', text, after);
    return after;
  }
  return chars[idx][1];
};

export type Sub = {s: number; e: number; text: string; cold?: boolean};
export const SUBS = tl.subs as Sub[];
