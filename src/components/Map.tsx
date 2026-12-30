import React, { useMemo } from 'react';
import { staticFile } from 'remotion';
import { geoPath } from 'd3-geo';
import { C, F } from '../theme';
import { Cam, GEO, graticule, makeProj } from '../lib/geo';
type Ctx = { proj: any; path: any };
export const MapCtx = React.createContext<Ctx>(null as any);
export const useMap = () => React.useContext(MapCtx);
/** Base map: ocean, graticule, land (parchment or modern), borders, rivers.
 *  style 'antigo' = sepia historical, 'moderno' = clean contemporary */
export const MapStage: React.FC<{ cam: Cam; style?: 'antigo' | 'moderno' | 'noite'; borders?: number; children?: React.ReactNode; globe?: boolean }> = ({ cam, style = 'antigo', borders = 0.35, children, globe }) => {
  const proj = makeProj(cam); const path = geoPath(proj);
  const land = globe || cam.scale < 900 ? GEO.landWorld : GEO.countriesRegion;
  const ocean = style === 'antigo' ? ['#2a4a52', '#16303a'] : style === 'noite' ? ['#0a1622', '#050b12'] : ['#173f58', '#0c2536'];
  const landFill = style === 'antigo' ? 'url(#parch)' : style === 'noite' ? '#2a2a2e' : '#d7c9a7';
  const sphere = path({ type: 'Sphere' });
  return (
    <MapCtx.Provider value={{ proj, path }}>
      <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <radialGradient id="ocean" cx="50%" cy="45%" r="70%"><stop offset="0" stopColor={ocean[0]} /><stop offset="1" stopColor={ocean[1]} /></radialGradient>
          <pattern id="parch" patternUnits="userSpaceOnUse" width={1920} height={1080}><image href={staticFile('img/tex/pergaminho.jpg')} width={1920} height={1080} /></pattern>
          {[['hFR', C.franca], ['hGB', C.reinoUnido], ['hGold', C.ouro], ['hBrown', C.internacional], ['hKurd', '#7d3c98'], ['hOtt', C.otomano]].map(([id, col]) => (
            <pattern key={id} id={id} patternUnits="userSpaceOnUse" width={14} height={14} patternTransform="rotate(45)">
              <rect width={14} height={14} fill={col} opacity={0.18} /><line x1={0} y1={0} x2={0} y2={14} stroke={col} strokeWidth={5} opacity={0.75} />
            </pattern>
          ))}
          <filter id="ink"><feTurbulence baseFrequency="0.04" numOctaves={2} seed={3} /><feDisplacementMap in="SourceGraphic" scale={2.2} /></filter>
          <filter id="glow"><feGaussianBlur stdDeviation="6" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
          <filter id="shadow"><feDropShadow dx="0" dy="3" stdDeviation="4" floodOpacity="0.5" /></filter>
        </defs>
        <rect width={1920} height={1080} fill={globe ? '#05070c' : 'url(#ocean)'} />
        {globe && <path d={sphere} fill="url(#ocean)" />}
        <path d={path(graticule)} fill="none" stroke={style === 'antigo' ? '#c9b48a' : '#ffffff'} strokeOpacity={style === 'antigo' ? 0.18 : 0.08} strokeWidth={1} />
        <path d={path(land)} fill={landFill} stroke="none" />
        {style === 'antigo' && <path d={path(land)} fill="none" stroke="#5a3d1e" strokeWidth={1.6} opacity={0.75} />}
        {borders > 0 && <path d={path(globe || cam.scale < 900 ? GEO.countriesWorld : GEO.countriesRegion)} fill="none" stroke={style === 'antigo' ? '#6b4f2c' : '#6d6a60'} strokeWidth={0.9} opacity={borders} />}
        <path d={path(GEO.lakes)} fill={ocean[0]} opacity={0.9} />
        {cam.scale > 900 && <path d={path(GEO.rivers)} fill="none" stroke={style === 'antigo' ? '#3f6b78' : '#4a8db0'} strokeWidth={1.6} opacity={0.7} />}
        {globe && <path d={sphere} fill="none" stroke="#9fd3ff" strokeOpacity={0.35} strokeWidth={2} />}
        {children}
      </svg>
    </MapCtx.Provider>
  );
};
/** GeoJSON fill with progressive radial reveal from an origin point */
export const GeoFill: React.FC<{ data: any; fill: string; p?: number; stroke?: string; sw?: number; opacity?: number; origin?: [number, number]; id: string; dash?: string; filter?: string }> = ({ data, fill, p = 1, stroke, sw = 2, opacity = 0.75, origin, id, dash, filter }) => {
  const { path, proj } = useMap();
  if (p <= 0) return null;
  const d = path(data);
  const o = origin ? proj(origin) : [960, 540];
  return (
    <g>
      <clipPath id={`clip-${id}`}><circle cx={o[0]} cy={o[1]} r={p >= 1 ? 4000 : 2600 * p} /></clipPath>
      <path d={d} fill={fill} opacity={opacity} clipPath={`url(#clip-${id})`} filter={filter} />
      {stroke && <path d={d} fill="none" stroke={stroke} strokeWidth={sw} opacity={Math.min(1, p * 2)} strokeDasharray={dash} clipPath={`url(#clip-${id})`} />}
    </g>
  );
};
/** Progressive line drawing of a GeoJSON or coordinate list */
export const GeoDraw: React.FC<{ data?: any; coords?: [number, number][]; p: number; stroke: string; sw?: number; dash?: string; glow?: boolean; opacity?: number }> = ({ data, coords, p, stroke, sw = 3, dash, glow, opacity = 1 }) => {
  const { path } = useMap();
  if (p <= 0) return null;
  const d = path(data ?? { type: 'LineString', coordinates: coords });
  if (!d) return null;
  return (
    <g opacity={opacity}>
      {glow && <path d={d} fill="none" stroke={stroke} strokeWidth={sw * 3} opacity={0.25} pathLength={1} strokeDasharray={`${p} 1`} strokeLinecap="round" />}
      <path d={d} fill="none" stroke={stroke} strokeWidth={sw} pathLength={dash ? undefined : 1} strokeDasharray={dash ?? `${p} 1`} strokeLinecap="round" strokeLinejoin="round" opacity={dash ? p : 1} />
    </g>
  );
};
export const GeoLabel: React.FC<{ at: [number, number]; text: string; p?: number; size?: number; color?: string; font?: string; sub?: string; dx?: number; dy?: number; weight?: number; spacing?: number; halo?: string; anchor?: 'middle' | 'start' | 'end'; italic?: boolean }> = ({ at, text, p = 1, size = 30, color = C.tinta, font = F.titulo, sub, dx = 0, dy = 0, weight = 700, spacing = 3, halo = 'rgba(243,230,200,0.85)', anchor = 'middle', italic }) => {
  const { proj } = useMap();
  if (p <= 0) return null;
  const [x, y] = proj(at);
  return (
    <g transform={`translate(${x + dx} ${y + dy + (1 - p) * 14})`} opacity={p}>
      <text textAnchor={anchor} fontFamily={font} fontSize={size} fontWeight={weight} letterSpacing={spacing} fill={color} stroke={halo} strokeWidth={size / 6} paintOrder="stroke" fontStyle={italic ? 'italic' : 'normal'}>{text}</text>
      {sub && <text textAnchor={anchor} y={size * 0.95} fontFamily={F.texto} fontSize={size * 0.5} fontWeight={600} fill={color} stroke={halo} strokeWidth={size / 10} paintOrder="stroke" letterSpacing={1}>{sub}</text>}
    </g>
  );
};
export const GeoMarker: React.FC<{ at: [number, number]; p?: number; color?: string; fr?: number; label?: string; labelDx?: number; labelDy?: number; size?: number; anchor?: 'start' | 'end' | 'middle'; pulse?: boolean; labelColor?: string; halo?: string }> = ({ at, p = 1, color = C.vermelho, fr = 0, label, labelDx = 16, labelDy = 6, size = 9, anchor = 'start', pulse = true, labelColor = '#fff', halo = 'rgba(0,0,0,0.75)' }) => {
  const { proj } = useMap();
  if (p <= 0) return null;
  const [x, y] = proj(at); const ph = (fr % 45) / 45;
  return (
    <g transform={`translate(${x} ${y})`} opacity={Math.min(1, p * 1.5)}>
      {pulse && <circle r={size + ph * 30} fill="none" stroke={color} strokeWidth={3} opacity={(1 - ph) * 0.8} />}
      <circle r={size * Math.min(1, p * 1.4)} fill={color} stroke="#fff" strokeWidth={2.5} />
      {label && <text x={labelDx} y={labelDy} textAnchor={anchor} fontFamily={F.letter} fontWeight={500} fontSize={26} fill={labelColor} stroke={halo} strokeWidth={5} paintOrder="stroke" letterSpacing={1}>{label}</text>}
    </g>
  );
};
