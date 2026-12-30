import React from 'react';
import { useCurrentFrame } from 'remotion';
import { C, F } from '../theme';
import { prog } from '../lib/time';
/** Original graphic referencing the 1962 film (no stills, poster or score used) */
export const FilmCard: React.FC<{ at: number; out?: number; x: number; y: number; scale?: number; oscarsAt?: number }> = ({ at, out = 99999, x, y, scale = 1, oscarsAt }) => {
  const fr = useCurrentFrame();
  if (fr < at || fr > out + 20) return null;
  const p = prog(fr, at, at + 22); const po = prog(fr, out, out + 16); const oa = oscarsAt ?? at + 40;
  const holes = Array.from({ length: 11 });
  return (
    <div style={{ position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${scale}) rotate(${2 - p * 2}deg) translateX(${(1 - p) * 120}px)`, opacity: p * (1 - po) }}>
      <div style={{ width: 560, background: '#0d0d0d', padding: '30px 0', boxShadow: '0 20px 50px rgba(0,0,0,0.7)', position: 'relative' }}>
        {[8, 'calc(100% - 22px)'].map((t, k) => <div key={k} style={{ position: 'absolute', top: t as any, left: 0, right: 0, display: 'flex', justifyContent: 'space-around' }}>{holes.map((_, i) => <div key={i} style={{ width: 26, height: 14, borderRadius: 3, background: '#e9e2cf', opacity: 0.85 }} />)}</div>)}
        <div style={{ margin: '0 22px', height: 300, background: 'linear-gradient(180deg,#f7c26b 0%,#e48a3c 55%,#9c4f22 56%,#6b3418 100%)', position: 'relative', overflow: 'hidden' }}>
          <svg width={516} height={300} style={{ position: 'absolute', inset: 0 }}>
            <circle cx={380} cy={150} r={60} fill="#fff1c8" opacity={0.9} />
            <path d="M0 210 C 120 170 220 190 300 175 C 380 160 450 185 516 170 L 516 300 L 0 300 Z" fill="#7a3b18" />
            <path d="M0 240 C 140 215 260 235 516 215 L 516 300 L 0 300 Z" fill="#4e240f" />
            {[0, 1, 2].map((i) => <g key={i} transform={`translate(${120 + i * 46 + ((fr - at) * 0.5) % 40} ${186 - i * 3})`}><path d="M-12 0 C -10 -18 -4 -26 6 -26 C 12 -26 14 -20 12 -14 L 20 -12 L 18 0 Z" fill="#1c0e06" /><rect x={-6} y={-40} width={10} height={16} rx={4} fill="#1c0e06" /></g>)}
          </svg>
          <div style={{ position: 'absolute', left: 0, right: 0, top: 26, textAlign: 'center', fontFamily: F.titulo, fontWeight: 900, fontSize: 32, color: '#2a1608', letterSpacing: 3, whiteSpace: 'nowrap' }}>LAWRENCE DA ARÁBIA</div>
          <div style={{ position: 'absolute', left: 0, right: 0, top: 76, textAlign: 'center', fontFamily: F.letter, fontSize: 30, color: '#2a1608', letterSpacing: 8 }}>1962</div>
        </div>
      </div>
      <div style={{ background: 'rgba(8,8,10,0.85)', padding: '14px 22px', borderLeft: `6px solid ${C.vermelho}` }}>
        <div style={{ fontFamily: F.letter, fontSize: 22, color: C.vermelho, letterSpacing: 3 }}>CINEMA · DRAMATIZAÇÃO</div>
        <div style={{ fontFamily: F.texto, fontSize: 20, color: '#fff', marginTop: 4 }}>Direção: David Lean · Peter O'Toole como Lawrence</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 10, opacity: prog(fr, oa, oa + 15) }}>
          <div style={{ fontFamily: F.letter, fontSize: 34, color: C.ouroClaro, letterSpacing: 3 }}>7 OSCARS</div>
          {Array.from({ length: 7 }).map((_, i) => <svg key={i} width={24} height={24} viewBox="0 0 24 24" style={{ opacity: prog(fr, oa + i * 4, oa + i * 4 + 8), transform: `scale(${0.6 + 0.4 * prog(fr, oa + i * 4, oa + i * 4 + 8)})` }}><polygon points="12,1 15,9 23,9 17,14 19,22 12,17 5,22 7,14 1,9 9,9" fill={C.ouro} /></svg>)}
        </div>
        <div style={{ fontFamily: F.texto, fontSize: 16, color: '#ccc', marginTop: 4, opacity: prog(fr, oa + 30, oa + 45) }}>incluindo Melhor Filme e Melhor Direção</div>
      </div>
    </div>
  );
};
