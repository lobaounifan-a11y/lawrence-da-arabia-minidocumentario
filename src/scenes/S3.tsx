import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { FilmCard } from '../components/FilmCard';
import { FilmLook, SandParticles, Sfx } from '../components/Film';
import { Flag } from '../components/Flags';
import { GeoDraw, GeoFill, GeoLabel, GeoMarker, MapStage } from '../components/Map';
import { Portrait } from '../components/Portrait';
import { Caption, Lettering } from '../components/Text';
import { C, F } from '../theme';
import { GEO, PLACES } from '../lib/geo';
import { kf, prog, sceneTimer } from '../lib/time';
const P = PLACES;
export const S3: React.FC = () => {
  const fr = useCurrentFrame(); const T = sceneTimer('s3');
  const tFilm = T.W(0, 'conhecido'); const tMap = T.L(1) - 12; const tSplit = T.L(2) - 10;
  const rail: [number, number][] = [P.damasco, P.deraa, P.amman, P.maan, P.tabuk, P.ula, P.medina];
  const revolt: [number, number][] = [P.meca, [39.2, 22.4], P.yanbu, [37.3, 25.0], P.wejh, [35.6, 28.2], P.aqaba, [35.6, 30.8], P.deraa, P.damasco];
  const rp = prog(fr, T.W(1, 'Revolta') - 5, T.W(1, 'otomano') + 30, (t) => t);
  const cam = { lon: kf(fr, [[tMap, 38.5], [tSplit + 40, 37.3]]), lat: kf(fr, [[tMap, 25.5], [tSplit + 40, 28.5]]), scale: kf(fr, [[tMap, 2500], [tSplit + 40, 2700]]) };
  const mapOp = prog(fr, tMap, tMap + 25);
  const split = prog(fr, tSplit, tSplit + 25);
  return (
    <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 35% 45%, #4a3320 0%, #1a110a 60%, #070504 100%)' }}>
      {fr < tMap + 30 && <AbsoluteFill style={{ opacity: 1 - mapOp }}>
        <SandParticles n={70} wind={3} opacity={0.35} />
        <Portrait kind="lawrence" name="T. E. Lawrence" sub="1888–1935 · Thomas Edward Lawrence" at={6} x={560} y={455} scale={1.05} tag="HISTÓRIA" />
        <Lettering text="T. E. LAWRENCE" at={T.W(0, 'Thomas')} x={900} y={200} size={84} font={F.titulo} sub="Oficial britânico · arqueólogo · oficial de inteligência" />
        <FilmCard at={tFilm} x={1290} y={545} scale={0.76} oscarsAt={tFilm + 45} />
        <Lettering text="LAWRENCE DA ARÁBIA — 1962" at={tFilm + 10} x={1290} y={772} align="center" size={34} bg="rgba(200,35,27,0.9)" />
      </AbsoluteFill>}
      {fr >= tMap && <AbsoluteFill style={{ opacity: mapOp, filter: `brightness(${1 - split * 0.55}) blur(${split * 3}px)` }}>
        <MapStage cam={cam} style="antigo" borders={0.22}>
          <GeoFill id="ott3" data={GEO.ottoman} fill={C.otomano} opacity={0.22} p={1} />
          <GeoDraw coords={rail} p={prog(fr, tMap + 20, tMap + 80)} stroke="#2b1a0c" sw={3} dash="10 6" />
          <GeoLabel at={[37.6, 27.2]} text="Ferrovia do Hejaz" p={prog(fr, tMap + 60, tMap + 80)} size={22} font={F.letter} color="#2b1a0c" weight={500} spacing={1} italic />
          <GeoDraw coords={revolt} p={rp} stroke={C.verde} sw={6} glow />
          <GeoMarker at={P.meca} p={prog(fr, T.W(1, 'Revolta'), T.W(1, 'Revolta') + 15)} fr={fr} color={C.verde} label="Meca · jun. 1916" />
          <GeoMarker at={P.wejh} p={rp > 0.4 ? 1 : 0} fr={fr} color={C.verde} label="Wejh · jan. 1917" labelDx={-16} anchor="end" />
          <GeoMarker at={P.aqaba} p={rp > 0.62 ? 1 : 0} fr={fr} color={C.verde} label="Aqaba · jul. 1917" labelDx={-16} anchor="end" />
          <GeoMarker at={P.damasco} p={rp > 0.98 ? 1 : 0} fr={fr} color={C.verde} label="Damasco · out. 1918" />
          <GeoMarker at={P.medina} p={prog(fr, tMap + 70, tMap + 90)} fr={fr} color="#6b0f0a" label="Medina (guarnição otomana)" pulse={false} />
          <GeoLabel at={[40.5, 24.8]} text="HEJAZ" p={prog(fr, tMap + 30, tMap + 60)} size={34} color="#3b2c1c" spacing={10} />
        </MapStage>
        <SandParticles n={60} wind={8} opacity={0.4} seed={5} />
      </AbsoluteFill>}
      {fr >= tMap && fr < tSplit + 30 && <AbsoluteFill style={{ opacity: 1 - split }}>
        <Lettering text="1916 — REVOLTA ÁRABE" at={T.W(1, 'Revolta')} x={70} y={70} size={62} sub="Contra o domínio otomano, a partir do Hejaz" />
        <div style={{ position: 'absolute', left: 80, top: 250, opacity: prog(fr, T.W(1, 'Revolta') + 20, T.W(1, 'Revolta') + 40) }}><Flag kind="arab" w={170} id="farab" label="Bandeira da Revolta Árabe" /></div>
        <Portrait kind="faisal" name="Emir Faisal" sub="1885–1933 · líder da Revolta Árabe" at={T.W(1, 'Faisal') - 6} x={1610} y={400} scale={0.78} rot={2} />
      </AbsoluteFill>}
      {fr >= tSplit && <AbsoluteFill>
        {[{ side: 0, flag: 'uk', head: 'OBJETIVO BRITÂNICO', txt: 'Enfraquecer o Império Otomano, inimigo na guerra', col: C.reinoUnido, at: tSplit + 10 }, { side: 1, flag: 'arab', head: 'ASPIRAÇÃO ÁRABE', txt: 'Formar um Estado árabe independente', col: C.verde, at: T.W(2, 'lideranças') }].map((b) => {
          const p = prog(fr, b.at, b.at + 22);
          return (
            <div key={b.side} style={{ position: 'absolute', top: 250, [b.side ? 'right' : 'left']: 150, width: 640, opacity: p, transform: `translateX(${(b.side ? 1 : -1) * (1 - p) * 120}px)`, background: 'rgba(10,8,6,0.82)', borderTop: `6px solid ${b.col}`, padding: '30px 34px' } as any}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}><Flag kind={b.flag} w={120} id={`sp${b.side}`} /><div style={{ fontFamily: F.letter, fontSize: 40, color: '#fff', letterSpacing: 3 }}>{b.head}</div></div>
              <div style={{ fontFamily: F.serif, fontSize: 36, color: C.creme, marginTop: 22, lineHeight: 1.25 }}>{b.txt}</div>
            </div>
          );
        })}
        <div style={{ position: 'absolute', left: 0, right: 0, top: 640, textAlign: 'center', opacity: prog(fr, T.W(2, 'expectativa') - 5, T.W(2, 'expectativa') + 20) }}>
          <div style={{ display: 'inline-block', fontFamily: F.letter, fontSize: 30, color: C.ouroClaro, letterSpacing: 4, background: 'rgba(0,0,0,0.6)', padding: '8px 26px' }}>NEGOCIAÇÕES ALIMENTAM A EXPECTATIVA DE INDEPENDÊNCIA</div>
        </div>
        <Lettering text="NACIONALISMO ÁRABE" at={T.W(2, 'independência')} x={960} y={110} align="center" size={70} font={F.titulo} />
      </AbsoluteFill>}
      {fr >= tMap && fr < tSplit && <Caption text="Rota simplificada da Revolta Árabe (1916–1918). Retratos: ilustrações originais, não fotografias." at={tMap + 30} />}
      <FilmLook vignette={0.65} />
      <Sfx at={4} name="papel" vol={0.6} />
      <Sfx at={tFilm} name="whoosh" vol={0.5} />
      <Sfx at={tFilm + 45} name="tique" vol={0.5} />
      <Sfx at={tMap} name="mapa" vol={0.5} />
      <Sfx at={T.W(1, 'Revolta')} name="escrita" vol={0.4} />
      <Sfx at={T.W(1, 'Faisal') - 6} name="papel" vol={0.5} />
      <Sfx at={tSplit} name="whoosh" vol={0.5} />
      <Sfx at={T.W(2, 'independência')} name="impacto" vol={0.35} />
    </AbsoluteFill>
  );
};
