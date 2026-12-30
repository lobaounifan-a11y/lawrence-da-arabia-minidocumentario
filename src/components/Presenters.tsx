import React from 'react';
import { Img, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import ENV from '../envelopes.json';
import { C, F } from '../theme';
import { f, prog, TIMELINE } from '../lib/time';
const E = ENV as Record<string, number[]>;
export const SPK = {
  lobao: { name: 'PROFESSOR LOBÃO', img: 'img/lobao.png', color: C.ciano, side: 'left' as const },
  rocha: { name: 'PROFESSOR ROCHA', img: 'img/rocha.png', color: C.ouro, side: 'right' as const },
};
/** Returns {line, amp} for the speaker active at global frame */
export const activeLine = (fr: number) => {
  for (const s of TIMELINE.scenes) for (const l of s.lines) {
    const a = f(l.start), b = f(l.start + l.dur);
    if (fr >= a && fr < b) { const env = E[l.file] || []; return { l, s, amp: env[fr - a] ?? 0 }; }
  }
  return null;
};
/** Avatar drawn from the original artwork — only rigid transforms (no facial deformation) */
export const Avatar: React.FC<{ who: 'lobao' | 'rocha'; h: number; amp?: number; active?: boolean; glow?: boolean }> = ({ who, h, amp = 0, active = true, glow = true }) => {
  const fr = useCurrentFrame(); const k = SPK[who];
  const bob = Math.sin(fr / 22 + (who === 'lobao' ? 0 : 2)) * 3;
  return (
    <div style={{ position: 'relative', height: h, width: h * 0.93 }}>
      {glow && <div style={{ position: 'absolute', left: '50%', top: '42%', width: h * 0.95, height: h * 0.95, transform: `translate(-50%,-50%) scale(${1 + amp * 0.08})`, borderRadius: '50%', background: `radial-gradient(circle, ${k.color}${active ? 'aa' : '33'} 0%, ${k.color}00 68%)` }} />}
      <Img src={staticFile(k.img)} style={{ position: 'absolute', bottom: 0, left: '50%', height: h, transform: `translateX(-50%) translateY(${bob - amp * 7}px) scale(${1 + amp * 0.018}) rotate(${Math.sin(fr / 9) * amp * 0.9}deg)`, transformOrigin: '50% 100%', filter: active ? 'drop-shadow(0 10px 18px rgba(0,0,0,0.6))' : 'brightness(0.55) saturate(0.6) drop-shadow(0 8px 14px rgba(0,0,0,0.5))' }} />
    </div>
  );
};
const Bars: React.FC<{ amp: number; color: string }> = ({ amp, color }) => {
  const fr = useCurrentFrame();
  return <div style={{ display: 'flex', gap: 3, alignItems: 'flex-end', height: 22 }}>{[0, 1, 2, 3, 4].map((i) => <div key={i} style={{ width: 4, background: color, height: 4 + amp * 18 * (0.5 + 0.5 * Math.abs(Math.sin(fr / 3 + i * 1.7))) }} />)}</div>;
};
/** Dialogue overlay: both presenters of the current scene in the lower corners, active one highlighted */
export const PresenterLayer: React.FC<{ hidden?: string[] }> = ({ hidden = [] }) => {
  const fr = useCurrentFrame(); const { fps } = useVideoConfig();
  const sc = TIMELINE.scenes.find((s) => fr >= f(s.start) && fr < f(s.start + s.dur));
  if (!sc || hidden.includes(sc.id) || sc.lines.length === 0) return null;
  const act = activeLine(fr);
  const speakers = Array.from(new Set(sc.lines.map((l) => l.speaker)));
  const s0 = f(sc.start), s1 = f(sc.start + sc.dur);
  return (
    <>
      {(['lobao', 'rocha'] as const).filter((w) => speakers.includes(w)).map((who) => {
        const k = SPK[who]; const first = f(sc.lines.find((l) => l.speaker === who)!.start);
        const isAct = act?.l.speaker === who; const amp = isAct ? act!.amp : 0;
        const enter = spring({ frame: fr - (first - 14), fps, config: { damping: 16, mass: 0.8 } });
        const leave = prog(fr, s1 - 14, s1);
        const actP = isAct ? 1 : 0;
        const h = 270;
        const x = k.side === 'left' ? 20 : 1920 - 20 - h * 0.93;
        const lineStart = isAct ? f(act!.l.start) : 0;
        const lt = isAct ? Math.min(prog(fr, lineStart, lineStart + 12), 1 - prog(fr, lineStart + 110, lineStart + 125)) : 0;
        const showLT = isAct && sc.lines.findIndex((l) => l === act!.l) === sc.lines.findIndex((l) => l.speaker === who);
        return (
          <div key={who} style={{ position: 'absolute', left: x, bottom: 0, opacity: enter * (1 - leave), transform: `translateY(${(1 - enter) * 160 + leave * 120}px) scale(${isAct ? 1 : 0.82})`, transformOrigin: k.side === 'left' ? 'left bottom' : 'right bottom', transition: 'none' }}>
            <Avatar who={who} h={h} amp={amp} active={isAct || speakers.length === 1} />
            {showLT && lt > 0 && (
              <div style={{ position: 'absolute', bottom: h + 6, [k.side === 'left' ? 'left' : 'right']: 10, opacity: lt, transform: `translateX(${(k.side === 'left' ? -1 : 1) * (1 - lt) * 40}px)`, whiteSpace: 'nowrap' } as any}>
                <div style={{ background: 'rgba(8,10,14,0.88)', borderLeft: k.side === 'left' ? `6px solid ${k.color}` : undefined, borderRight: k.side === 'right' ? `6px solid ${k.color}` : undefined, padding: '8px 18px', display: 'flex', alignItems: 'center', gap: 14 }}>
                  <div><div style={{ fontFamily: F.letter, fontSize: 30, color: '#fff', letterSpacing: 3 }}>{k.name}</div><div style={{ fontFamily: F.texto, fontSize: 16, color: k.color, letterSpacing: 2 }}>MAIS GEO · GEOGRAFIA</div></div>
                  <Bars amp={amp} color={k.color} />
                </div>
              </div>
            )}
          </div>
        );
      })}
    </>
  );
};
/** Dynamic subtitles with word highlight */
export const Subtitles: React.FC<{ hidden?: string[] }> = ({ hidden = [] }) => {
  const fr = useCurrentFrame(); const t = fr / 30;
  const sc = TIMELINE.scenes.find((s) => t >= s.start && t < s.start + s.dur);
  if (sc && hidden.includes(sc.id)) return null;
  const cue = TIMELINE.subs.find((c: any) => t >= c.start - 0.05 && t < c.end + 0.25);
  if (!cue) return null;
  const k = SPK[cue.speaker as 'lobao' | 'rocha'];
  const p = prog(fr, f(cue.start) - 2, f(cue.start) + 5);
  return (
    <div style={{ position: 'absolute', left: 330, right: 330, bottom: 34, display: 'flex', justifyContent: 'center', opacity: p }}>
      <div style={{ background: 'rgba(6,8,10,0.66)', borderRadius: 10, padding: '10px 24px 12px', maxWidth: 1180, textAlign: 'center', borderBottom: `3px solid ${k.color}` }}>
        <span style={{ fontFamily: F.texto, fontSize: 38, fontWeight: 600, lineHeight: 1.3 }}>
          {cue.words.map(([w, ws]: [string, number], i: number) => {
            const said = t >= ws; const cur = said && (i === cue.words.length - 1 || t < cue.words[i + 1][1]);
            return <span key={i} style={{ color: cur ? C.ouroClaro : said ? '#ffffff' : 'rgba(255,255,255,0.62)' }}>{w}{' '}</span>;
          })}
        </span>
      </div>
    </div>
  );
};
