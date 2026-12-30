import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { SandParticles } from './Film';
const dune = (seed: number, base: number, amp: number, w = 2600) => {
  let d = `M -300 1200 L -300 ${base}`;
  for (let x = -300; x <= w; x += 20) {
    const y = base - amp * (0.55 * Math.sin(x / 520 + seed) + 0.3 * Math.sin(x / 233 + seed * 2.1) + 0.15 * Math.sin(x / 97 + seed * 3.3));
    d += ` L ${x} ${y.toFixed(1)}`;
  }
  return d + ` L ${w} 1200 Z`;
};
const duneY = (seed: number, base: number, amp: number, x: number) => base - amp * (0.55 * Math.sin(x / 520 + seed) + 0.3 * Math.sin(x / 233 + seed * 2.1) + 0.15 * Math.sin(x / 97 + seed * 3.3));
const LAYERS = [
  { seed: 1.3, base: 640, amp: 50, c1: '#c98a55', c2: '#8d5634', depth: 0.15 },
  { seed: 4.1, base: 720, amp: 70, c1: '#d79a5e', c2: '#9a5e36', depth: 0.35 },
  { seed: 2.7, base: 820, amp: 90, c1: '#e2aa68', c2: '#a8673a', depth: 0.6 },
  { seed: 5.9, base: 960, amp: 110, c1: '#edbb78', c2: '#b4703d', depth: 1.0 },
];
/** Robed figure (original illustration) */
export const Figure: React.FC<{ fr: number; scale?: number; color?: string }> = ({ fr, scale = 1, color = '#2a170c' }) => {
  const fl = Math.sin(fr / 6) * 6, fl2 = Math.sin(fr / 4.3 + 1) * 4;
  return (
    <g transform={`scale(${scale})`}>
      {/* cloth tail flowing with the wind */}
      <path d={`M -14 -150 C -40 -140 ${-70 + fl} -120 ${-95 + fl2} ${-95 + fl} C -70 -110 -45 -118 -18 -128 Z`} fill={color} opacity={0.9} />
      <path d={`M -18 -60 C -40 -40 ${-60 + fl2} -20 ${-75 + fl} 0 L -20 0 Z`} fill={color} opacity={0.85} />
      {/* robe */}
      <path d="M -28 0 C -30 -50 -32 -100 -22 -128 C -16 -140 16 -140 22 -128 C 32 -100 30 -50 30 0 Z" fill={color} />
      {/* head + keffiyeh */}
      <path d="M -15 -132 C -20 -160 -12 -178 0 -178 C 12 -178 20 -160 15 -132 Z" fill={color} />
      <rect x={-13} y={-168} width={26} height={4} rx={2} fill="#000" opacity={0.6} />
      {/* rim light */}
      <path d="M 22 -128 C 32 -100 30 -50 30 0" stroke="#ffd59a" strokeWidth={2} fill="none" opacity={0.55} />
      <path d="M 12 -178 C 20 -160 15 -140 15 -132" stroke="#ffd59a" strokeWidth={2} fill="none" opacity={0.55} />
    </g>
  );
};
export const Desert: React.FC<{ cam?: number; sky?: 'dawn' | 'dusk' | 'night'; figure?: boolean; sunY?: number; particles?: boolean; zoom?: number }> = ({ cam = 0, sky = 'dawn', figure = true, sunY = 560, particles = true, zoom = 1 }) => {
  const fr = useCurrentFrame();
  const SK = { dawn: ['#1b2a44', '#7a4a52', '#e7905a', '#f6c27a'], dusk: ['#120f22', '#4b2a4a', '#c0603e', '#f0a35e'], night: ['#03060d', '#0c1426', '#1c2540', '#3a3550'] }[sky];
  const figX = 1180 - cam * 0.85, figLayer = LAYERS[2];
  const figY = duneY(figLayer.seed, figLayer.base, figLayer.amp, 1180 + 0) ;
  return (
    <AbsoluteFill style={{ transform: `scale(${zoom})`, transformOrigin: '60% 60%' }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={SK[0]} /><stop offset="0.45" stopColor={SK[1]} /><stop offset="0.72" stopColor={SK[2]} /><stop offset="0.9" stopColor={SK[3]} />
          </linearGradient>
          <radialGradient id="sun"><stop offset="0" stopColor="#fff6dc" /><stop offset="0.25" stopColor="#ffd48a" stopOpacity={0.9} /><stop offset="1" stopColor="#ff9a4a" stopOpacity={0} /></radialGradient>
          {LAYERS.map((l, i) => (
            <linearGradient key={i} id={`d${i}`} x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor={l.c1} /><stop offset="1" stopColor={l.c2} /></linearGradient>
          ))}
          <linearGradient id="haze" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6c995" stopOpacity={0} /><stop offset="1" stopColor="#f6c995" stopOpacity={0.45} /></linearGradient>
        </defs>
        <rect width={1920} height={1080} fill="url(#sky)" />
        {sky === 'night' && Array.from({ length: 140 }).map((_, i) => <circle key={i} cx={(Math.sin(i * 91.7) * 0.5 + 0.5) * 1920} cy={(Math.sin(i * 37.3) * 0.5 + 0.5) * 560} r={Math.abs(Math.sin(i * 7.7)) * 1.6 + 0.3} fill="#fff" opacity={0.4 + 0.5 * Math.abs(Math.sin(fr / 20 + i))} />)}
        <circle cx={1400 - cam * 0.05} cy={sunY} r={340} fill="url(#sun)" opacity={sky === 'night' ? 0.25 : 1} />
        <circle cx={1400 - cam * 0.05} cy={sunY} r={sky === 'night' ? 60 : 70} fill={sky === 'night' ? '#e9e4d0' : '#fff2d0'} opacity={0.95} />
        {LAYERS.map((l, i) => (
          <g key={i} transform={`translate(${-cam * l.depth} 0)`}>
            <path d={dune(l.seed, l.base, l.amp)} fill={`url(#d${i})`} opacity={sky === 'night' ? 0.55 : 1} />
            {i === 2 && figure && <g transform={`translate(${1180} ${figY + 4})`}><Figure fr={fr} scale={1.25} /></g>}
            <rect y={l.base - 200} width={2600} x={-300} height={300} fill="url(#haze)" opacity={0.35 * (1 - l.depth)} />
          </g>
        ))}
      </svg>
      {particles && <SandParticles n={170} wind={7} opacity={0.65} />}
    </AbsoluteFill>
  );
};
