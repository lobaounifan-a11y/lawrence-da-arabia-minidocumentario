import React from 'react';
import { AbsoluteFill, staticFile, useCurrentFrame } from 'remotion';
import { FilmLook, Sfx } from '../components/Film';
import { Flag } from '../components/Flags';
import { GeoDraw, GeoFill, GeoLabel, GeoMarker, MapStage } from '../components/Map';
import { Portrait } from '../components/Portrait';
import { Caption, Lettering, Stamp, TypeText, YearChip } from '../components/Text';
import { C, F } from '../theme';
import { GEO, PLACES } from '../lib/geo';
import { kf, prog, sceneTimer } from '../lib/time';
const zone = (k: string) => ({ type: 'FeatureCollection', features: GEO.sykesPicot.features.filter((x: any) => x.properties.zone === k) });
export const S4: React.FC = () => {
  const fr = useCurrentFrame(); const T = sceneTimer('s4');
  const tMap = T.L(2) - 15; const tSyk = T.W(1, 'Sykes'); const tPic = T.W(1, 'François');
  const lamp = 0.9 + 0.05 * Math.sin(fr / 13) + 0.03 * Math.sin(fr / 3.7);
  const mapP = prog(fr, tMap, tMap + 30);
  const tZ = T.W(2, 'Sykes-Picot'); const tRu = T.W(2, 'Rússia'); const tInf = T.L(3); const tStamp = T.W(3, 'região') + 4;
  const cam = { lon: kf(fr, [[tMap, 39.5], [T.dur, 40.6]]), lat: kf(fr, [[tMap, 33.2], [T.dur, 33.8]]), scale: kf(fr, [[tMap, 3300], [T.dur, 3650]]) };
  return (
    <AbsoluteFill style={{ background: '#050403' }}>
      {/* desk */}
      <AbsoluteFill style={{ backgroundImage: `url(${staticFile('img/tex/mesa.jpg')})`, backgroundSize: 'cover', transform: `scale(${1.08 - fr * 0.00005})`, filter: `brightness(${0.75 * lamp})` }} />
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 42%, rgba(255,210,140,0.18) 0%, rgba(0,0,0,0) 35%, rgba(0,0,0,0.88) 80%)` }} />
      {fr < tMap + 30 && <AbsoluteFill style={{ opacity: 1 - mapP }}>
        {/* secret memo */}
        <div style={{ position: 'absolute', left: 960, top: 520, width: 760, transform: `translate(-50%,-50%) rotate(-3deg) translateY(${(1 - prog(fr, 10, 40)) * 300}px)`, backgroundImage: `url(${staticFile('img/tex/papel.jpg')})`, backgroundSize: 'cover', padding: '40px 46px', boxShadow: '0 30px 60px rgba(0,0,0,0.7)', fontFamily: F.doc, color: '#2b2116', opacity: prog(fr, 10, 30) * (1 - prog(fr, tSyk - 20, tSyk + 5) * 0.65) }}>
          <div style={{ fontSize: 22, letterSpacing: 3, color: '#7a2b1e' }}>SECRETO · 1916</div>
          <div style={{ fontSize: 48, margin: '16px 0', minHeight: 60 }}><TypeText text="NEGOCIAÇÕES SECRETAS" at={T.W(0, 'negociação')} cps={16} /></div>
          <div style={{ fontSize: 24, lineHeight: 1.6, opacity: 0.75 }}><TypeText text="Assunto: futuro dos territórios árabes do Império Otomano após a guerra." at={T.W(0, 'bastidores')} cps={30} cursor={false} /></div>
        </div>
        <Portrait kind="sykes" name="Mark Sykes" sub="diplomata britânico (1879–1919)" at={tSyk - 8} x={560} y={470} scale={0.95} rot={-4} tag="REINO UNIDO" tagColor={C.reinoUnidoClaro} />
        <Portrait kind="picot" name="François Georges-Picot" sub="diplomata francês (1870–1951)" at={tPic - 8} x={1360} y={470} scale={0.95} rot={3} tag="FRANÇA" tagColor={C.francaClaro} />
        <div style={{ position: 'absolute', left: 290, top: 160, opacity: prog(fr, tSyk, tSyk + 20) }}><Flag kind="uk" w={150} id="s4uk" /></div>
        <div style={{ position: 'absolute', left: 1560, top: 160, opacity: prog(fr, tPic, tPic + 20) }}><Flag kind="fr" w={130} id="s4fr" /></div>
        <YearChip year="1916" at={T.W(1, '1916')} x={835} y={110} size={110} />
      </AbsoluteFill>}
      {fr >= tMap && <AbsoluteFill style={{ opacity: mapP, transform: `scale(${0.94 + 0.06 * mapP})` }}>
        <MapStage cam={cam} style="antigo" borders={0.12}>
          <GeoDraw data={GEO.sykesPicot} p={prog(fr, tMap + 15, tZ + 40)} stroke="#2b1a0c" sw={3} />
          <GeoFill id="blue" data={zone('blue')} fill={C.franca} opacity={0.62} p={prog(fr, tZ, tZ + 35)} origin={PLACES.beirute} stroke={C.franca} sw={3} />
          <GeoFill id="red" data={zone('red')} fill={C.reinoUnido} opacity={0.62} p={prog(fr, tZ + 25, tZ + 60)} origin={PLACES.basra} stroke={C.reinoUnido} sw={3} />
          <GeoFill id="enc" data={GEO.spEnclave} fill={C.reinoUnido} opacity={0.8} p={prog(fr, tZ + 45, tZ + 60)} origin={PLACES.haifa} />
          <GeoFill id="brown" data={zone('brown')} fill={C.internacional} opacity={0.65} p={prog(fr, tZ + 50, tZ + 80)} origin={PLACES.jerusalem} stroke={C.internacional} sw={3} />
          <GeoFill id="A" data={zone('areaA')} fill="url(#hFR)" opacity={0.9} p={prog(fr, tInf + 10, tInf + 50)} origin={PLACES.damasco} stroke={C.franca} sw={2.5} />
          <GeoFill id="B" data={zone('areaB')} fill="url(#hGB)" opacity={0.9} p={prog(fr, tInf + 40, tInf + 80)} origin={PLACES.amman} stroke={C.reinoUnido} sw={2.5} />
          <GeoLabel at={[35.9, 37.7]} text="ZONA AZUL" sub="controle direto francês" p={prog(fr, tZ + 20, tZ + 40)} size={30} color="#0f2a5a" />
          <GeoLabel at={[46.3, 31.9]} text="ZONA VERMELHA" sub="controle direto britânico" p={prog(fr, tZ + 45, tZ + 65)} size={28} color="#5a0f0a" />
          <GeoLabel at={[33.6, 30.6]} text="ZONA MARROM" sub="administração internacional" p={prog(fr, tZ + 70, tZ + 90)} size={24} color="#4a2c10" anchor="end" />
          <GeoLabel at={[40.2, 35.6]} text="ÁREA A" sub="influência francesa" p={prog(fr, tInf + 30, tInf + 50)} size={36} color="#0f2a5a" />
          <GeoLabel at={[39.0, 31.2]} text="ÁREA B" sub="influência britânica" p={prog(fr, tInf + 60, tInf + 80)} size={36} color="#5a0f0a" />
          {(['damasco', 'alepo', 'mosul', 'bagda', 'jerusalem', 'basra'] as const).map((k, i) => (
            <GeoMarker key={k} at={PLACES[k]} p={prog(fr, tMap + 40 + i * 6, tMap + 55 + i * 6)} fr={fr} color="#2b1a0c" pulse={false} size={6}
              label={{ damasco: 'Damasco', alepo: 'Alepo', mosul: 'Mosul', bagda: 'Bagdá', jerusalem: 'Jerusalém', basra: 'Basra' }[k]} labelDx={12} anchor="start" labelColor="#1d150c" halo="rgba(243,230,200,0.85)" />
          ))}
        </MapStage>
        {/* legend */}
        <div style={{ position: 'absolute', left: 1450, top: 300, width: 410, background: 'rgba(243,230,200,0.92)', padding: '18px 22px', boxShadow: '0 10px 30px rgba(0,0,0,0.5)', opacity: prog(fr, tInf + 60, tInf + 85), fontFamily: F.texto, color: C.tinta, fontSize: 21 }}>
          <div style={{ fontFamily: F.letter, fontSize: 26, letterSpacing: 2, marginBottom: 10 }}>LEGENDA (1916)</div>
          {[[C.franca, 'solid', 'França — controle direto'], [C.franca, 'hatch', 'França — zona de influência'], [C.reinoUnido, 'solid', 'Reino Unido — controle direto'], [C.reinoUnido, 'hatch', 'Reino Unido — zona de influência'], [C.internacional, 'solid', 'Administração internacional']].map(([c, t, l]) => (
            <div key={l} style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '6px 0' }}>
              <div style={{ width: 34, height: 22, background: t === 'solid' ? c : `repeating-linear-gradient(45deg, ${c} 0 4px, transparent 4px 9px)`, border: `2px solid ${c}` }} />{l}
            </div>
          ))}
        </div>
        <div style={{ position: 'absolute', right: 60, top: 70, display: 'flex', alignItems: 'center', gap: 16, background: 'rgba(10,8,6,0.8)', padding: '12px 18px', opacity: prog(fr, tRu - 5, tRu + 15) }}>
          <Flag kind="ru" w={90} id="s4ru" /><div style={{ fontFamily: F.letter, fontSize: 26, color: '#fff', letterSpacing: 1 }}>com o consentimento<br />da Rússia czarista</div>
        </div>
      </AbsoluteFill>}
      <Lettering text="ACORDO SYKES-PICOT" at={tZ - 6} x={70} y={70} size={70} font={F.titulo} sub="Maio de 1916 · documento secreto anglo-francês" />
      <Lettering text="ZONAS DE INFLUÊNCIA" at={tInf + 5} x={1450} y={215} size={42} bg="rgba(45,95,168,0.92)" />
      <Stamp at={tStamp} x={1180} y={180} />
      {fr > tMap + 30 && <Caption text="Mapa esquemático baseado no mapa anexo ao acordo, assinado em 8 de maio de 1916 (The National Archives, MPK 1/426). Contornos aproximados." at={tMap + 40} />}
      <FilmLook vignette={0.7} />
      <Sfx at={10} name="papel" vol={0.7} />
      <Sfx at={T.W(0, 'negociação')} name="escrita" vol={0.35} />
      <Sfx at={tSyk - 8} name="papel" vol={0.6} />
      <Sfx at={tPic - 8} name="papel" vol={0.6} />
      <Sfx at={T.W(1, '1916')} name="impacto" vol={0.4} />
      <Sfx at={tMap} name="mapa" vol={0.6} />
      <Sfx at={tMap + 20} name="escrita" vol={0.45} />
      <Sfx at={tInf + 10} name="escrita" vol={0.4} />
      <Sfx at={tStamp} name="carimbo" vol={1} />
    </AbsoluteFill>
  );
};
