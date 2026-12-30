import React from 'react';
import { useCurrentFrame } from 'remotion';
// Historically contextualised flags (c. 1914–1918), drawn as original SVG
export const FlagSvg: React.FC<{ kind: string; w?: number; id: string }> = ({ kind, w = 150, id }) => {
  const h = w * (kind === 'uk' ? 0.5 : 2 / 3);
  const vb = kind === 'uk' ? '0 0 60 30' : '0 0 90 60';
  let inner: React.ReactNode = null;
  if (kind === 'uk') inner = (<>
    <clipPath id={`${id}s`}><path d="M0,0 v30 h60 v-30 z" /></clipPath>
    <clipPath id={`${id}t`}><path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" /></clipPath>
    <g clipPath={`url(#${id}s)`}>
      <path d="M0,0 v30 h60 v-30 z" fill="#012169" />
      <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth={6} />
      <path d="M0,0 L60,30 M60,0 L0,30" clipPath={`url(#${id}t)`} stroke="#C8102E" strokeWidth={4} />
      <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth={10} />
      <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth={6} />
    </g></>);
  if (kind === 'fr') inner = (<><rect width={30} height={60} fill="#002395" /><rect x={30} width={30} height={60} fill="#fff" /><rect x={60} width={30} height={60} fill="#ED2939" /></>);
  if (kind === 'ru') inner = (<><rect width={90} height={20} fill="#fff" /><rect y={20} width={90} height={20} fill="#0039A6" /><rect y={40} width={90} height={20} fill="#D52B1E" /></>);
  if (kind === 'de') inner = (<><rect width={90} height={20} fill="#000" /><rect y={20} width={90} height={20} fill="#fff" /><rect y={40} width={90} height={20} fill="#DD0000" /></>);
  if (kind === 'ot') inner = (<><rect width={90} height={60} fill="#E30A17" />
    <circle cx={36} cy={30} r={15} fill="#fff" /><circle cx={40} cy={30} r={12} fill="#E30A17" />
    <polygon points={star(55, 30, 7.5, 3)} fill="#fff" /></>);
  if (kind === 'arab') inner = (<><rect width={90} height={20} fill="#000" /><rect y={20} width={90} height={20} fill="#007A3D" /><rect y={40} width={90} height={20} fill="#fff" /><polygon points="0,0 36,30 0,60" fill="#CE1126" /></>);
  return <svg width={w} height={h} viewBox={vb} preserveAspectRatio="none" style={{ display: 'block' }}>{inner}</svg>;
};
const star = (cx: number, cy: number, R: number, r: number) => Array.from({ length: 10 }).map((_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5 + Math.PI / 2 + Math.PI; const rr = i % 2 ? r : R; return `${cx + rr * Math.cos(a)},${cy + rr * Math.sin(a)}`; }).join(' ');
/** Waving flag with shading */
export const Flag: React.FC<{ kind: string; w?: number; label?: string; id: string; style?: React.CSSProperties }> = ({ kind, w = 150, label, id, style }) => {
  const fr = useCurrentFrame();
  const wave = Math.sin(fr / 9 + w) * 5;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, ...style }}>
      <div style={{ position: 'relative', transform: `perspective(400px) rotateY(${wave}deg) skewY(${wave * 0.25}deg)`, boxShadow: '0 6px 18px rgba(0,0,0,0.55)' }}>
        <FlagSvg kind={kind} w={w} id={id} />
        <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(100deg, rgba(0,0,0,0.25) ${10 + wave * 3}%, rgba(255,255,255,0.18) ${40 + wave * 3}%, rgba(0,0,0,0.2) ${75 + wave * 3}%, rgba(255,255,255,0.1) 100%)`, mixBlendMode: 'overlay' }} />
      </div>
      {label && <div style={{ fontFamily: 'Oswald', fontSize: w * 0.17, color: '#fff', letterSpacing: 2, textShadow: '0 2px 8px #000', textAlign: 'center', maxWidth: w * 1.5 }}>{label}</div>}
    </div>
  );
};
