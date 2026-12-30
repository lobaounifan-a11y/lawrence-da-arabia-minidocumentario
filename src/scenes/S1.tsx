import React from 'react';
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { Desert } from '../components/Desert';
import { FilmLook, SandParticles, Sfx } from '../components/Film';
import { GeoDraw, GeoFill, MapStage } from '../components/Map';
import { C, F } from '../theme';
import { GEO } from '../lib/geo';
import { geoOrthographic, geoPath } from 'd3-geo';
import { kf, prog, sceneTimer } from '../lib/time';
export const S1: React.FC = () => {
  const fr = useCurrentFrame(); const T = sceneTimer('s1');
  const tMap = T.L(1) - 10; const tTitle = T.Lend(1) - 8;
  const cam = interpolate(fr, [0, tMap + 30], [0, 300]);
  const desertOp = 1 - prog(fr, tMap, tMap + 30);
  const ghost = prog(fr, T.W(0, 'potências'), T.W(0, 'território') + 20) * desertOp;
  const mapCam = { lon: kf(fr, [[tMap, 30], [tTitle, 40]]), lat: kf(fr, [[tMap, 28], [tTitle, 31]]), scale: kf(fr, [[tMap, 900], [tTitle, 2300]]) };
  const titleP = prog(fr, tTitle, tTitle + 30);
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      {fr < tMap + 40 && <AbsoluteFill style={{ opacity: desertOp }}><Desert cam={cam} zoom={1 + fr * 0.00012} /></AbsoluteFill>}
      {/* foreshadowing: borders drawn on the sky */}
      {ghost > 0 && <AbsoluteFill style={{ opacity: 0.55 * ghost, mixBlendMode: 'screen' }}>
        <svg width={1920} height={1080}><g transform="translate(-200 -260) scale(1.0)">
          <MapStageLines p={ghost} />
        </g></svg>
      </AbsoluteFill>}
      {fr >= tMap && <AbsoluteFill style={{ opacity: prog(fr, tMap, tMap + 30), filter: `blur(${titleP * 6}px) brightness(${1 - titleP * 0.55})` }}>
        <MapStage cam={mapCam} style="antigo" borders={0}>
          <GeoFill id="o1" data={GEO.ottoman} fill={C.otomano} opacity={0.35} p={prog(fr, tMap + 40, tMap + 160)} origin={[29, 41]} stroke="#5a1410" sw={2} />
          <GeoDraw data={GEO.sykesPicot} p={prog(fr, T.W(1, 'retratada'), tTitle)} stroke="#2b1a0c" sw={2.2} />
        </MapStage>
        <SandParticles n={90} wind={9} opacity={0.5} seed={3} />
      </AbsoluteFill>}
      {/* opening card */}
      <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', opacity: Math.min(prog(fr, 25, 55), 1 - prog(fr, 115, 140)) }}>
        <Img src={staticFile('img/logo_maisgeo_claro.png')} style={{ height: 90, filter: 'drop-shadow(0 4px 14px rgba(0,0,0,0.6))' }} />
        <div style={{ fontFamily: F.titulo, color: C.creme, fontSize: 30, letterSpacing: 14, marginTop: 18, textShadow: '0 2px 10px #000' }}>APRESENTA</div>
      </AbsoluteFill>
      {/* main title */}
      {fr >= tTitle && <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center' }}>
        <div style={{ textAlign: 'center', transform: `scale(${1.06 - 0.06 * titleP})` }}>
          <div style={{ fontFamily: F.titulo, fontWeight: 900, fontSize: 132, color: C.ouroClaro, letterSpacing: interpolate(titleP, [0, 1], [60, 10]), opacity: titleP, textShadow: '0 6px 40px rgba(0,0,0,0.9), 0 0 60px rgba(217,165,32,0.35)', lineHeight: 1, backgroundImage: `linear-gradient(180deg, #fff3c8 0%, ${C.ouroClaro} 45%, #a8741a 100%)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>LAWRENCE DA ARÁBIA</div>
          <div style={{ display: 'flex', height: 6, width: 900 * prog(fr, tTitle + 18, tTitle + 40), margin: '26px auto 22px' }}>{[C.vermelho, C.ouro, C.verde, C.ciano].map((c) => <div key={c} style={{ flex: 1, background: c }} />)}</div>
          <div style={{ fontFamily: F.letter, fontWeight: 500, fontSize: 64, color: '#fff', letterSpacing: 12, opacity: prog(fr, tTitle + 28, tTitle + 50), textShadow: '0 4px 20px #000' }}>COMO DIVIDIRAM O ORIENTE MÉDIO</div>
          <div style={{ fontFamily: F.serif, fontStyle: 'italic', fontSize: 34, color: C.creme, marginTop: 22, opacity: prog(fr, tTitle + 50, tTitle + 75), textShadow: '0 2px 12px #000' }}>Uma história de guerra, promessas, interesses e fronteiras.</div>
        </div>
        <Img src={staticFile('img/logo_maisgeo_claro.png')} style={{ position: 'absolute', right: 60, top: 50, height: 62, opacity: prog(fr, tTitle + 60, tTitle + 85) }} />
      </AbsoluteFill>}
      <FilmLook letterbox={fr < tMap ? 70 : interpolate(fr, [tMap, tMap + 30], [70, 0], { extrapolateRight: 'clamp' })} />
      <AbsoluteFill style={{ background: '#000', opacity: 1 - prog(fr, 0, 30) }} />
      <Sfx at={0} name="vento" vol={0.55} dur={T.dur} />
      <Sfx at={tMap - 15} name="whoosh" vol={0.7} />
      <Sfx at={tMap + 30} name="mapa" vol={0.4} />
      <Sfx at={tTitle} name="impacto" vol={0.9} />
      <Sfx at={tTitle + 18} name="subida" vol={0.25} />
    </AbsoluteFill>
  );
};
/** Region borders drawn as glowing lines (used as sky overlay) */
const MapStageLines: React.FC<{ p: number }> = ({ p }) => {
  const proj = geoOrthographic().rotate([-40, -32]).scale(2600).translate([1160, 800]);
  const path = geoPath(proj);
  return <path d={path(GEO.sykesPicot)} fill="none" stroke="#ffe2a8" strokeWidth={3} pathLength={1} strokeDasharray={`${p} 1`} />;
};
