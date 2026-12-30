import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { FilmLook, Sfx } from '../components/Film';
import { GeoDraw, GeoFill, GeoLabel, MapStage, useMap } from '../components/Map';
import { Caption, Lettering, YearChip } from '../components/Text';
import { TimelineBar } from '../components/TimelineBar';
import { C, F } from '../theme';
import { GEO, PLACES } from '../lib/geo';
import { kf, prog, sceneTimer } from '../lib/time';
const mand = (name: string) => ({ type: 'FeatureCollection', features: GEO.mandates.features.filter((x: any) => x.properties.name === name) });
const MODERN: [string, [number, number], string?][] = [['TURQUIA', [36.8, 39.4]], ['SÍRIA', [38.6, 35.2]], ['LÍBANO', [35.0, 34.3], 'end'], ['ISRAEL', [34.3, 30.6], 'end'], ['PALESTINA', [34.6, 31.85], 'end'], ['JORDÂNIA', [37.4, 30.7]], ['IRAQUE', [43.6, 33.0]], ['IRÃ', [49.5, 33.5]], ['ARÁBIA SAUDITA', [42.5, 27.0]], ['KUWAIT', [47.6, 29.4]], ['EGITO', [30.5, 28.0]]];
const Callout: React.FC<{ at: [number, number]; p: number; lines: string[]; dx: number; dy: number }> = ({ at, p, lines, dx, dy }) => {
  const { proj } = useMap(); if (p <= 0) return null;
  const [x, y] = proj(at);
  return (
    <g opacity={p}>
      <circle cx={x} cy={y} r={10} fill="none" stroke="#fff" strokeWidth={3} />
      <line x1={x} y1={y} x2={x + dx * p} y2={y + dy * p} stroke="#fff" strokeWidth={2} />
      <g transform={`translate(${x + dx} ${y + dy})`}>
        <rect x={dx > 0 ? 0 : -430} y={-34} width={430} height={lines.length * 34 + 18} fill="rgba(10,8,6,0.88)" />
        {lines.map((l, i) => <text key={i} x={dx > 0 ? 16 : -414} y={-6 + i * 34} fontFamily={i === 0 ? F.letter : F.texto} fontSize={i === 0 ? 26 : 22} fill={i === 0 ? C.ouroClaro : '#fff'} letterSpacing={i === 0 ? 2 : 0}>{l}</text>)}
      </g>
    </g>
  );
};
export const S6: React.FC = () => {
  const fr = useCurrentFrame(); const T = sceneTimer('s6');
  const t18 = T.W(0, '1918'); const tDis = T.W(0, 'dissolução'); const tSR = T.W(1, 'San'); const tMan = T.W(1, 'mandatos');
  const tCmp = T.L(3); const tNow = T.W(3, 'conflitos') - 10;
  const ottP = 1 - prog(fr, tDis, tDis + 60);
  const mOutline = prog(fr, T.W(1, 'administração'), T.W(1, 'administração') + 60);
  const fillAt = (w: string) => prog(fr, T.W(2, w) - 4, T.W(2, w) + 25);
  const mandFade = 1 - prog(fr, tNow, tNow + 40);
  const now = prog(fr, tNow, tNow + 50);
  const cam = { lon: kf(fr, [[0, 40], [tNow, 40], [tNow + 60, 41.5]]), lat: kf(fr, [[0, 33.3], [tNow, 33.3], [tNow + 60, 31.5]]), scale: kf(fr, [[0, 3000], [tCmp, 3150], [tNow, 3150], [tNow + 60, 2550]]) };
  const active = kf(fr, [[0, 0], [t18, 0], [t18 + 20, 1], [tSR, 1], [tSR + 20, 2], [T.L(2), 2], [T.L(2) + 20, 3], [tNow, 3], [tNow + 20, 4]]);
  return (
    <AbsoluteFill style={{ background: '#05070c' }}>
      <MapStage cam={cam} style={now > 0.5 ? 'moderno' : 'antigo'} borders={0.12 + now * 0.5}>
        <GeoFill id="o6" data={GEO.ottoman} fill={C.otomano} opacity={0.5 * ottP} p={1} stroke="#6b0f0a" sw={2.5} />
        {ottP > 0 && ottP < 1 && <GeoDraw data={GEO.mandates} p={1 - ottP} stroke="#2b1a0c" sw={2.5} opacity={ottP} />}
        <GeoDraw data={GEO.mandates} p={mOutline} stroke="#2b1a0c" sw={3} opacity={mandFade} />
        <g opacity={mandFade}>
          <GeoFill id="msy" data={mand('Síria')} fill={C.franca} opacity={0.6} p={fillAt('Síria')} origin={PLACES.damasco} />
          <GeoFill id="mlb" data={mand('Líbano')} fill={C.francaClaro} opacity={0.85} p={fillAt('Líbano')} origin={PLACES.beirute} />
          <GeoFill id="miq" data={mand('Iraque')} fill={C.reinoUnido} opacity={0.6} p={fillAt('Iraque')} origin={PLACES.bagda} />
          <GeoFill id="mpa" data={mand('Palestina')} fill={C.reinoUnidoClaro} opacity={0.85} p={fillAt('Palestina')} origin={PLACES.jerusalem} />
          <GeoFill id="mjo" data={mand('Transjordânia')} fill="#9e3b2f" opacity={0.6} p={fillAt('Transjordânia')} origin={PLACES.amman} />
          <GeoLabel at={[38.8, 35.4]} text="SÍRIA" sub="mandato francês" p={fillAt('Síria')} size={34} color="#0f2a5a" />
          <GeoLabel at={[33.6, 34.3]} text="LÍBANO" sub="mandato francês" p={fillAt('Líbano')} size={26} color="#0f2a5a" anchor="end" />
          <GeoLabel at={[43.8, 32.6]} text="IRAQUE" sub="mandato britânico" p={fillAt('Iraque')} size={34} color="#5a0f0a" />
          <GeoLabel at={[33.9, 31.3]} text="PALESTINA" sub="mandato britânico" p={fillAt('Palestina')} size={24} color="#5a0f0a" anchor="end" />
          <GeoLabel at={[37.6, 30.6]} text="TRANSJORDÂNIA" sub="administrada separadamente" p={fillAt('Transjordânia')} size={26} color="#5a0f0a" />
          <GeoDraw data={GEO.sykesPicot} p={prog(fr, tCmp, tCmp + 45)} stroke="#ffffff" sw={3} dash="12 8" />
          <Callout at={PLACES.mosul} p={prog(fr, T.W(3, 'exclusivamente'), T.W(3, 'exclusivamente') + 20)} dx={160} dy={-150} lines={['MOSUL', '1916: Área A (influência francesa)', 'Anos 1920: Iraque, sob mandato britânico']} />
          <Callout at={PLACES.jerusalem} p={prog(fr, T.W(3, 'negociações'), T.W(3, 'negociações') + 20)} dx={-120} dy={130} lines={['PALESTINA', '1916: zona internacional prevista', 'Anos 1920: mandato britânico']} />
        </g>
        <g opacity={now}>
          <GeoDraw data={GEO.countriesRegion} p={now} stroke="#3a3a3a" sw={1.6} />
          {MODERN.map(([n, at, an], i) => <GeoLabel key={n} at={at} text={n} anchor={(an as any) ?? 'middle'} p={prog(fr, tNow + 20 + i * 4, tNow + 40 + i * 4)} size={n.length > 8 ? 22 : 26} font={F.letter} color="#232323" weight={500} spacing={3} halo="rgba(240,232,214,0.85)" />)}
        </g>
      </MapStage>
      <TimelineBar years={['1914', '1918', '1920', 'déc. 1920', 'hoje']} active={active} at={8} labels={['Império Otomano', 'fim da guerra', 'San Remo', 'mandatos', 'Estados atuais']} />
      <YearChip year="1918" at={t18} out={tSR - 10} x={70} y={130} label="FIM DA PRIMEIRA GUERRA MUNDIAL" />
      <Lettering text="DISSOLUÇÃO DO IMPÉRIO OTOMANO" at={tDis} out={tSR - 10} x={70} y={300} size={40} bg="rgba(179,38,30,0.92)" sub="o sultanato é abolido em 1922" />
      <YearChip year="1920" at={tSR} out={T.L(2) - 10} x={70} y={130} label="CONFERÊNCIA DE SAN REMO" />
      <Lettering text="MANDATOS" at={tMan - 4} out={tCmp - 10} x={70} y={300} size={64} font={F.titulo} sub="Sistema da Liga das Nações" />
      {/* legend mandates */}
      <div style={{ position: 'absolute', left: 70, top: 470, background: 'rgba(10,8,6,0.82)', padding: '16px 20px', fontFamily: F.texto, color: '#fff', fontSize: 22, opacity: Math.min(prog(fr, T.L(2), T.L(2) + 20), mandFade) }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '4px 0' }}><div style={{ width: 30, height: 20, background: C.franca }} />Administração francesa</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '4px 0' }}><div style={{ width: 30, height: 20, background: C.reinoUnido }} />Administração britânica</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '4px 0', opacity: prog(fr, tCmp, tCmp + 20) }}><div style={{ width: 30, height: 0, borderTop: '3px dashed #fff' }} />Linhas de 1916 (Sykes-Picot)</div>
      </div>
      <Lettering text="1916 ≠ ANOS 1920" at={tCmp + 10} out={tNow - 5} x={70} y={130} size={56} font={F.titulo} sub="O mapa do acordo não é o mapa dos mandatos" />
      <Lettering text="FRONTEIRAS" at={tNow + 20} x={70} y={130} size={74} font={F.titulo} sub="O Oriente Médio contemporâneo" />
      {fr > T.L(2) && fr < tNow && <Caption text="Contornos aproximados dos mandatos (base: fronteiras atuais, Natural Earth). Alexandreta (Hatay) pertenceu à Síria sob mandato francês até 1939; o Emirado da Transjordânia foi criado em 1921." at={T.L(2) + 10} />}
      {fr > tNow + 30 && <Caption text="Fronteiras atuais: Natural Earth 1:50m (de facto). Áreas em disputa não são detalhadas nesta escala." at={tNow + 40} />}
      <FilmLook vignette={0.55} />
      <Sfx at={4} name="mapa" vol={0.5} />
      <Sfx at={tDis} name="impacto" vol={0.45} />
      <Sfx at={tSR} name="whoosh" vol={0.5} />
      <Sfx at={T.W(1, 'administração')} name="escrita" vol={0.4} />
      {['Síria', 'Líbano', 'Iraque', 'Palestina', 'Transjordânia'].map((w) => <Sfx key={w} at={T.W(2, w) - 4} name="tique" vol={0.4} />)}
      <Sfx at={tCmp} name="escrita" vol={0.4} />
      <Sfx at={tNow} name="subida" vol={0.3} />
      <Sfx at={tNow + 40} name="mapa" vol={0.45} />
    </AbsoluteFill>
  );
};
