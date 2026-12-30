import React from 'react';
import { useCurrentFrame } from 'remotion';
import { C, F } from '../theme';
import { prog } from '../lib/time';
/** Animated timeline at the top of the frame */
export const TimelineBar: React.FC<{ years: string[]; active: number; at?: number; y?: number; x0?: number; x1?: number; labels?: string[] }> = ({ years, active, at = 0, y = 60, x0 = 380, x1 = 1540, labels = [] }) => {
  const fr = useCurrentFrame(); const p = prog(fr, at, at + 25);
  const pos = (i: number) => x0 + ((x1 - x0) * i) / Math.max(1, years.length - 1);
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: p }}>
      <div style={{ position: 'absolute', left: x0, top: y, width: (x1 - x0) * p, height: 3, background: 'rgba(255,255,255,0.35)' }} />
      <div style={{ position: 'absolute', left: x0, top: y - 1, width: Math.max(0, pos(Math.floor(active)) - x0 + (pos(1) - pos(0)) * (active % 1)), height: 5, background: C.ouro }} />
      {years.map((yv, i) => {
        const on = i <= active; const cur = Math.round(active) === i;
        return (
          <div key={i} style={{ position: 'absolute', left: pos(i), top: y, transform: 'translate(-50%,-50%)', textAlign: 'center' }}>
            <div style={{ width: cur ? 22 : 14, height: cur ? 22 : 14, borderRadius: 11, margin: '0 auto', background: on ? C.ouro : '#555', border: '3px solid #fff', boxShadow: cur ? `0 0 18px ${C.ouro}` : 'none' }} />
            <div style={{ position: 'absolute', top: 24, left: '50%', transform: 'translateX(-50%)', fontFamily: F.letter, fontSize: cur ? 30 : 24, color: on ? '#fff' : '#aaa', whiteSpace: 'nowrap', textShadow: '0 2px 8px #000' }}>{yv}</div>
            {labels[i] && cur && <div style={{ position: 'absolute', top: 60, left: '50%', transform: 'translateX(-50%)', fontFamily: F.texto, fontSize: 18, color: C.ouroClaro, whiteSpace: 'nowrap', textShadow: '0 2px 8px #000' }}>{labels[i]}</div>}
          </div>
        );
      })}
    </div>
  );
};
