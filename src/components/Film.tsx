import React from 'react';
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { rand } from '../lib/time';
/** Film look: grain, vignette, subtle flicker, optional letterbox */
export const FilmLook: React.FC<{ letterbox?: number; vignette?: number; grain?: number }> = ({ letterbox = 0, vignette = 0.55, grain = 1 }) => {
  const fr = useCurrentFrame();
  const g = Math.floor(fr / 2) % 4; const ox = Math.floor(rand(fr) * 300), oy = Math.floor(rand(fr + 9) * 300);
  const flick = 0.03 * rand(fr * 3.1);
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at center, rgba(0,0,0,0) 45%, rgba(0,0,0,${vignette}) 100%)` }} />
      <AbsoluteFill style={{ opacity: 0.5 * grain, mixBlendMode: 'overlay', backgroundImage: `url(${staticFile(`img/tex/grao_${g}.png`)})`, backgroundPosition: `${ox}px ${oy}px` }} />
      <AbsoluteFill style={{ background: `rgba(255,240,210,${flick})` }} />
      {letterbox > 0 && <>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: letterbox, background: '#000' }} />
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: letterbox, background: '#000' }} />
      </>}
    </AbsoluteFill>
  );
};
export const Sfx: React.FC<{ at: number; name: string; vol?: number; dur?: number }> = ({ at, name, vol = 0.6, dur = 150 }) => (
  <Sequence from={Math.max(0, Math.round(at))} durationInFrames={dur} layout="none">
    <Audio src={staticFile(`audio/sfx/${name}.wav`)} volume={vol} />
  </Sequence>
);
/** Sand / dust particles blown by wind */
export const SandParticles: React.FC<{ n?: number; wind?: number; color?: string; opacity?: number; seed?: number }> = ({ n = 160, wind = 6, color = '#f1d7a4', opacity = 0.8, seed = 1 }) => {
  const fr = useCurrentFrame();
  return (
    <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
      {Array.from({ length: n }).map((_, i) => {
        const r = (k: number) => rand(i * 7.13 + k + seed * 101);
        const depth = 0.3 + r(1) * 1.4; const speed = wind * depth * (0.6 + r(2));
        const x = ((r(3) * 2200 + fr * speed) % 2300) - 190;
        const y = r(4) * 1080 + Math.sin(fr / (18 + r(5) * 20) + i) * 18 * depth + fr * 0.15 * depth;
        const len = 2 + speed * 1.6; const op = opacity * (0.2 + r(6) * 0.8) * Math.min(1, depth);
        return <line key={i} x1={x} y1={y % 1100} x2={x - len} y2={(y % 1100) - len * 0.12} stroke={color} strokeWidth={0.8 + depth * 1.2} strokeLinecap="round" opacity={op} />;
      })}
    </svg>
  );
};
