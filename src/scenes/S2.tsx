import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { FilmLook, Sfx } from '../components/Film';
import { Flag } from '../components/Flags';
import { GeoDraw, GeoFill, GeoLabel, GeoMarker, MapStage } from '../components/Map';
import { Caption, Lettering, YearChip } from '../components/Text';
import { TimelineBar } from '../components/TimelineBar';
import { C, F } from '../theme';
import { GEO, PLACES } from '../lib/geo';
import { kf, prog, sceneTimer } from '../lib/time';
export const S2: React.FC = () => {
  const fr = useCurrentFrame(); const T = sceneTimer('s2');
  const tImp = T.W(0, 'Império'); const tCont = T.W(0, 'continentes'); const tAli = T.W(1, 'Centrais'); const tStr = T.W(1, 'estratégica');
  const zoom = 330;
  const cam = {
    lon: kf(fr, [[0, -5], [200, 35], [zoom, 36], [T.L(1), 37], [tStr - 20, 37], [tStr + 30, 39]]),
    lat: kf(fr, [[0, 22], [200, 33], [zoom, 35], [T.L(1), 34], [tStr - 20, 34], [tStr + 30, 29]]),
    scale: kf(fr, [[0, 420], [200, 470], [zoom, 2350], [T.L(1), 2300], [tStr - 20, 2300], [tStr + 30, 1850]]),
  };
  const globe = cam.scale < 900;
  const route: [number, number][] = [[14, 36.5], [24, 34], [30.5, 32.2], PLACES.suez, [33.5, 27.5], [38.5, 19.5], [42.5, 14.2], PLACES.babelmandeb, [47, 12.3], [56, 14], [66, 18]];
  return (
    <AbsoluteFill style={{ background: '#05070c' }}>
      <MapStage cam={cam} style="antigo" borders={globe ? 0 : 0.25} globe={globe}>
        <GeoFill id="ctx" data={GEO.ctx1914} fill="#b9a27a" opacity={0.25} p={prog(fr, zoom, zoom + 40)} />
        <GeoFill id="ott" data={GEO.ottoman} fill={C.otomano} opacity={0.5} p={prog(fr, tImp - 5, tImp + 70)} origin={PLACES.istambul} stroke="#6b0f0a" sw={2.5} />
        <GeoFill id="arab" data={GEO.arabProv} fill="url(#hGold)" opacity={0.85} p={prog(fr, tCont + 20, tCont + 70)} origin={PLACES.damasco} stroke={C.ouro} sw={3} />
        <GeoLabel at={[35.5, 38.4]} text="Anatólia" p={prog(fr, tImp + 20, tImp + 45)} size={30} color="#4a0c08" italic font="Playfair Display, serif" spacing={2} />
        <GeoLabel at={[29.5, 42.2]} text="EUROPA" p={prog(fr, tCont - 10, tCont + 10)} size={24} font={F.letter} color="#2b1a0c" spacing={6} />
        <GeoLabel at={[36, 37.3]} text="ÁSIA" p={prog(fr, tCont, tCont + 20)} size={24} font={F.letter} color="#2b1a0c" spacing={6} />
        <GeoLabel at={[41.5, 29.2]} text="PROVÍNCIAS ÁRABES" sub="sob domínio otomano" p={prog(fr, tCont + 40, tCont + 65)} size={30} color="#5a3b05" />
        <GeoLabel at={[29.5, 26.5]} text="EGITO" sub="ocupação britânica desde 1882" p={prog(fr, zoom + 30, zoom + 60)} size={24} color="#3b2c1c" />
        <GeoLabel at={[53, 33]} text="PÉRSIA" p={prog(fr, zoom + 30, zoom + 60)} size={26} color="#3b2c1c" />
        <GeoMarker at={PLACES.istambul} p={prog(fr, tImp, tImp + 20)} fr={fr} color={C.otomano} label="Istambul (capital)" />
        <GeoDraw coords={route} p={prog(fr, tStr - 10, tStr + 80)} stroke={C.ciano} sw={4} glow />
        <GeoMarker at={PLACES.suez} p={prog(fr, tStr, tStr + 20)} fr={fr} color={C.ciano} label="CANAL DE SUEZ" labelDx={-18} anchor="end" />
        <GeoLabel at={[50, 15.8]} text="rota para a Índia britânica" p={prog(fr, tStr + 50, tStr + 75)} size={24} font={F.letter} color="#fff" halo="rgba(0,0,0,0.7)" weight={500} spacing={1} />
      </MapStage>
      <TimelineBar years={['1914', '1915', '1916', '1917', '1918']} active={0} at={T.W(0, '1914')} labels={['início da guerra']} />
      <YearChip year="1914" at={T.W(0, '1914')} out={T.L(1) - 10} x={70} y={120} label="O ORIENTE MÉDIO ANTES DA DIVISÃO" />
      <Lettering text="IMPÉRIO OTOMANO" at={tImp + 10} out={T.L(1) - 10} x={70} y={300} size={58} />
      <Lettering text="1914 — PRIMEIRA GUERRA MUNDIAL" at={T.L(1)} out={tStr - 15} x={70} y={130} size={56} sub="O Império Otomano entra na guerra em nov. de 1914" />
      {/* alliances panel */}
      {fr > tAli - 10 && fr < tStr + 5 && (() => {
        const p = Math.min(prog(fr, tAli - 10, tAli + 15), 1 - prog(fr, tStr - 15, tStr + 5));
        return (
          <div style={{ position: 'absolute', right: 60, top: 170, width: 560, opacity: p, transform: `translateX(${(1 - p) * 80}px)`, background: 'rgba(8,8,10,0.78)', padding: 26, borderTop: `5px solid ${C.ouro}` }}>
            <div style={{ fontFamily: F.letter, fontSize: 30, color: C.ouroClaro, letterSpacing: 3 }}>POTÊNCIAS CENTRAIS</div>
            <div style={{ display: 'flex', gap: 26, margin: '14px 0 6px' }}><Flag kind="de" w={110} id="fde" label="Alemanha" /><div style={{ alignSelf: 'center', fontFamily: F.letter, fontSize: 22, color: '#fff', width: 120, textAlign: 'center' }}>Áustria-Hungria</div><Flag kind="ot" w={110} id="fot" label="Império Otomano" /></div>
            <div style={{ fontFamily: F.letter, fontSize: 30, color: C.ciano, letterSpacing: 3, marginTop: 22, opacity: prog(fr, T.W(1, 'britânicos') - 5, T.W(1, 'britânicos') + 15) }}>TRÍPLICE ENTENTE</div>
            <div style={{ display: 'flex', gap: 26, marginTop: 14, opacity: prog(fr, T.W(1, 'britânicos'), T.W(1, 'britânicos') + 20) }}><Flag kind="uk" w={130} id="fuk" label="Reino Unido" /><Flag kind="fr" w={110} id="ffr" label="França" /><Flag kind="ru" w={110} id="fru" label="Rússia" /></div>
          </div>
        );
      })()}
      <Lettering text="INTERESSES ESTRATÉGICOS" at={tStr} x={70} y={140} size={60} sub="Suez: ligação marítima do Império Britânico com a Índia" />
      {fr > zoom && <Caption text="Fronteiras de 1914 aproximadas — base: historical-basemaps (A. Ourednik) e Natural Earth." at={zoom} />}
      <FilmLook vignette={0.6} />
      <Sfx at={0} name="whoosh" vol={0.5} />
      <Sfx at={200} name="mapa" vol={0.5} />
      <Sfx at={tImp} name="impacto" vol={0.35} />
      <Sfx at={tAli - 10} name="whoosh" vol={0.45} />
      <Sfx at={tStr - 10} name="subida" vol={0.3} />
    </AbsoluteFill>
  );
};
