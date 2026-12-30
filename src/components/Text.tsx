import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { C, F } from '../theme';
import { ease, prog } from '../lib/time';
const BARS = [C.vermelho, C.ouro, C.verde, C.ciano];
/** Kinetic lettering: four-colour bar wipe (Mais Geo palette) then text mask reveal */
export const Lettering: React.FC<{ text: string; at: number; out?: number; x: number; y: number; size?: number; color?: string; font?: string; align?: 'left' | 'center' | 'right'; sub?: string; bg?: string; spacing?: number; weight?: number }> = ({ text, at, out = 99999, x, y, size = 64, color = '#fff', font = F.letter, align = 'left', sub, bg, spacing = 4, weight = 700 }) => {
  const fr = useCurrentFrame();
  if (fr < at || fr > out + 20) return null;
  const pBar = prog(fr, at, at + 14); const pTxt = prog(fr, at + 8, at + 24); const pOut = prog(fr, out, out + 16);
  const tx = align === 'center' ? '-50%' : align === 'right' ? '-100%' : '0';
  const scale = interpolate(fr - at, [0, 90], [1.0, 1.03], { extrapolateRight: 'clamp' });
  return (
    <div style={{ position: 'absolute', left: x, top: y, transform: `translate(${tx}, 0) scale(${scale})`, transformOrigin: align, opacity: 1 - pOut }}>
      <div style={{ position: 'relative', overflow: 'hidden', padding: bg ? '6px 22px' : '0 4px' }}>
        {bg && <div style={{ position: 'absolute', inset: 0, background: bg, transform: `scaleX(${pBar})`, transformOrigin: 'left' }} />}
        {!bg && <div style={{ position: 'absolute', left: 0, bottom: 0, height: 5, width: '100%', display: 'flex', transform: `scaleX(${pBar})`, transformOrigin: align === 'right' ? 'right' : 'left' }}>
          {BARS.map((c) => <div key={c} style={{ flex: 1, background: c }} />)}
        </div>}
        <div style={{ position: 'relative', fontFamily: font, fontWeight: weight, fontSize: size, color, letterSpacing: spacing, lineHeight: 1.1, whiteSpace: 'nowrap', transform: `translateY(${(1 - pTxt) * 100}%)`, textShadow: bg ? 'none' : '0 4px 18px rgba(0,0,0,0.6)', paddingBottom: bg ? 0 : 10 }}>{text}</div>
      </div>
      {sub && <div style={{ fontFamily: F.texto, fontSize: size * 0.36, color, opacity: prog(fr, at + 18, at + 34) * 0.9, marginTop: 8, letterSpacing: 1, textAlign: align, textShadow: '0 2px 10px rgba(0,0,0,0.7)', padding: '0 4px' }}>{sub}</div>}
    </div>
  );
};
/** Typewriter text */
export const TypeText: React.FC<{ text: string; at: number; cps?: number; style?: React.CSSProperties; cursor?: boolean }> = ({ text, at, cps = 22, style, cursor = true }) => {
  const fr = useCurrentFrame();
  const n = Math.max(0, Math.floor(((fr - at) / 30) * cps));
  const done = n >= text.length;
  return <span style={style}>{text.slice(0, n)}{cursor && !done && fr >= at && <span style={{ opacity: Math.floor(fr / 8) % 2 ? 1 : 0.2 }}>▌</span>}</span>;
};
/** Year chip in Mais Geo style */
export const YearChip: React.FC<{ year: string; at: number; out?: number; x: number; y: number; label?: string; color?: string; size?: number }> = ({ year, at, out = 99999, x, y, label, color = C.ouro, size = 92 }) => {
  const fr = useCurrentFrame();
  if (fr < at || fr > out + 15) return null;
  const p = prog(fr, at, at + 18); const po = prog(fr, out, out + 15);
  return (
    <div style={{ position: 'absolute', left: x, top: y, opacity: p * (1 - po), transform: `scale(${0.85 + 0.15 * p})`, transformOrigin: 'left top' }}>
      <div style={{ fontFamily: F.titulo, fontWeight: 900, fontSize: size, color, lineHeight: 1, textShadow: '0 4px 24px rgba(0,0,0,0.7)', letterSpacing: 4 }}>{year}</div>
      {label && <div style={{ fontFamily: F.letter, fontSize: size * 0.28, color: '#fff', letterSpacing: 3, marginTop: 4, textShadow: '0 2px 10px rgba(0,0,0,0.8)' }}>{label}</div>}
    </div>
  );
};
/** Stamp (CONFIDENCIAL) */
export const Stamp: React.FC<{ at: number; x: number; y: number; text?: string; rot?: number; size?: number }> = ({ at, x, y, text = 'CONFIDENCIAL', rot = -12, size = 84 }) => {
  const fr = useCurrentFrame();
  if (fr < at) return null;
  const p = prog(fr, at, at + 7, (t) => t * t);
  const sc = 2.4 - 1.4 * p; const shake = fr < at + 12 ? Math.sin(fr * 3) * (1 - p) * 4 : 0;
  return (
    <div style={{ position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot + shake}deg) scale(${sc})`, opacity: Math.min(1, p * 1.3) * 0.88 }}>
      <div style={{ border: `8px solid ${C.vermelho}`, borderRadius: 10, padding: '6px 30px', fontFamily: F.doc, fontSize: size, color: C.vermelho, letterSpacing: 8, boxShadow: `inset 0 0 0 4px rgba(200,35,27,0.35)`, mixBlendMode: 'multiply', filter: 'url(#stampRough)' }}>{text}</div>
      <svg width={0} height={0}><filter id="stampRough"><feTurbulence baseFrequency="0.9" numOctaves={1} seed={4} result="n" /><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.2 1.4" result="m" /><feComposite in="SourceGraphic" in2="m" operator="in" /></filter></svg>
    </div>
  );
};
export const Caption: React.FC<{ text: string; at?: number; x?: number; y?: number; w?: number; align?: 'left' | 'right' }> = ({ text, at = 0, x = 30, y = 712, w = 440, align = 'right' }) => {
  const fr = useCurrentFrame(); const p = prog(fr, at, at + 20);
  return <div style={{ position: 'absolute', left: align === 'left' ? x : undefined, right: align === 'right' ? x : undefined, top: y, width: w, opacity: p * 0.92, fontFamily: F.texto, fontSize: 16, color: '#f3e6c8', background: 'rgba(10,8,6,0.62)', padding: '8px 14px', borderLeft: `4px solid ${C.ouro}`, lineHeight: 1.35 }}>{text}</div>;
};
