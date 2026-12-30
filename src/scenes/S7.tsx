import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { FilmLook, Sfx } from '../components/Film';
import { GeoDraw, GeoFill, GeoLabel, GeoMarker, MapStage } from '../components/Map';
import { Caption, Lettering } from '../components/Text';
import { C, F } from '../theme';
import { GEO, PLACES } from '../lib/geo';
import { kf, prog, sceneTimer } from '../lib/time';
const OIL: [string, [number, number]][] = [['Kirkuk', [44.39, 35.47]], ['Rumaila', [47.4, 30.4]], ['Burgan', [47.95, 28.95]], ['Ghawar', [49.3, 25.4]], ['Khuzistão', [49.3, 31.6]], ['Dukhan', [50.8, 25.4]]];
const PEOPLES: [string, [number, number]][] = [['turcos', [33.5, 38.6]], ['curdos', [42.8, 37.6]], ['árabes', [40, 30.5]], ['árabes', [44.5, 32.4]], ['persas', [52.5, 32.5]], ['judeus', [34.6, 32.4]], ['armênios', [44.6, 40.3]], ['azeris', [47.3, 38.3]], ['assírios', [43.3, 36.8]], ['drusos', [35.9, 33.0]], ['turcomenos', [44.1, 35.1]], ['árabes', [38.2, 34.2]]];
const pal = [C.ciano, C.ouro, C.verde, C.vermelho];
export const S7: React.FC = () => {
  const fr = useCurrentFrame(); const T = sceneTimer('s7');
  const tPov = T.W(1, 'povos'); const tKurd = T.W(1, 'curdo'); const tWarn = T.L(2); const tFac = T.L(3);
  const warn = Math.min(prog(fr, tWarn - 5, tWarn + 15), 1 - prog(fr, tFac - 15, tFac + 5));
  const cam = {
    lon: kf(fr, [[0, 43], [tKurd - 10, 42], [tKurd + 40, 43.5], [tFac, 43.5], [tFac + 50, 46]]),
    lat: kf(fr, [[0, 31], [tKurd - 10, 32], [tKurd + 40, 36.3], [tFac, 36.3], [tFac + 50, 26]]),
    scale: kf(fr, [[0, 2400], [tKurd - 10, 2300], [tKurd + 40, 3600], [tFac, 3600], [tFac + 50, 1550]]),
  };
  const fac: [string, string][] = [['QUESTÕES NACIONAIS', 'nacionais'], ['DISPUTAS TERRITORIAIS', 'territoriais'], ['INTERESSES ECONÔMICOS', 'econômicos'], ['PETRÓLEO', 'petróleo'], ['INTERVENÇÕES ESTRANGEIRAS', 'intervenções'], ['ACONTECIMENTOS POSTERIORES', 'posteriores']];
  const tOil = T.W(3, 'petróleo');
  const routeP = prog(fr, T.W(3, 'econômicos'), T.W(3, 'econômicos') + 60);
  const kurdOut = 1 - prog(fr, tFac - 10, tFac + 20);
  const peopleP = Math.min(prog(fr, tPov, tPov + 30), 1 - prog(fr, tKurd + 30, tKurd + 60));
  const kurdC: [string, string, [number, number]][] = [['TURQUIA', 'Turquia', [39.5, 38.9]], ['SÍRIA', 'Síria', [39.2, 35.7]], ['IRAQUE', 'Iraque', [43.0, 34.2]], ['IRÃ', 'Irã', [48.5, 35.2]]];
  return (
    <AbsoluteFill style={{ background: '#05070c' }}>
      <AbsoluteFill style={{ filter: `blur(${warn * 4}px) brightness(${1 - warn * 0.55})` }}>
        <MapStage cam={cam} style="moderno" borders={0.75}>
          <GeoDraw data={GEO.countriesRegion} p={prog(fr, 0, 60)} stroke="#2c2c2c" sw={1.8} />
          <GeoFill id="kurd" data={GEO.kurds} fill="url(#hKurd)" opacity={0.95} p={prog(fr, tKurd - 5, tKurd + 40)} origin={[43.5, 37]} stroke="#7d3c98" sw={3} />
          <g opacity={kurdOut}>{kurdC.map(([n, w, at]) => <GeoLabel key={n} at={at} text={n} p={prog(fr, T.W(1, w, w === 'Síria' ? 0 : 0) - 3, T.W(1, w) + 12)} size={28} font={F.letter} color="#fff" halo="rgba(40,10,50,0.85)" weight={700} spacing={3} />)}
          <GeoLabel at={[43.6, 37.0]} text="CURDOS" sub="distribuição aproximada" p={prog(fr, tKurd + 15, tKurd + 35)} size={36} color="#4a1460" /></g>
          <g opacity={peopleP}>
            {PEOPLES.map(([n, at], i) => <GeoLabel key={i} at={at} text={n} p={prog(fr, tPov + i * 3, tPov + 15 + i * 3)} size={36} font="Playfair Display, serif" italic color={['#0b5f70','#7a5a00','#0b6b22','#8a1610'][i % 4]} halo="rgba(255,250,235,0.9)" weight={700} spacing={1} />)}
          </g>
          <GeoDraw coords={[[24, 34.5], [30.5, 32.2], PLACES.suez, [33.5, 27.5], [38.5, 19.5], [42.5, 14.2], PLACES.babelmandeb, [47, 12.3], [56, 14], [62, 17]]} p={routeP} stroke={C.ciano} sw={4} glow />
          <GeoDraw coords={[[48.5, 29.3], [50.5, 27.5], [53.5, 26.2], PLACES.hormuz, [57.5, 25], [59.5, 22.5], [62, 19.5]]} p={routeP} stroke={C.ciano} sw={4} glow />
          {(['suez', 'hormuz', 'babelmandeb'] as const).map((k, i) => <GeoMarker key={k} at={PLACES[k]} p={prog(fr, T.W(3, 'econômicos') + i * 10, T.W(3, 'econômicos') + 20 + i * 10)} fr={fr} color={C.ciano} label={{ suez: 'Canal de Suez', hormuz: 'Estreito de Ormuz', babelmandeb: 'Bab el-Mandeb' }[k]} labelDx={k === 'suez' ? -16 : 16} anchor={k === 'suez' ? 'end' : 'start'} />)}
          {OIL.map(([n, at], i) => <GeoMarker key={n} at={at} p={prog(fr, tOil + i * 4, tOil + 15 + i * 4)} fr={fr + i * 7} color="#111" size={8} label={n} labelDx={['Ghawar', 'Rumaila'].includes(n) ? -12 : 12} anchor={['Ghawar', 'Rumaila'].includes(n) ? 'end' : 'start'} />)}
        </MapStage>
      </AbsoluteFill>
      <Lettering text="GEOPOLÍTICA" at={T.W(0, 'atual')} out={tPov - 10} x={70} y={90} size={76} font={F.titulo} sub="Fronteiras, Estados e identidades" />
      {/* diversity panel */}
      {fr > tPov - 5 && fr < tWarn + 5 && <div style={{ position: 'absolute', right: 50, top: 70, width: 520, background: 'rgba(8,10,14,0.85)', padding: '20px 24px', borderTop: `5px solid ${C.verde}`, opacity: Math.min(prog(fr, tPov, tPov + 20), 1 - prog(fr, tWarn - 15, tWarn)) }}>
        <div style={{ fontFamily: F.letter, fontSize: 28, color: '#fff', letterSpacing: 2 }}>UM MOSAICO DIVERSO</div>
        <div style={{ fontFamily: F.texto, fontSize: 19, color: '#ddd', marginTop: 8, lineHeight: 1.45 }}>Muçulmanos sunitas e xiitas, cristãos de diversas igrejas, judeus, drusos, alauítas, yazidis e outros grupos — comunidades internamente plurais, que convivem e se misturam há séculos.</div>
        <div style={{ fontFamily: F.texto, fontSize: 15, color: C.ouroClaro, marginTop: 8 }}>Rótulos no mapa: localização aproximada; populações mistas.</div>
      </div>}
      {fr > tKurd && fr < tWarn && <Caption text="Áreas de população curda: aproximação baseada em mapas de referência amplamente publicados; os limites não são fronteiras." at={tKurd + 20} />}
      {/* warning card */}
      {warn > 0 && <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', opacity: warn }}>
        <div style={{ width: 1100, background: 'rgba(12,10,8,0.92)', border: `3px solid ${C.ouro}`, padding: '40px 56px', transform: `scale(${0.92 + warn * 0.08})`, textAlign: 'center' }}>
          <div style={{ fontFamily: F.letter, fontSize: 64, color: C.ouroClaro, letterSpacing: 10 }}>⚠ ATENÇÃO</div>
          <div style={{ fontFamily: F.serif, fontSize: 44, color: '#fff', marginTop: 18, lineHeight: 1.3 }}>Nem todos os conflitos atuais se explicam apenas pelas fronteiras traçadas pelas potências europeias.</div>
        </div>
      </AbsoluteFill>}
      {/* factors */}
      {fr > tFac && <div style={{ position: 'absolute', left: 50, top: 70, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ fontFamily: F.letter, fontSize: 26, color: C.ouroClaro, letterSpacing: 3, opacity: prog(fr, tFac, tFac + 15) }}>FATORES QUE AJUDAM A EXPLICAR</div>
        {fac.map(([t, w], i) => { const a = T.W(3, w) - 4; const p = prog(fr, a, a + 14); return (
          <div key={t} style={{ opacity: p, transform: `translateX(${(1 - p) * -60}px)`, display: 'flex', alignItems: 'center', gap: 12, background: 'rgba(8,10,14,0.85)', padding: '10px 18px', borderLeft: `6px solid ${pal[i % 4]}`, fontFamily: F.letter, fontSize: 30, color: '#fff', letterSpacing: 2, width: 'fit-content' }}>{t}</div>
        ); })}
      </div>}
      {fr > tOil && <Caption text="Seleção de grandes campos de petróleo e rotas marítimas estratégicas (localização aproximada)." at={tOil + 10} />}
      <FilmLook vignette={0.5} />
      <Sfx at={4} name="mapa" vol={0.4} />
      <Sfx at={tKurd - 5} name="whoosh" vol={0.45} />
      <Sfx at={tWarn - 5} name="impacto" vol={0.5} />
      {fac.map(([t, w]) => <Sfx key={t} at={T.W(3, w) - 4} name="tique" vol={0.4} />)}
    </AbsoluteFill>
  );
};
