import React from 'react';
import { useCurrentFrame } from 'remotion';
import { C, F } from '../theme';
import { prog } from '../lib/time';
// Original stylised profile illustrations (NOT historical photographs) — labelled on screen.
const HEAD = 'M118 330 C 92 262 84 160 136 108 C 170 76 222 80 246 116 C 256 132 258 150 258 164 C 266 178 276 196 278 204 C 279 210 270 212 262 214 C 264 222 262 226 258 230 C 262 236 260 244 256 250 C 258 262 250 272 238 276 C 228 279 220 280 214 284 L 212 330 Z';
type Kind = 'lawrence' | 'faisal' | 'sykes' | 'picot' | 'hussein' | 'mcmahon' | 'balfour';
const Bust: React.FC<{ kind: Kind; ink: string; rim: string }> = ({ kind, ink, rim }) => {
  const arab = kind === 'lawrence' || kind === 'faisal' || kind === 'hussein';
  return (
    <g>
      {/* shoulders */}
      <path d="M20 420 C 30 350 80 322 140 316 L 230 316 C 300 324 330 360 340 420 Z" fill={ink} />
      <path d={HEAD} fill={ink} />
      {arab && <>
        <path d="M96 340 C 70 250 80 130 140 92 C 190 62 250 80 266 130 C 270 150 262 160 258 164 C 250 140 236 118 212 112 C 168 106 140 140 132 200 C 126 250 140 300 170 330 Z" fill={kind === 'faisal' ? '#e8e0cc' : '#f1ead8'} opacity={0.96} />
        <path d="M100 344 C 90 380 70 400 40 420 L 150 420 C 140 390 135 365 150 336 Z" fill={kind === 'faisal' ? '#e8e0cc' : '#f1ead8'} opacity={0.96} />
        <path d="M138 104 C 180 88 232 96 262 128" stroke="#1a1410" strokeWidth={9} fill="none" />
        <path d="M134 118 C 176 102 230 108 260 140" stroke="#1a1410" strokeWidth={8} fill="none" />
      </>}
      {(kind === 'faisal' || kind === 'hussein') && <path d="M214 284 C 232 284 252 270 258 250 C 262 262 258 290 236 304 C 222 312 208 306 206 296 Z" fill={ink} />}
      {kind === 'hussein' && <path d="M214 290 C 240 300 258 290 262 262 C 268 300 250 330 216 330 Z" fill="#d9d4c6" opacity={0.85} />}
      {(kind === 'sykes' || kind === 'picot' || kind === 'mcmahon') && <path d="M244 214 C 256 216 272 222 278 230 C 268 230 256 228 244 224 Z" fill={ink} stroke={rim} strokeWidth={1} />}
      {!arab && <>
        <path d="M150 316 L 200 360 L 232 316 Z" fill="#efe8d8" />
        <path d="M200 360 L 160 420 M200 360 L 246 420" stroke={rim} strokeWidth={2} opacity={0.5} />
        {kind === 'picot' && <path d="M186 330 L 214 344 L 186 358 Z M214 344 L 242 330 L 242 358 Z" fill="#1a1410" />}
        <path d="M136 112 C 160 82 220 76 250 112" stroke={rim} strokeWidth={3} fill="none" opacity={0.4} />
      </>}
      {/* rim light */}
      <path d="M246 116 C 256 132 258 150 258 164 C 266 178 276 196 278 204" stroke={rim} strokeWidth={3} fill="none" opacity={0.85} />
      <path d="M262 214 C 264 222 262 226 258 230 C 262 236 260 244 256 250" stroke={rim} strokeWidth={2.5} fill="none" opacity={0.7} />
    </g>
  );
};
export const Portrait: React.FC<{ kind: Kind; name: string; sub?: string; at: number; out?: number; x: number; y: number; scale?: number; tag?: string; tagColor?: string; rot?: number }> = ({ kind, name, sub, at, out = 99999, x, y, scale = 1, tag = 'HISTÓRIA', tagColor = C.ouro, rot = -2 }) => {
  const fr = useCurrentFrame();
  if (fr < at || fr > out + 20) return null;
  const p = prog(fr, at, at + 22); const po = prog(fr, out, out + 18);
  const drift = (fr - at) * 0.04;
  return (
    <div style={{ position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${scale * (0.9 + 0.1 * p)}) rotate(${rot + (1 - p) * 6}deg) translateY(${-drift}px)`, opacity: p * (1 - po) }}>
      <div style={{ width: 360, background: '#efe3c6', padding: '16px 16px 14px', boxShadow: '0 18px 40px rgba(0,0,0,0.6)', position: 'relative' }}>
        <svg width={328} height={380} viewBox="0 0 360 420" style={{ display: 'block' }}>
          <defs><radialGradient id={`pbg-${kind}`} cx="60%" cy="35%" r="75%"><stop offset="0" stopColor="#c9a46a" /><stop offset="1" stopColor="#4a3220" /></radialGradient></defs>
          <rect width={360} height={420} fill={`url(#pbg-${kind})`} />
          <g opacity={0.12}>{Array.from({ length: 70 }).map((_, i) => <line key={i} x1={0} y1={i * 6} x2={360} y2={i * 6} stroke="#000" strokeWidth={1} />)}</g>
          <Bust kind={kind} ink="#1f150d" rim="#ffd79a" />
        </svg>
        <div style={{ fontFamily: F.titulo, fontWeight: 700, fontSize: 30, color: C.tinta, marginTop: 10, letterSpacing: 1 }}>{name}</div>
        {sub && <div style={{ fontFamily: F.texto, fontSize: 17, color: '#5a4630', marginTop: 2 }}>{sub}</div>}
        <div style={{ position: 'absolute', top: 26, left: 26, background: tagColor, color: '#111', fontFamily: F.letter, fontSize: 18, padding: '2px 10px', letterSpacing: 2 }}>{tag}</div>
        <div style={{ position: 'absolute', top: 360, right: 26, color: '#f3e6c8', fontFamily: F.texto, fontSize: 13, opacity: 0.9, background: 'rgba(0,0,0,0.45)', padding: '2px 8px' }}>ilustração — não é fotografia</div>
      </div>
    </div>
  );
};
