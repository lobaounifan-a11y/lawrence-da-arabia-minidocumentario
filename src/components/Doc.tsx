import React from 'react';
import { staticFile, useCurrentFrame } from 'remotion';
import { C, F } from '../theme';
import { prog } from '../lib/time';
/** Diplomatic document card (typographic reconstruction, labelled) */
export const DocCard: React.FC<{ at: number; out?: number; x: number; y: number; w?: number; rot?: number; date: string; title: string; lines: string[]; quote?: string; quoteSrc?: string; seal?: string; scale?: number; highlight?: number }> = ({ at, out = 99999, x, y, w = 470, rot = 0, date, title, lines, quote, quoteSrc, seal = C.vermelho, scale = 1, highlight = 0 }) => {
  const fr = useCurrentFrame();
  if (fr < at || fr > out + 20) return null;
  const p = prog(fr, at, at + 20); const po = prog(fr, out, out + 16);
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, transform: `translate(-50%,-50%) translateY(${(1 - p) * 60}px) rotate(${rot}deg) scale(${scale})`, opacity: p * (1 - po) }}>
      <div style={{ backgroundImage: `url(${staticFile('img/tex/papel.jpg')})`, backgroundSize: 'cover', padding: '28px 30px 30px', boxShadow: highlight ? `0 0 0 4px ${C.ouro}, 0 20px 50px rgba(0,0,0,0.6)` : '0 20px 50px rgba(0,0,0,0.6)', position: 'relative', fontFamily: F.doc, color: '#2b2116' }}>
        <div style={{ fontSize: 22, letterSpacing: 2, color: '#6b5236' }}>{date}</div>
        <div style={{ fontFamily: F.serif, fontWeight: 700, fontSize: 34, lineHeight: 1.1, margin: '8px 0 14px', color: '#1d150c' }}>{title}</div>
        {lines.map((l, i) => <div key={i} style={{ fontFamily: F.texto, fontSize: 21, lineHeight: 1.35, marginBottom: 8, opacity: prog(fr, at + 14 + i * 8, at + 30 + i * 8) }}>• {l}</div>)}
        {quote && <div style={{ marginTop: 12, fontFamily: F.serif, fontStyle: 'italic', fontSize: 18, lineHeight: 1.35, color: '#3b2c1c', borderLeft: `3px solid ${C.ouro}`, paddingLeft: 12, opacity: prog(fr, at + 30, at + 50) }}>{quote}<div style={{ fontStyle: 'normal', fontFamily: F.texto, fontSize: 13, marginTop: 4, color: '#6b5236' }}>{quoteSrc}</div></div>}
        <div style={{ position: 'absolute', right: 22, bottom: -24, width: 64, height: 64, borderRadius: 32, background: seal, boxShadow: 'inset 0 0 0 5px rgba(0,0,0,0.2), 0 4px 10px rgba(0,0,0,0.5)' }} />
      </div>
    </div>
  );
};
