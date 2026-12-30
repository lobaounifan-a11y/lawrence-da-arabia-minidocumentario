import { Easing, interpolate } from 'remotion';
import TL from '../timeline.json';
import { FPS } from '../theme';
export type Line = { speaker: 'lobao' | 'rocha'; text: string; file: string; start: number; dur: number; words: [string, number, number][] };
export type Scene = { id: string; title: string; start: number; dur: number; lines: Line[] };
export const TIMELINE = TL as unknown as { fps: number; total: number; scenes: Scene[]; subs: any[] };
export const scene = (id: string) => TIMELINE.scenes.find((s) => s.id === id)!;
export const f = (sec: number) => Math.round(sec * FPS);
/** helpers relative to a scene start (frames) */
export const sceneTimer = (id: string) => {
  const s = scene(id);
  const rel = (sec: number) => Math.round((sec - s.start) * FPS);
  return {
    s, dur: f(s.dur),
    L: (i: number) => rel(s.lines[i].start),
    Lend: (i: number) => rel(s.lines[i].start + s.lines[i].dur),
    /** frame when a word (substring, case/accents-insensitive) is spoken in line i */
    W: (i: number, needle: string, nth = 0) => {
      const norm = (x: string) => x.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
      const n = norm(needle); let k = 0;
      for (const [w, t] of s.lines[i].words) { if (norm(w).includes(n)) { if (k === nth) return rel(t); k++; } }
      console.warn('word not found', id, i, needle); return rel(s.lines[i].start);
    },
  };
};
export const ease = Easing.bezier(0.33, 0, 0.15, 1);
export const easeIO = Easing.bezier(0.65, 0, 0.35, 1);
/** 0→1 progress between frames a..b with easing */
export const prog = (fr: number, a: number, b: number, e = ease) => interpolate(fr, [a, b], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e });
/** fade in at a over d, fade out at b over d */
export const inOut = (fr: number, a: number, b: number, d = 12) => Math.min(prog(fr, a, a + d), 1 - prog(fr, b - d, b));
/** keyframe interpolation of numbers / arrays */
export const kf = (fr: number, keys: [number, number | number[]][], e = easeIO): any => {
  if (fr <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) {
    const [a, va] = keys[i], [b, vb] = keys[i + 1];
    if (fr <= b) {
      const p = e((fr - a) / Math.max(1, b - a));
      if (Array.isArray(va)) return (va as number[]).map((v, j) => v + ((vb as number[])[j] - v) * p);
      return (va as number) + ((vb as number) - (va as number)) * p;
    }
  }
  return keys[keys.length - 1][1];
};
export const rand = (seed: number) => { const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); };
