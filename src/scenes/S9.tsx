import React from 'react';
import { AbsoluteFill, Img, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { FilmLook, SandParticles, Sfx } from '../components/Film';
import { activeLine, Avatar, SPK } from '../components/Presenters';
import { C, F } from '../theme';
import { f, prog, sceneTimer } from '../lib/time';
export const S9: React.FC = () => {
  const fr = useCurrentFrame(); const { fps } = useVideoConfig(); const T = sceneTimer('s9');
  const g = f(T.s.start) + fr; const act = activeLine(g);
  const tLogo = T.Lend(3) + 6; const out = prog(fr, tLogo - 10, tLogo + 14);
  const tSub = T.W(2, 'inscreva-se'); const tShare = T.W(3, 'Compartilhe');
  const click = spring({ frame: fr - (tSub + 20), fps, config: { damping: 9 } });
  const logoP = spring({ frame: fr - tLogo, fps, config: { damping: 14 } });
  return (
    <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 40%, #1d2a3a 0%, #0a0e14 70%)' }}>
      {[C.vermelho, C.ouro, C.verde, C.ciano].map((c, i) => <div key={c} style={{ position: 'absolute', left: 200 + i * 450, top: -200, width: 260, height: 1500, background: `linear-gradient(180deg, ${c}55, ${c}00 70%)`, transform: `rotate(${-18 + i * 12 + Math.sin(fr / 40 + i) * 3}deg)`, filter: 'blur(30px)' }} />)}
      <SandParticles n={60} wind={2} color="#ffffff" opacity={0.25} />
      {(['lobao', 'rocha'] as const).map((who, i) => {
        const e = spring({ frame: fr - 2 - i * 6, fps, config: { damping: 15 } });
        const isAct = act?.l.speaker === who;
        return (
          <div key={who} style={{ position: 'absolute', bottom: 0, left: i === 0 ? 90 : 1920 - 90 - 560, opacity: e * (1 - out), transform: `translateY(${(1 - e) * 300 + out * 200}px) scale(${isAct ? 1.03 : 0.97})`, transformOrigin: '50% 100%' }}>
            <Avatar who={who} h={600} amp={isAct ? act!.amp : 0} active={isAct || fr > T.Lend(3)} />
            
          </div>
        );
      })}
      <Img src={staticFile('img/logo_maisgeo_claro.png')} style={{ position: 'absolute', left: '50%', top: 70, height: 96, transform: 'translateX(-50%)', opacity: prog(fr, 10, 30) * (1 - out) }} />
      {/* subscribe */}
      {fr > tSub - 5 && <div style={{ position: 'absolute', left: '50%', top: 420, transform: `translateX(-50%) scale(${0.9 + 0.1 * prog(fr, tSub - 5, tSub + 10) - (click > 0.5 && click < 1.2 ? 0.03 : 0)})`, opacity: prog(fr, tSub - 5, tSub + 10) * (1 - out), display: 'flex', alignItems: 'center', gap: 18 }}>
        <div style={{ background: click > 0.5 ? '#3a3a3a' : '#e62117', color: '#fff', fontFamily: F.texto, fontWeight: 800, fontSize: 40, padding: '18px 40px', borderRadius: 12, letterSpacing: 1 }}>{click > 0.5 ? 'INSCRITO ✓' : 'INSCREVA-SE'}</div>
        <svg width={64} height={64} viewBox="0 0 24 24" style={{ transform: `rotate(${Math.sin(fr / 2) * 18 * Math.max(0, 1 - Math.abs(click - 1))}deg)` }}><path d="M12 22a2.5 2.5 0 0 0 2.5-2.5h-5A2.5 2.5 0 0 0 12 22zm7-6V11a7 7 0 0 0-5.5-6.84V3.5a1.5 1.5 0 0 0-3 0v.66A7 7 0 0 0 5 11v5l-2 2v1h18v-1z" fill="#fff" /></svg>
      </div>}
      {fr > tShare - 5 && <div style={{ position: 'absolute', left: '50%', top: 560, transform: 'translateX(-50%)', opacity: prog(fr, tShare - 5, tShare + 10) * (1 - out), display: 'flex', gap: 16, fontFamily: F.letter, fontSize: 34, color: '#fff', letterSpacing: 3 }}>
        <span style={{ background: 'rgba(255,255,255,0.12)', padding: '10px 26px', borderRadius: 40, border: `2px solid ${C.ciano}` }}>↗ COMPARTILHE</span>
        <span style={{ background: 'rgba(255,255,255,0.12)', padding: '10px 26px', borderRadius: 40, border: `2px solid ${C.ouro}`, opacity: prog(fr, tShare + 25, tShare + 40) }}>APRENDA GEOGRAFIA</span>
      </div>}
      {/* final logo */}
      {fr >= tLogo && <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center' }}>
        <div style={{ position: 'relative', width: 1003 * 0.9, height: 324 * 0.9 }}>
          <Img src={staticFile('img/logo_maisgeo_claro.png')} style={{ width: '100%', clipPath: `inset(0 ${100 - 100 * prog(fr, tLogo + 8, tLogo + 30)}% 0 0)` }} />
          <Img src={staticFile('img/logo_circulo.png')} style={{ position: 'absolute', left: 0, top: 0, height: '100%', transform: `rotate(${(1 - logoP) * -270}deg) scale(${logoP})` }} />
        </div>
        <div style={{ fontFamily: F.letter, fontWeight: 500, fontSize: 52, color: '#fff', letterSpacing: 6, marginTop: 40, opacity: prog(fr, tLogo + 30, tLogo + 50) }}>MAIS GEO — <span style={{ color: C.ouroClaro }}>A GEOGRAFIA EXPLICA O MUNDO!</span></div>
      </AbsoluteFill>}
      <FilmLook vignette={0.45} grain={0.6} />
      <Sfx at={2} name="whoosh" vol={0.5} />
      <Sfx at={tSub + 20} name="tique" vol={0.7} />
      <Sfx at={tLogo} name="subida" vol={0.35} />
      <Sfx at={tLogo + 22} name="impacto" vol={0.7} />
    </AbsoluteFill>
  );
};
