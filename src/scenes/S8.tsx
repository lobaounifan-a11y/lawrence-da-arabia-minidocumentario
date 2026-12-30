import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { geoOrthographic, geoPath } from 'd3-geo';
import { Desert } from '../components/Desert';
import { FilmLook, SandParticles, Sfx } from '../components/Film';
import { C, F } from '../theme';
import { GEO } from '../lib/geo';
import { prog, sceneTimer } from '../lib/time';
const proj = geoOrthographic().rotate([-41, -32]).scale(2900).translate([960, 520]);
const path = geoPath(proj);
const BORDERS = path(GEO.countriesRegion);
const Word: React.FC<{ t: string; at: number; x: number; y: number; size?: number; color?: string; font?: string; out?: number }> = ({ t, at, x, y, size = 54, color = '#fff', font = F.titulo, out = 99999 }) => {
  const fr = useCurrentFrame(); if (fr < at) return null;
  const p = prog(fr, at, at + 20); const po = prog(fr, out, out + 20);
  return <div style={{ position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) translateY(${(1 - p) * 30 - (fr - at) * 0.15}px)`, opacity: p * (1 - po), fontFamily: font, fontWeight: 700, fontSize: size, color, letterSpacing: interpolate(p, [0, 1], [24, 6]), textShadow: '0 4px 24px rgba(0,0,0,0.8)', whiteSpace: 'nowrap' }}>{t}</div>;
};
export const S8: React.FC = () => {
  const fr = useCurrentFrame(); const T = sceneTimer('s8');
  const tLines = T.L(2) - 10; const tFinal = T.Lend(3) + 4; const tSplit = T.L(1);
  const lineP = prog(fr, tLines, tFinal, (t) => t);
  const night = prog(fr, T.L(1) + 100, tFinal);
  const fin = prog(fr, tFinal, tFinal + 30);
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <Desert cam={fr * 0.25} sky={night > 0.5 ? 'night' : 'dusk'} sunY={560 + fr * 0.12} zoom={1.02 + fr * 0.00008} />
      <AbsoluteFill style={{ background: '#03060d', opacity: night * 0.55 }} />
      {lineP > 0 && <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0, mixBlendMode: 'screen', opacity: 0.85 * (1 - fin * 0.4) }}>
        <path d={BORDERS} fill="none" stroke={C.ouroClaro} strokeWidth={6} opacity={0.18} pathLength={1} strokeDasharray={`${lineP} 1`} />
        <path d={BORDERS} fill="none" stroke="#fff2c8" strokeWidth={1.6} pathLength={1} strokeDasharray={`${lineP} 1`} />
      </svg>}
      {/* kinetic concepts */}
      <Word t="IMPERIALISMO" at={T.W(0, 'imperialismo') - 4} out={tSplit - 10} x={560} y={260} color={C.vermelho} />
      <Word t="NACIONALISMO ÁRABE" at={T.W(0, 'nacionalismo') - 4} out={tSplit - 10} x={1340} y={360} color={C.verde} />
      <Word t="INTERESSES ESTRATÉGICOS" at={T.W(0, 'estratégicos') - 4} out={tSplit - 10} x={680} y={460} color={C.ciano} size={46} />
      <Word t="DISPUTAS TERRITORIAIS" at={T.W(0, 'territoriais') - 4} out={tSplit - 10} x={1250} y={560} color={C.ouroClaro} size={46} />
      {/* film vs history */}
      {fr > tSplit - 5 && fr < tLines + 10 && (() => {
        const p = Math.min(prog(fr, tSplit, tSplit + 20), 1 - prog(fr, tLines - 10, tLines + 10));
        const gate = prog(fr, T.W(1, 'porta') - 6, T.W(1, 'porta') + 20);
        return (
          <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', opacity: p }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 40, marginTop: -120 }}>
              <div style={{ background: 'rgba(200,35,27,0.9)', padding: '18px 34px', fontFamily: F.letter, fontSize: 48, color: '#fff', letterSpacing: 4 }}>DRAMATIZAÇÃO</div>
              <div style={{ fontFamily: F.titulo, fontSize: 90, color: '#fff' }}>≠</div>
              <div style={{ background: 'rgba(18,169,194,0.9)', padding: '18px 34px', fontFamily: F.letter, fontSize: 48, color: '#fff', letterSpacing: 4, opacity: prog(fr, T.W(1, 'registro') - 4, T.W(1, 'registro') + 12) }}>REGISTRO HISTÓRICO</div>
            </div>
            <div style={{ marginTop: 50, opacity: gate, transform: `scale(${0.9 + 0.1 * gate})`, fontFamily: F.titulo, fontSize: 64, color: C.ouroClaro, letterSpacing: 6, textShadow: '0 4px 20px #000' }}>UMA PORTA DE ENTRADA</div>
          </AbsoluteFill>
        );
      })()}
      <Word t="HISTÓRIAS" at={T.W(3, 'histórias') - 3} out={tFinal - 10} x={420} y={230} size={44} color="#fff" font={F.letter} />
      <Word t="INTERESSES" at={T.W(3, 'interesses') - 3} out={tFinal - 10} x={1500} y={260} size={44} color="#fff" font={F.letter} />
      <Word t="DISPUTAS DE PODER" at={T.W(3, 'disputas') - 3} out={tFinal - 10} x={560} y={520} size={44} color="#fff" font={F.letter} />
      <Word t="MILHÕES DE PESSOAS" at={T.W(3, 'milhões') - 3} out={tFinal - 10} x={1360} y={600} size={44} color="#fff" font={F.letter} />
      {fin > 0 && <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', background: `rgba(0,0,0,${fin * 0.45})` }}>
        <div style={{ textAlign: 'center', opacity: fin, transform: `scale(${1.12 - fin * 0.12})` }}>
          <div style={{ fontFamily: F.titulo, fontWeight: 900, fontSize: 96, color: C.creme, letterSpacing: 6, lineHeight: 1.15, textShadow: '0 6px 40px #000' }}>AS FRONTEIRAS TAMBÉM<br /><span style={{ color: C.ouroClaro }}>CONTAM HISTÓRIAS.</span></div>
          <div style={{ display: 'flex', height: 6, width: 760 * fin, margin: '30px auto 0' }}>{[C.vermelho, C.ouro, C.verde, C.ciano].map((c) => <div key={c} style={{ flex: 1, background: c }} />)}</div>
        </div>
      </AbsoluteFill>}
      <SandParticles n={60} wind={5} opacity={0.3} seed={8} />
      <FilmLook letterbox={70} vignette={0.65} />
      <Sfx at={0} name="vento" vol={0.4} dur={T.dur} />
      <Sfx at={tSplit} name="whoosh" vol={0.5} />
      <Sfx at={tLines} name="escrita" vol={0.35} />
      <Sfx at={tFinal} name="impacto" vol={0.9} />
    </AbsoluteFill>
  );
};
